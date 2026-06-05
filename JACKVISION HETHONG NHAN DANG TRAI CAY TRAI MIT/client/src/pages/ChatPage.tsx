import React, { useEffect, useState, useRef } from 'react';
import { getChatSessionsApi, sendMessageApi } from '../services';
import { ChatSession } from '../types';
import { Send, Bot, User as UserIcon } from 'lucide-react';
import { Button } from '../components/ui/button';

export default function ChatPage() {
  const [sessions, setSessions] = useState<ChatSession[]>([]);
  const [activeSessionId, setActiveSessionId] = useState<number | undefined>();
  const [messages, setMessages] = useState<{sender: 'USER'|'BOT', content: string}[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    getChatSessionsApi().then(setSessions).catch(console.error);
  }, []);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { sender: 'USER', content: userMsg }]);
    setLoading(true);

    try {
      const res = await sendMessageApi(activeSessionId, userMsg);
      if (!activeSessionId) {
        setActiveSessionId(res.sessionId);
        // Refresh sessions list ideally
      }
      setMessages(prev => [...prev, { sender: 'BOT', content: res.reply }]);
    } catch (err) {
      setMessages(prev => [...prev, { sender: 'BOT', content: 'Xin lỗi, tôi đang gặp lỗi kết nối.' }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex h-[calc(100vh-8rem)] gap-4">
      {/* Sidebar history */}
      <div className="w-1/3 bg-card border border-border rounded-xl shadow-sm flex flex-col hidden md:flex">
        <div className="p-4 border-b border-border">
          <Button className="w-full" onClick={() => { setActiveSessionId(undefined); setMessages([]); }}>
            + Phiên tư vấn mới
          </Button>
        </div>
        <div className="flex-1 overflow-y-auto p-2 space-y-1">
          {sessions.map(s => (
            <button 
              key={s.session_id} 
              className={`w-full text-left p-3 rounded-lg hover:bg-secondary/50 transition-colors ${activeSessionId === s.session_id ? 'bg-primary/10 text-primary font-medium' : ''}`}
              onClick={() => setActiveSessionId(s.session_id)}
            >
              <p className="truncate text-sm">{s.title}</p>
              <p className="truncate text-xs text-muted-foreground mt-1">{s.last_message}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 bg-card border border-border rounded-xl shadow-sm flex flex-col">
        <div className="p-4 border-b border-border bg-secondary/20 flex items-center gap-3">
          <div className="w-10 h-10 bg-primary/20 rounded-full flex items-center justify-center text-primary">
            <Bot className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-bold">JackVision AI</h3>
            <p className="text-xs text-green-600">Đang hoạt động</p>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.length === 0 && (
            <div className="text-center text-muted-foreground mt-10">
              <Bot className="w-16 h-16 mx-auto mb-4 opacity-20" />
              <p>Xin chào! Tôi là trợ lý AI chuyên gia Nông nghiệp.</p>
              <p className="text-sm">Bạn cần tư vấn về cách chăm sóc cây mít hay chữa bệnh gì?</p>
            </div>
          )}

          {messages.map((m, i) => (
            <div key={i} className={`flex gap-3 ${m.sender === 'USER' ? 'flex-row-reverse' : ''}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${m.sender === 'USER' ? 'bg-blue-100 text-blue-600' : 'bg-green-100 text-green-600'}`}>
                {m.sender === 'USER' ? <UserIcon className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
              </div>
              <div className={`max-w-[75%] p-3 rounded-2xl ${m.sender === 'USER' ? 'bg-primary text-primary-foreground rounded-tr-sm' : 'bg-secondary text-foreground rounded-tl-sm'}`}>
                {m.content}
              </div>
            </div>
          ))}
          {loading && (
            <div className="flex gap-3">
              <div className="w-8 h-8 rounded-full bg-green-100 text-green-600 flex items-center justify-center flex-shrink-0">
                <Bot className="w-4 h-4" />
              </div>
              <div className="bg-secondary p-4 rounded-2xl rounded-tl-sm flex gap-1">
                <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" />
                <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '0.4s' }} />
              </div>
            </div>
          )}
          <div ref={endRef} />
        </div>

        <form onSubmit={handleSend} className="p-4 border-t border-border bg-background/50 flex gap-2">
          <input 
            type="text" 
            placeholder="Nhập câu hỏi của bạn..." 
            className="flex-1 border border-border rounded-xl px-4 py-2 outline-none focus:border-primary focus:ring-1 focus:ring-primary"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={loading}
          />
          <Button type="submit" disabled={loading || !input.trim()} className="rounded-xl px-6">
            <Send className="w-5 h-5" />
          </Button>
        </form>
      </div>
    </div>
  );
}
