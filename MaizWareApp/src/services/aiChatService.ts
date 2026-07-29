import { apiClient } from '@/services/apiClient';

export type AiMessageDto = {
  aiMessageId: number;
  aiConversationId: number;
  senderType: 'Usuario' | 'Asistente';
  messageText: string;
  sentAt: string;
};

export type AiConversationDto = {
  aiConversationId: number;
  userId: number;
  title: string;
  startedAt: string;
  closedAt?: string;
  messages: AiMessageDto[];
};

export const aiChatService = {
  getUserConversations: (userId: number) =>
    apiClient.get<AiConversationDto[]>(`/ai-chat/user/${userId}/conversations`),
  getConversation: (conversationId: number) =>
    apiClient.get<AiConversationDto>(`/ai-chat/conversations/${conversationId}`),
  createConversation: (request: {
    userId: number;
    title?: string;
    initialMessage?: string;
  }) => apiClient.post<AiConversationDto>('/ai-chat/conversations', request),
  addMessage: (
    conversationId: number,
    request: { messageText: string; autoReply?: boolean },
  ) =>
    apiClient.post<AiConversationDto>(
      `/ai-chat/conversations/${conversationId}/messages`,
      request,
    ),
  closeConversation: (conversationId: number) =>
    apiClient.put<AiConversationDto>(
      `/ai-chat/conversations/${conversationId}/close`,
    ),
  deleteConversation: (conversationId: number) =>
    apiClient.delete<void>(`/ai-chat/conversations/${conversationId}`),
};

