import React, { useState } from 'react';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import AppLayout, { PageKey } from './components/AppLayout';
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import CameraScanPage from './pages/CameraScanPage';
import DiagnosesPage from './pages/DiagnosesPage';
import ChatPage from './pages/ChatPage';
import GardensPage from './pages/GardensPage';

const PAGE_MAP: Record<PageKey, React.ReactNode> = {
  dashboard: <DashboardPage />,
  camera_scan: <CameraScanPage />,
  diagnoses: <DiagnosesPage />,
  chat: <ChatPage />,
  gardens: <GardensPage />,
};

function AppContent() {
  const { user } = useAuth();
  const [currentPage, setCurrentPage] = useState<PageKey>('dashboard');

  if (!user) return <LoginPage />;

  return (
    <AppLayout currentPage={currentPage} onNavigate={setCurrentPage}>
      {PAGE_MAP[currentPage]}
    </AppLayout>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}
