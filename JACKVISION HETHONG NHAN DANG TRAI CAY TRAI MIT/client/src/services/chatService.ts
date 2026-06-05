import { fetchApi } from './api';
import { ChatSession } from '../types';

export const getChatSessionsApi = () => fetchApi<ChatSession[]>('/chat/sessions');
export const sendMessageApi = (sessionId: number | undefined, content: string) => fetchApi<{ success: boolean; sessionId: number; reply: string }>('/chat/message', {
  method: 'POST',
  body: JSON.stringify({ sessionId, content }),
});
