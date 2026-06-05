import { fetchApi } from './api';
import { DashboardStats } from '../types';

export const getDashboardStatsApi = () => fetchApi<DashboardStats>('/dashboard/stats');
