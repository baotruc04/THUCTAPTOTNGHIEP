export interface User {
  userId: number;
  email: string;
  fullName: string;
  role: 'ADMIN' | 'FARMER';
}

export interface Garden {
  garden_id: number;
  user_id: number;
  name: string;
  location: string;
  area_sqm: number;
  num_trees: number;
  created_at: string;
}

export interface Diagnosis {
  diagnosis_id: number;
  user_id: number;
  garden_id: number;
  image_url: string;
  diagnosis_type: 'DISEASE' | 'RIPENESS';
  result_label: string;
  confidence: number;
  recommendation: string;
  created_at: string;
  garden_name?: string;
}

export interface ChatSession {
  session_id: number;
  user_id: number;
  diagnosis_id?: number;
  title: string;
  created_at: string;
  last_message?: string;
}

export interface Message {
  message_id: number;
  session_id: number;
  sender: 'USER' | 'BOT';
  content: string;
  created_at: string;
}

export interface DashboardStats {
  totalGardens: number;
  totalDiagnoses: number;
  totalDiseases: number;
  healthScore: number;
}
