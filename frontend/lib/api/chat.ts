import { apiClient } from './client';

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

export interface SendMessageRequest {
  content: string;
  conversation_id?: string | null;
}

export interface SendMessageResponse {
  content: string;
  conversation_id: string;
  message_id: string;
}

export const chatApi = {
  /**
   * Envoyer un message via REST API (fallback si WebSocket indisponible)
   */
  async sendMessage(
    content: string,
    conversationId?: string | null
  ): Promise<SendMessageResponse> {
    const response = await apiClient.post<SendMessageResponse>('/chat/messages/', {
      content,
      conversation_id: conversationId,
    });
    return response.data;
  },

  /**
   * Récupérer l'historique d'une conversation
   */
  async getConversation(conversationId: string): Promise<ChatMessage[]> {
    const response = await apiClient.get<ChatMessage[]>(
      `/chat/conversations/${conversationId}/messages/`
    );
    return response.data;
  },

  /**
   * Lister les conversations de l'utilisateur
   */
  async getConversations(): Promise<Array<{ id: string; title: string; updated_at: string }>> {
    const response = await apiClient.get('/chat/conversations/');
    return response.data;
  },

  /**
   * Créer une nouvelle conversation
   */
  async createConversation(title?: string): Promise<{ id: string; title: string }> {
    const response = await apiClient.post('/chat/conversations/', {
      title: title || 'Nouvelle conversation',
    });
    return response.data;
  },

  /**
   * Supprimer une conversation
   */
  async deleteConversation(conversationId: string): Promise<void> {
    await apiClient.delete(`/chat/conversations/${conversationId}/`);
  },
};

