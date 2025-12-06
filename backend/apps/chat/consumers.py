"""
WebSocket Consumer pour le chat en temps réel
Utilise Django Channels pour gérer les connexions WebSocket
"""

import json
import asyncio
from channels.generic.websocket import AsyncWebsocketConsumer
from channels.db import database_sync_to_async
from django.contrib.auth.models import AnonymousUser
from apps.chat.services.openai_service import OpenAIService
from apps.chat.models import Conversation, Message


class ChatConsumer(AsyncWebsocketConsumer):
    """Consumer WebSocket pour le chat IA"""

    async def connect(self):
        """Gérer la connexion WebSocket"""
        self.user = self.scope.get("user")
        self.conversation_id = None
        self.room_group_name = None

        if isinstance(self.user, AnonymousUser):
            await self.close()
            return

        # Créer ou récupérer la conversation
        self.conversation_id = await self.get_or_create_conversation()

        # Rejoindre le groupe de conversation
        self.room_group_name = f"chat_{self.conversation_id}"
        await self.channel_layer.group_add(
            self.room_group_name,
            self.channel_name
        )

        await self.accept()

        # Envoyer un message de bienvenue
        await self.send(text_data=json.dumps({
            "type": "connection",
            "message": "Connecté au chat FitMind AI",
            "conversation_id": str(self.conversation_id)
        }))

    async def disconnect(self, close_code):
        """Gérer la déconnexion"""
        if self.room_group_name:
            await self.channel_layer.group_discard(
                self.room_group_name,
                self.channel_name
            )

    async def receive(self, text_data):
        """Recevoir un message du client"""
        try:
            data = json.loads(text_data)
            message_type = data.get("type", "message")
            content = data.get("content", "")

            if message_type == "message" and content:
                await self.handle_message(content)
            elif message_type == "ping":
                await self.send(text_data=json.dumps({"type": "pong"}))

        except json.JSONDecodeError:
            await self.send(text_data=json.dumps({
                "type": "error",
                "error": "Format de message invalide"
            }))

    async def handle_message(self, content: str):
        """Traiter un message utilisateur"""
        user_id = self.user.id

        # Sauvegarder le message utilisateur
        user_message = await self.save_message("user", content)

        # Envoyer confirmation de réception
        await self.send(text_data=json.dumps({
            "type": "stream_start",
            "message": "FitMind AI réfléchit..."
        }))

        # Générer la réponse de l'IA en streaming
        full_response = ""
        try:
            async for chunk in OpenAIService.generate_response(
                user_id=user_id,
                user_message=content,
                conversation_id=str(self.conversation_id),
                stream=True
            ):
                full_response += chunk
                # Envoyer chaque chunk au client
                await self.send(text_data=json.dumps({
                    "type": "stream_chunk",
                    "content": chunk
                }))

            # Sauvegarder la réponse complète
            await self.save_message("assistant", full_response)

            # Signal de fin de stream
            await self.send(text_data=json.dumps({
                "type": "stream_end",
                "message": "Réponse complète"
            }))

        except Exception as e:
            error_message = f"Erreur lors de la génération de la réponse : {str(e)}"
            await self.send(text_data=json.dumps({
                "type": "error",
                "error": error_message
            }))

    @database_sync_to_async
    def get_or_create_conversation(self):
        """Créer ou récupérer une conversation"""
        conversation, created = Conversation.objects.get_or_create(
            user=self.user,
            defaults={"title": "Nouvelle conversation"}
        )
        return conversation.id

    @database_sync_to_async
    def save_message(self, role: str, content: str):
        """Sauvegarder un message en base de données"""
        conversation = Conversation.objects.get(id=self.conversation_id)
        message = Message.objects.create(
            conversation=conversation,
            role=role,
            content=content
        )
        return message

    async def chat_message(self, event):
        """Recevoir un message du groupe (pour broadcast)"""
        await self.send(text_data=json.dumps({
            "type": "message",
            "content": event["content"]
        }))

