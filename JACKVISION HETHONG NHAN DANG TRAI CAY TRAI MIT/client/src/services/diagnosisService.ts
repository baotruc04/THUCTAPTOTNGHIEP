import { fetchApi } from './api';
import { Diagnosis } from '../types';

export const getDiagnosesApi = () => fetchApi<Diagnosis[]>('/diagnoses');
export const scanImageApi = (imageUrl: string, diagnosisType: 'DISEASE' | 'RIPENESS', gardenId?: number) => fetchApi<{ success: boolean; diagnosis: Diagnosis }>('/diagnoses/scan', {
  method: 'POST',
  body: JSON.stringify({ imageUrl, diagnosisType, gardenId }),
});
