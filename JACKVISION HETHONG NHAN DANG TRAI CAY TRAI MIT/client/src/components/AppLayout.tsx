import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Menu, LayoutDashboard, Camera, History, MessageSquare, Trees, LogOut, Bell, Shield, Leaf } from 'lucide-react';
import { Button } from './ui/button';

export type PageKey = 'dashboard' | 'camera_scan' | 'diagnoses' | 'chat' | 'gardens';

interface SidebarItem {
  key: PageKey;
  label: string;
  icon: React.ReactNode;
  roles?: string[];
}

const SIDEBAR_ITEMS: SidebarItem[] = [
  { key: 'dashboard', label: 'Tổng quan', icon: <LayoutDashboard className="w-5 h-5" /> },
  { key: 'camera_scan', label: 'Quét Camera AI', icon: <Camera className="w-5 h-5" /> },
  { key: 'diagnoses', label: 'Lịch sử Chẩn đoán', icon: <History className="w-5 h-5" /> },
  { key: 'chat', label: 'Chatbot Tư Vấn', icon: <MessageSquare className="w-5 h-5" /> },
  { key: 'gardens', label: 'Quản lý Vườn', icon: <Trees className="w-5 h-5" /> },
];

export default function AppLayout({ 
  children, 
  currentPage, 
  onNavigate 
}: { 
  children: React.ReactNode;
  currentPage: PageKey;
  onNavigate: (key: PageKey) => void;
}) {
  const { user, logout } = useAuth();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const filteredItems = SIDEBAR_ITEMS.filter(item => !item.roles || item.roles.includes(user?.role || ''));

  return (
    <div className="flex h-screen bg-background overflow-hidden selection:bg-primary/30">
      {/* Sidebar */}
      <aside className={`
        fixed inset-y-0 left-0 z-50 w-64 bg-card border-r border-border shadow-xl transform transition-transform duration-300 ease-in-out
        md:relative md:translate-x-0 flex flex-col
        ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="flex items-center justify-center h-20 border-b border-border bg-card">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-primary/10 rounded-xl">
              <Leaf className="w-8 h-8 text-primary" />
            </div>
            <div className="flex flex-col">
              <h1 className="text-xl font-bold bg-gradient-to-r from-primary to-green-400 bg-clip-text text-transparent">JackVision</h1>
              <span className="text-[10px] text-muted-foreground uppercase tracking-widest font-medium">Hệ thống AI</span>
            </div>
          </div>
        </div>
        
        <nav className="flex-1 overflow-y-auto py-6 px-4 space-y-2">
          {filteredItems.map((item) => {
            const isActive = currentPage === item.key;
            return (
              <button
                key={item.key}
                onClick={() => {
                  onNavigate(item.key);
                  setIsMobileMenuOpen(false);
                }}
                className={`
                  w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group
                  ${isActive 
                    ? 'bg-primary text-primary-foreground shadow-md shadow-primary/20 scale-[1.02]' 
                    : 'text-muted-foreground hover:bg-secondary hover:text-foreground hover:scale-[1.01]'
                  }
                `}
              >
                <div className={`transition-transform duration-200 ${isActive ? 'scale-110' : 'group-hover:scale-110'}`}>
                  {item.icon}
                </div>
                <span className="font-medium">{item.label}</span>
                {isActive && (
                  <div className="ml-auto w-1.5 h-1.5 rounded-full bg-primary-foreground animate-pulse" />
                )}
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-border bg-secondary/30">
          <div className="flex items-center gap-3 px-2 py-3 mb-3 bg-background rounded-lg border border-border">
            <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
              <Shield className="w-5 h-5 text-primary" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-foreground truncate">{user?.fullName}</p>
              <p className="text-xs text-muted-foreground truncate">{user?.email}</p>
            </div>
          </div>
          <Button 
            variant="destructive" 
            className="w-full justify-start gap-2 shadow-sm"
            onClick={logout}
          >
            <LogOut className="w-4 h-4" />
            Đăng xuất
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden bg-secondary/10">
        <header className="h-16 flex items-center justify-between px-6 bg-card border-b border-border shadow-sm z-10">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              <Menu className="w-5 h-5" />
            </Button>
            <h2 className="text-xl font-semibold text-foreground hidden sm:block">
              {SIDEBAR_ITEMS.find(i => i.key === currentPage)?.label}
            </h2>
          </div>
          
          <div className="flex items-center gap-3">
            <Button variant="outline" size="icon" className="relative bg-background">
              <Bell className="w-5 h-5 text-muted-foreground" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-destructive rounded-full animate-ping" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-destructive rounded-full" />
            </Button>
            <div className="hidden sm:flex flex-col items-end mr-2">
              <span className="text-sm font-medium text-foreground">{user?.fullName}</span>
              <span className="text-xs text-muted-foreground capitalize">{user?.role.toLowerCase()}</span>
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-auto p-4 md:p-6 lg:p-8 scroll-smooth">
          <div className="max-w-7xl mx-auto animate-fade-in">
            {children}
          </div>
        </main>
      </div>

      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-background/80 backdrop-blur-sm z-40 md:hidden animate-in fade-in duration-200"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}
    </div>
  );
}
