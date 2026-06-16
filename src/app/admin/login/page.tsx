'use client';

import React, { useState, useEffect } from 'react';
import { isSupabaseConfigured, supabase } from '@/services/db';
import { Sparkles, ShieldCheck, Mail, Lock } from 'lucide-react';

interface LoginProps {
  onLoginSuccess?: () => void;
}

export default function AdminLoginPage({ onLoginSuccess }: LoginProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [dbConfigured, setDbConfigured] = useState(false);

  useEffect(() => {
    setDbConfigured(isSupabaseConfigured);
  }, []);

  const handleLiveLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!dbConfigured || !supabase) {
      setError('Cơ sở dữ liệu Supabase chưa được cấu hình. Vui lòng dùng Đăng nhập Demo.');
      return;
    }
    setLoading(true);
    setError('');
    try {
      const { error: authError } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      if (authError) {
        setError('Tài khoản hoặc mật khẩu không chính xác.');
      } else {
        sessionStorage.setItem('admin_logged', 'true');
        if (onLoginSuccess) {
          onLoginSuccess();
        } else {
          window.location.reload();
        }
      }
    } catch (err) {
      console.error(err);
      setError('Đã xảy ra lỗi khi đăng nhập.');
    } finally {
      setLoading(false);
    }
  };

  const handleDemoLogin = () => {
    sessionStorage.setItem('admin_logged', 'true');
    sessionStorage.setItem('admin_demo_mode', 'true');
    if (onLoginSuccess) {
      onLoginSuccess();
    } else {
      window.location.reload();
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-neutral-900 p-4 font-sans select-none">
      <div className="relative w-full max-w-md bg-neutral-950 border border-neutral-800 rounded-2xl p-6 md:p-10 shadow-2xl flex flex-col gap-6">
        {/* Header */}
        <div className="text-center flex flex-col gap-2">
          <span className="text-accent text-[10px] font-bold tracking-[0.3em] uppercase flex items-center justify-center gap-1">
            <Sparkles size={12} /> CMS Showroom Hoàng Gia
          </span>
          <h1 className="text-lg md:text-2xl font-extrabold text-white uppercase tracking-wider">
            Đăng nhập hệ thống
          </h1>
          <div className="w-12 h-0.5 bg-accent mx-auto mt-1"></div>
        </div>

        {/* Info Alerts */}
        {!dbConfigured && (
          <div className="bg-amber-950/40 border border-amber-900/60 text-amber-300 text-[11px] p-3.5 rounded-lg leading-relaxed">
            <p className="font-bold flex items-center gap-1.5 uppercase mb-1">
              ⚠️ Đang chạy Demo Mode
            </p>
            Hệ thống chưa phát hiện cấu hình Supabase. Vui lòng bấm vào <strong>Đăng nhập Demo Mode</strong> để thử nghiệm đầy đủ tính năng CRUD lưu dữ liệu offline trong LocalStorage.
          </div>
        )}

        {error && (
          <p className="text-red-500 text-xs font-semibold bg-red-950/20 border border-red-900/50 p-2.5 rounded text-center">
            {error}
          </p>
        )}

        {/* Live login form */}
        <form onSubmit={handleLiveLogin} className="flex flex-col gap-4">
          <div>
            <label className="block text-[10px] font-bold text-neutral-400 uppercase mb-1.5">Email tài khoản</label>
            <div className="relative">
              <input
                type="email"
                required
                disabled={!dbConfigured}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@showroom.com"
                className="w-full bg-neutral-900 border border-neutral-800 rounded-md py-2.5 pl-9 pr-4 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-accent disabled:opacity-50"
              />
              <Mail size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-500" />
            </div>
          </div>

          <div>
            <label className="block text-[10px] font-bold text-neutral-400 uppercase mb-1.5">Mật khẩu bảo mật</label>
            <div className="relative">
              <input
                type="password"
                required
                disabled={!dbConfigured}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-neutral-900 border border-neutral-800 rounded-md py-2.5 pl-9 pr-4 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-accent disabled:opacity-50"
              />
              <Lock size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-500" />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading || !dbConfigured}
            className="w-full py-3 bg-neutral-800 hover:bg-neutral-700 text-white font-bold text-xs uppercase tracking-wider rounded-md transition-colors disabled:opacity-50 cursor-pointer"
          >
            {loading ? 'Đang xác thực...' : 'Đăng nhập Supabase'}
          </button>
        </form>

        {/* Separator */}
        <div className="relative flex py-2 items-center">
          <div className="flex-grow border-t border-neutral-800"></div>
          <span className="flex-shrink mx-4 text-[10px] text-neutral-600 font-bold uppercase">Hoặc</span>
          <div className="flex-grow border-t border-neutral-800"></div>
        </div>

        {/* Demo login bypass */}
        <button
          onClick={handleDemoLogin}
          className="w-full py-3 bg-gold-gradient text-white font-bold text-xs uppercase tracking-wider rounded-md hover:opacity-95 shadow-md transition-opacity cursor-pointer flex items-center justify-center gap-1.5"
        >
          <ShieldCheck size={16} />
          Đăng nhập Demo Mode
        </button>

        <p className="text-[10px] text-neutral-600 text-center leading-relaxed">
          Tài khoản Demo có toàn quyền Thêm, Sửa, Xóa trực tiếp trên trình duyệt này.
        </p>
      </div>
    </div>
  );
}
