import { useState, useCallback, useEffect } from 'react';
import { useWebSocket } from './useWebSocket';
import { chatApi } from '@/lib/api/chat';
import { advancedAI } from '@/lib/api/advancedAI';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

interface UseChatReturn {
  messages: Message[];
  sendMessage: (content: string) => Promise<void>;
  isLoading: boolean;
  error: string | null;
  clearMessages: () => void;
}

export function useChat(): UseChatReturn {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { socket, isConnected } = useWebSocket();

  // Écouter les messages du WebSocket
  useEffect(() => {
    if (!socket) return;

    const handleMessage = (data: {
      type: string;
      content?: string;
      message?: string;
      error?: string;
    }) => {
      if (data.type === 'message') {
        const newMessage: Message = {
          id: `msg-${Date.now()}-${Math.random()}`,
          role: 'assistant',
          content: data.content || data.message || '',
          timestamp: new Date(),
        };
        setMessages((prev) => [...prev, newMessage]);
        setIsLoading(false);
      } else if (data.type === 'error') {
        setError(data.error || 'Une erreur est survenue');
        setIsLoading(false);
      } else if (data.type === 'stream_start') {
        setIsLoading(true);
      } else if (data.type === 'stream_chunk') {
        // Gérer le streaming de réponse
        setMessages((prev) => {
          const lastMessage = prev[prev.length - 1];
          if (lastMessage && lastMessage.role === 'assistant') {
            return [
              ...prev.slice(0, -1),
              {
                ...lastMessage,
                content: lastMessage.content + (data.content || ''),
              },
            ];
          }
          return prev;
        });
      } else if (data.type === 'stream_end') {
        setIsLoading(false);
      }
    };

    socket.on('message', handleMessage);
    socket.on('error', handleMessage);

    return () => {
      socket.off('message', handleMessage);
      socket.off('error', handleMessage);
    };
  }, [socket]);

  const sendMessage = useCallback(
    async (content: string) => {
      if (!content.trim()) return;

      console.log('🚀 Sending message:', content); // Debug log
      console.log('📋 Message length:', content.length); // Debug log
      console.log('📋 Message words:', content.split(' ').length); // Debug log

      const userMessage: Message = {
        id: `msg-${Date.now()}-${Math.random()}`,
        role: 'user',
        content: content.trim(),
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, userMessage]);
      setIsLoading(true);
      setError(null);

      try {
        // Toujours essayer l'API avancée en premier
        try {
          const conversationHistory = messages.map(msg => ({
            role: msg.role as 'user' | 'assistant',
            content: msg.content
          }));
          
          console.log('📝 Calling advanced AI with:', { 
            content: content.trim(), 
            historyLength: conversationHistory.length,
            firstHistoryWord: conversationHistory[0]?.content?.split(' ')[0] || 'none'
          });
          
          const aiResponse = await advancedAI.generateResponse(content.trim(), conversationHistory);
          
          console.log('✅ AI Response received:', {
            length: aiResponse.content.length,
            preview: aiResponse.content.substring(0, 100) + '...',
            model: aiResponse.model
          });
          
          const assistantMessage: Message = {
            id: `msg-${Date.now()}-${Math.random()}`,
            role: 'assistant',
            content: aiResponse.content,
            timestamp: new Date(),
          };
          
          setMessages((prev) => [...prev, assistantMessage]);
          setIsLoading(false);
          return;
          
        } catch (aiError) {
          console.warn('Advanced AI failed, falling back to basic API:', aiError);
        }

        // Fallback: WebSocket si disponible
        if (isConnected && socket) {
          console.log('🔌 Using WebSocket fallback with content:', content.trim());
          socket.emit('message', {
            content: content.trim(),
            conversation_id: null,
          });
        } else {
          // Fallback final: REST API basique
          console.log('🌐 Using REST API fallback with content:', content.trim());
          const response = await chatApi.sendMessage(content.trim());
          const assistantMessage: Message = {
            id: `msg-${Date.now()}-${Math.random()}`,
            role: 'assistant',
            content: response.content,
            timestamp: new Date(),
          };
          setMessages((prev) => [...prev, assistantMessage]);
          setIsLoading(false);
        }
      } catch (err) {
        console.error('❌ All methods failed, using final fallback:', err);
        
        // Dernier fallback: réponse locale
        const fallbackResponse = await advancedAI.generateResponse(content.trim(), messages.map(msg => ({
          role: msg.role as 'user' | 'assistant',
          content: msg.content
        })));
        
        console.log('🔄 Using fallback response, length:', fallbackResponse.content.length);
        
        const assistantMessage: Message = {
          id: `msg-${Date.now()}-${Math.random()}`,
          role: 'assistant',
          content: fallbackResponse.content,
          timestamp: new Date(),
        };
        
        setMessages((prev) => [...prev, assistantMessage]);
        setIsLoading(false);
        
        setError(
          err instanceof Error ? err.message : 'Erreur lors de l\'envoi du message'
        );
      }
    },
    [socket, isConnected, messages]
  );

  const clearMessages = useCallback(() => {
    setMessages([]);
    setError(null);
  }, []);

  return {
    messages,
    sendMessage,
    isLoading,
    error,
    clearMessages,
  };
}

