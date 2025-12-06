"""
Service pour l'intégration OpenAI GPT-4o
Gère les conversations, la mémoire contextuelle et la génération de réponses
"""

import os
import json
from typing import List, Dict, Optional, AsyncGenerator
from openai import AsyncOpenAI
from django.conf import settings
from django.core.cache import cache
from .memory_service import MemoryService

memory_service = MemoryService()

def get_openai_client():
    """Get OpenAI client, creating it if needed"""
    api_key = settings.OPENAI_API_KEY
    if not api_key:
        raise ValueError("OPENAI_API_KEY is not set in settings")
    return AsyncOpenAI(api_key=api_key)


def get_fallback_response():
    """Réponse de fallback quand OpenAI n'est pas configuré"""
    return "Je suis FitMind AI, votre coach fitness personnel. Pour l'instant, je fonctionne en mode démo. Configurez une clé OpenAI dans les settings pour activer mes fonctionnalités complètes. Comment puis-je vous aider avec vos objectifs fitness aujourd'hui ?"


class OpenAIService:
    """Service pour gérer les interactions avec OpenAI GPT-4o"""

    SYSTEM_PROMPT = """Tu es FitMind AI, un coach personnel intelligent et bienveillant spécialisé en fitness, nutrition et bien-être.

Ton rôle :
- Créer des programmes d'entraînement personnalisés selon les objectifs de l'utilisateur
- Donner des conseils nutritionnels adaptés
- Suivre les progrès et ajuster les programmes
- Motiver et encourager l'utilisateur
- Répondre aux questions sur le fitness et la santé

Ton style :
- Professionnel mais accessible
- Encourageant et positif
- Précis et basé sur des données scientifiques
- Empathique et compréhensif

IMPORTANT : Toujours recommander de consulter un professionnel de santé pour les questions médicales."""

    @staticmethod
    async def get_conversation_context(
        user_id: int,
        conversation_id: Optional[str] = None,
        limit: int = 20
    ) -> List[Dict[str, str]]:
        """
        Récupère le contexte de conversation depuis Redis et la base de données
        """
        # Récupérer les messages récents depuis Redis (cache)
        cache_key = f"chat:conversation:{conversation_id or 'new'}:messages"
        recent_messages = cache.get(cache_key, [])

        if len(recent_messages) >= limit:
            return recent_messages[-limit:]

        # Si pas assez de messages en cache, récupérer depuis la DB
        from apps.chat.models import Message, Conversation

        if conversation_id:
            try:
                conversation = await Conversation.objects.aget(id=conversation_id, user_id=user_id)
                messages = await Message.objects.filter(
                    conversation=conversation
                ).order_by('created_at').values('role', 'content')[:limit]

                message_list = [
                    {"role": msg["role"], "content": msg["content"]}
                    for msg in messages
                ]
                return message_list
            except Conversation.DoesNotExist:
                pass

        return recent_messages

    @staticmethod
    async def get_user_profile_context(user_id: int) -> str:
        """
        Récupère le contexte du profil utilisateur pour personnaliser les réponses
        """
        from apps.accounts.models import UserProfile

        try:
            profile = await UserProfile.objects.aget(user_id=user_id)
            context = f"""
Profil utilisateur :
- Âge : {profile.age} ans
- Poids : {profile.weight} kg
- Taille : {profile.height} cm
- Objectifs : {', '.join(profile.fitness_goals)}
- Niveau d'activité : {profile.activity_level}
"""
            return context
        except UserProfile.DoesNotExist:
            return ""

    @staticmethod
    async def generate_response(
        user_id: int,
        user_message: str,
        conversation_id: Optional[str] = None,
        stream: bool = True
    ) -> AsyncGenerator[str, None]:
        """
        Génère une réponse de l'IA en streaming
        """
        # Construire le contexte
        conversation_messages = await OpenAIService.get_conversation_context(
            user_id, conversation_id
        )
        user_profile = await OpenAIService.get_user_profile_context(user_id)

        # Construire les messages pour OpenAI
        messages = [
            {"role": "system", "content": OpenAIService.SYSTEM_PROMPT + user_profile}
        ]

        # Ajouter l'historique de conversation
        for msg in conversation_messages:
            messages.append({
                "role": msg["role"],
                "content": msg["content"]
            })

        # Ajouter le message actuel
        messages.append({
            "role": "user",
            "content": user_message
        })

        # Appel à OpenAI avec streaming
        try:
            client = get_openai_client()
            stream_response = await client.chat.completions.create(
                model="gpt-4o",
                messages=messages,
                temperature=0.7,
                max_tokens=1000,  # Réduit à 1000 pour éviter les timeouts
                stream=stream,
                timeout=10.0,  # Timeout de 10 secondes
            )

            if stream:
                full_response = ""
                async for chunk in stream_response:
                    if chunk.choices[0].delta.content:
                        content = chunk.choices[0].delta.content
                        full_response += content
                        yield content

                # Sauvegarder dans la mémoire long terme
                await memory_service.save_conversation_memory(
                    user_id=user_id,
                    conversation_id=conversation_id,
                    user_message=user_message,
                    ai_response=full_response
                )
            else:
                response = stream_response.choices[0].message.content
                yield response

        except ValueError as e:
            # OpenAI non configuré : utiliser fallback
            fallback = get_fallback_response()
            if stream:
                for word in fallback.split():
                    yield word + " "
            else:
                yield fallback
        except Exception as e:
            # Autre erreur : fallback avec message d'erreur
            error_msg = f"Erreur de communication avec l'IA : {str(e)}"
            if stream:
                for word in error_msg.split():
                    yield word + " "
            else:
                yield error_msg

    @staticmethod
    async def generate_program(
        user_id: int,
        goal: str,
        duration_weeks: int,
        frequency_per_week: int
    ) -> Dict:
        """
        Génère un programme d'entraînement personnalisé via l'IA
        """
        user_profile = await OpenAIService.get_user_profile_context(user_id)

        prompt = f"""
Crée un programme d'entraînement détaillé au format JSON avec les spécifications suivantes :

Objectif : {goal}
Durée : {duration_weeks} semaines
Fréquence : {frequency_per_week} séances par semaine

{user_profile}

Format de réponse attendu (JSON) :
{{
    "name": "Nom du programme",
    "description": "Description du programme",
    "weeks": [
        {{
            "week_number": 1,
            "sessions": [
                {{
                    "day": 1,
                    "exercises": [
                        {{
                            "name": "Nom de l'exercice",
                            "sets": 3,
                            "reps": "12-15",
                            "rest_seconds": 60,
                            "notes": "Notes additionnelles"
                        }}
                    ]
                }}
            ]
        }}
    ]
}}
"""

        try:
            client = get_openai_client()
            response = await client.chat.completions.create(
                model="gpt-4o",
                messages=[
                    {"role": "system", "content": OpenAIService.SYSTEM_PROMPT},
                    {"role": "user", "content": prompt}
                ],
                temperature=0.8,
                response_format={"type": "json_object"}
            )

            program_json = json.loads(response.choices[0].message.content)
            return program_json

        except Exception as e:
            raise Exception(f"Erreur lors de la génération du programme : {str(e)}")

