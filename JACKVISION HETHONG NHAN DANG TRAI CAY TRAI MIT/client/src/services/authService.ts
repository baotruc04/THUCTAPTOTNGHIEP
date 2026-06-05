import { fetchApi } from './api';
import { User } from '../types';

export const loginApi = (email: string, password: string) => fetchApi<{ success: boolean; token: string; user: User }>('/auth/login', {
  method: 'POST',
  body: JSON.stringify({ email, password }),
});

export const registerApi = (email: string, password: string, fullName: string) => fetchApi<{ success: boolean; token: string; user: User }>('/auth/register', {
  method: 'POST',
  body: JSON.stringify({ email, password, fullName }),
});

export const getMeApi = () => fetchApi<{ success: boolean; user: User }>('/auth/me');
