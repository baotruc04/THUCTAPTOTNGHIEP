import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Button } from '../components/ui/button';
import { Leaf, Lock, Mail, User as UserIcon, Cherry, Grape, Citrus, Apple } from 'lucide-react';

export default function LoginPage() {
  const { login, register } = useAuth();
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('admin@jackvision.vn');
  const [password, setPassword] = useState('123456');
  const [fullName, setFullName] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (isLogin) {
        await login(email, password);
      } else {
        await register(email, password, fullName);
      }
    } catch (err: any) {
      setError(err.message || 'Có lỗi xảy ra');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen relative overflow-hidden flex items-center justify-center bg-gradient-to-br from-green-100 via-emerald-50 to-teal-100 p-4">
      {/* Animated Floating Fruits Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-40">
        <div className="absolute top-10 left-10 animate-[bounce_8s_ease-in-out_infinite]"><Apple className="w-16 h-16 text-red-400" /></div>
        <div className="absolute top-32 right-20 animate-[bounce_6s_ease-in-out_infinite_reverse]"><Citrus className="w-20 h-20 text-orange-400" /></div>
        <div className="absolute bottom-20 left-32 animate-[bounce_7s_ease-in-out_infinite]"><Cherry className="w-14 h-14 text-rose-500" /></div>
        <div className="absolute bottom-40 right-40 animate-[bounce_9s_ease-in-out_infinite_reverse]"><Grape className="w-16 h-16 text-purple-400" /></div>
        <div className="absolute top-1/2 left-1/4 animate-[spin_12s_linear_infinite]"><Leaf className="w-12 h-12 text-green-500" /></div>
        <div className="absolute top-1/4 right-1/3 animate-[pulse_4s_ease-in-out_infinite]"><div className="text-6xl">🍉</div></div>
        <div className="absolute bottom-1/4 left-2/3 animate-[bounce_5s_ease-in-out_infinite]"><div className="text-5xl">🍌</div></div>
        <div className="absolute top-2/3 right-10 animate-[pulse_6s_ease-in-out_infinite]"><div className="text-5xl">🍍</div></div>
      </div>

      <div className="w-full max-w-md bg-white/90 backdrop-blur-md rounded-3xl shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-500 relative z-10 border border-white/50">
        <div className="bg-gradient-to-r from-emerald-500 to-green-600 p-8 text-center text-white relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-20 mix-blend-overlay"></div>
          <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4 backdrop-blur-md border border-white/30 shadow-inner animate-[bounce_3s_ease-in-out_infinite]">
            <Leaf className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight drop-shadow-md">JackVision</h1>
          <p className="text-emerald-50 mt-2 font-medium">Hệ thống AI Phân Tích Cây Trồng</p>
        </div>

        <div className="flex border-b border-gray-100 bg-gray-50/50">
          <button 
            type="button"
            className={`flex-1 py-4 text-center font-bold transition-all duration-300 ${isLogin ? 'text-emerald-600 border-b-4 border-emerald-500 bg-white' : 'text-gray-400 hover:text-emerald-500 hover:bg-white'}`}
            onClick={() => setIsLogin(true)}
          >
            Đăng nhập
          </button>
          <button 
            type="button"
            className={`flex-1 py-4 text-center font-bold transition-all duration-300 ${!isLogin ? 'text-emerald-600 border-b-4 border-emerald-500 bg-white' : 'text-gray-400 hover:text-emerald-500 hover:bg-white'}`}
            onClick={() => setIsLogin(false)}
          >
            Đăng ký mới
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-8 space-y-6">
          {error && (
            <div className="bg-red-50 text-red-600 border border-red-200 text-sm p-4 rounded-xl text-center font-medium animate-in slide-in-from-top-2">
              {error}
            </div>
          )}

          <div className="space-y-4">
            {!isLogin && (
              <div className="relative animate-in slide-in-from-right-4 duration-300">
                <UserIcon className="absolute left-4 top-3.5 h-5 w-5 text-emerald-400" />
                <input
                  type="text"
                  placeholder="Họ và tên của bạn"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full pl-12 pr-4 py-3.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 focus:bg-white transition-all outline-none"
                  required
                />
              </div>
            )}
            
            <div className="relative animate-in slide-in-from-right-4 duration-400">
              <Mail className="absolute left-4 top-3.5 h-5 w-5 text-emerald-400" />
              <input
                type="email"
                placeholder="Email của bạn"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-12 pr-4 py-3.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 focus:bg-white transition-all outline-none"
                required
              />
            </div>

            <div className="relative animate-in slide-in-from-right-4 duration-500">
              <Lock className="absolute left-4 top-3.5 h-5 w-5 text-emerald-400" />
              <input
                type="password"
                placeholder="Mật khẩu"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-12 pr-4 py-3.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 focus:bg-white transition-all outline-none"
                required
              />
            </div>
          </div>

          <Button 
            type="submit" 
            className="w-full py-6 text-lg font-bold rounded-xl shadow-lg shadow-emerald-500/30 bg-emerald-500 hover:bg-emerald-600 transition-all hover:scale-[1.02] active:scale-95"
            disabled={loading}
          >
            {loading ? 'Đang xử lý...' : isLogin ? 'Đăng nhập vào hệ thống' : 'Tạo tài khoản Nông dân'}
          </Button>
        </form>
      </div>
    </div>
  );
}
