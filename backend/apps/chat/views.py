"""
Vues REST API pour le chat
Fallback si WebSocket indisponible, ou pour récupérer l'historique
"""

from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from django.db.models import Q
from apps.chat.models import Conversation, Message
from apps.chat.serializers import ConversationSerializer, MessageSerializer
from apps.chat.services.openai_service import OpenAIService
import asyncio


class ConversationViewSet(viewsets.ModelViewSet):
    """ViewSet pour gérer les conversations"""
    serializer_class = ConversationSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        """Récupérer les conversations de l'utilisateur"""
        return Conversation.objects.filter(user=self.request.user).order_by('-updated_at')

    def perform_create(self, serializer):
        """Créer une conversation pour l'utilisateur actuel"""
        serializer.save(user=self.request.user)

    @action(detail=True, methods=['get'])
    def messages(self, request, pk=None):
        """Récupérer les messages d'une conversation"""
        conversation = self.get_object()
        messages = Message.objects.filter(conversation=conversation).order_by('created_at')
        serializer = MessageSerializer(messages, many=True)
        return Response(serializer.data)


class MessageViewSet(viewsets.ViewSet):
    """ViewSet pour envoyer des messages (REST fallback)"""
    permission_classes = []  # Permettre l'accès sans authentification pour la démo

    def create(self, request):
        """
        Envoyer un message et recevoir une réponse de l'IA
        POST /api/chat/messages/
        {
            "content": "Message utilisateur",
            "conversation_id": "uuid" (optionnel)
        }
        """
        content = request.data.get('content', '').strip()
        conversation_id = request.data.get('conversation_id')

        if not content:
            return Response(
                {"error": "Le contenu du message est requis"},
                status=status.HTTP_400_BAD_REQUEST
            )

        user_id = request.user.id if request.user.is_authenticated else None

        # Pour les démos non authentifiées, créer une conversation temporaire
        if not request.user.is_authenticated:
            # Utiliser une conversation temporaire basée sur l'IP ou une session
            import hashlib
            import uuid
            from django.utils import timezone
            
            # Créer un identifiant unique pour la session de démo
            session_key = request.session.session_key or str(hashlib.md5(str(request.META.get('REMOTE_ADDR', '')).encode()).hexdigest())
            
            # Créer un UUID valide basé sur la session
            # Utiliser les 16 premiers bytes du hash pour créer un UUID
            hash_bytes = hashlib.md5(f"demo_{session_key}".encode()).digest()
            conversation_id = str(uuid.UUID(bytes=hash_bytes[:16]))
            
            # Créer ou récupérer la conversation de démo
            conversation, _ = Conversation.objects.get_or_create(
                id=conversation_id,
                defaults={
                    "user": None,  # Pas d'utilisateur pour les démos
                    "title": f"Démo - {content[:30]}"
                }
            )
        else:
            # Logique existante pour les utilisateurs authentifiés
            if conversation_id:
                try:
                    conversation = Conversation.objects.get(
                        id=conversation_id,
                        user=request.user
                    )
                except Conversation.DoesNotExist:
                    return Response(
                        {"error": "Conversation introuvable"},
                        status=status.HTTP_404_NOT_FOUND
                    )
            else:
                conversation, _ = Conversation.objects.get_or_create(
                    user=request.user,
                    defaults={"title": content[:50]}
                )

        # Sauvegarder le message utilisateur
        user_message = Message.objects.create(
            conversation=conversation,
            role='user',
            content=content
        )

        # Générer la réponse de l'IA
        try:
            # Vérifier si OpenAI est configuré
            from django.conf import settings
            if not settings.OPENAI_API_KEY or settings.OPENAI_API_KEY == 'sk-your-actual-openai-api-key-here':
                # Fallback si OpenAI n'est pas configuré
                fallback_response = "Je suis FitMind AI, votre coach fitness personnel. Pour l'instant, je fonctionne en mode démo. Configurez une clé OpenAI dans les settings pour activer mes fonctionnalités complètes. Comment puis-je vous aider avec vos objectifs fitness aujourd'hui ?"
                
                # Sauvegarder la réponse fallback
                ai_message = Message.objects.create(
                    conversation=conversation,
                    role='assistant',
                    content=fallback_response
                )
                
                return Response({
                    "content": fallback_response,
                    "conversation_id": str(conversation.id),
                    "message_id": str(ai_message.id)
                }, status=status.HTTP_200_OK)
            
            # Appel simple à OpenAI sans asyncio pour éviter les problèmes
            try:
                import openai
                from openai import OpenAI
                
                client = OpenAI(api_key=settings.OPENAI_API_KEY)
                
                response = client.chat.completions.create(
                    model="gpt-4o",
                    messages=[
                        {"role": "system", "content": "Tu es FitMind AI, un coach personnel spécialisé en fitness et nutrition. Sois encourageant et donne des conseils pratiques."},
                        {"role": "user", "content": content}
                    ],
                    max_tokens=500,
                    temperature=0.7
                )
                
                full_response = response.choices[0].message.content
                
            except Exception as openai_error:
                print(f"OpenAI error: {openai_error}")
                # Fallback en cas d'erreur OpenAI
                full_response = f"Je suis FitMind AI, votre coach fitness! {content[:50]}... C'est une excellente question! Pour commencer, je vous recommande de fixer des objectifs clairs et réalistes. Quels sont vos objectifs fitness principaux ?"

            # Sauvegarder la réponse
            ai_message = Message.objects.create(
                conversation=conversation,
                role='assistant',
                content=full_response
            )

            return Response({
                "content": full_response,
                "conversation_id": str(conversation.id),
                "message_id": str(ai_message.id)
            }, status=status.HTTP_200_OK)

        except Exception as e:
            import traceback
            print(f"ERROR in chat message: {str(e)}")
            print(f"TRACEBACK: {traceback.format_exc()}")
            return Response(
                {"error": f"Erreur lors de la génération de la réponse : {str(e)}"},
                status=status.HTTP_500_INTERNAL_SERVER_ERROR
            )

