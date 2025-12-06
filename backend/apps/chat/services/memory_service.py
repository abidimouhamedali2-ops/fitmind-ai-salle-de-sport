"""
Memory service for long-term conversation memory
Uses Redis cache and database for conversation context
"""
from django.core.cache import cache
from typing import List, Dict
from apps.chat.models import Message, Conversation


class MemoryService:
    """Service for managing conversation memory"""
    
    @staticmethod
    async def save_conversation_memory(
        user_id: int,
        conversation_id: str,
        user_message: str,
        ai_response: str
    ):
        """
        Save conversation to cache and database
        """
        # Cache key for recent messages
        cache_key = f"chat:conversation:{conversation_id}:messages"
        
        # Get existing messages from cache
        messages = cache.get(cache_key, [])
        
        # Add new messages
        messages.append({
            "role": "user",
            "content": user_message
        })
        messages.append({
            "role": "assistant",
            "content": ai_response
        })
        
        # Keep only last 50 messages in cache
        if len(messages) > 50:
            messages = messages[-50:]
        
        # Save to cache (expire in 24 hours)
        cache.set(cache_key, messages, timeout=86400)
        
        # Messages are already saved to database by the consumer/view
    
    @staticmethod
    def get_recent_messages(conversation_id: str, limit: int = 20) -> List[Dict]:
        """
        Get recent messages from cache
        """
        cache_key = f"chat:conversation:{conversation_id}:messages"
        messages = cache.get(cache_key, [])
        return messages[-limit:] if len(messages) > limit else messages

