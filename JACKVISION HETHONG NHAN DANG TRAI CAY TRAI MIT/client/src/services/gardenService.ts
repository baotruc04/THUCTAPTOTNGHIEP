import { fetchApi } from './api';
import { Garden } from '../types';

export const getGardensApi = () => fetchApi<Garden[]>('/gardens');
export const createGardenApi = (data: Partial<Garden>) => fetchApi<{success: boolean, garden: Garden}>('/gardens', {
  method: 'POST',
  body: JSON.stringify(data)
});
export const updateGardenApi = (id: number, data: Partial<Garden>) => fetchApi<{success: boolean, garden: Garden}>(`/gardens/${id}`, {
  method: 'PUT',
  body: JSON.stringify(data)
});
