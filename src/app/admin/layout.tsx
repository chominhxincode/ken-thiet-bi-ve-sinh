'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import AdminLoginPage from './login/page';
import { useWebsite } from '@/context/WebsiteContext';
import {
  LayoutDashboard,
  FolderTree,
  Bath,
  PackageCheck,
  Image as ImageIcon,
  BookOpen,
  MailQuestion,
  Files,
  Settings,
  LogOut,
  UserCheck,
  Database,
  Globe
} from 'lucide-react';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const [isMounted, setIsMounted] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [demoActive, setDemoActive] = useState(true);
  const pathname = usePathname();
  const { settings, refreshData } = useWebsite();
  const logoUrl = settings?.logo_url || '/logo.png';

  useEffect(() => {
    setIsMounted(true);
    const logged = sessionStorage.getItem('admin_logged') === 'true';
    const demo = sessionStorage.getItem('admin_demo_mode') === 'true';
    setIsLoggedIn(logged);
    setDemoActive(demo);
  }, []);

  const handleLogout = () => {
    sessionStorage.removeItem('admin_logged');
    sessionStorage.removeItem('admin_demo_mode');
    setIsLoggedIn(false);
    window.location.reload();
  };

  const handleLoginSuccess = () => {
    setIsLoggedIn(true);
    const demo = sessionStorage.getItem('admin_demo_mode') === 'true';
    setDemoActive(demo);
    refreshData();
  };

  if (!isMounted) {
    return (
      <div className="min-h-screen bg-neutral-950 flex justify-center items-center">
        <div className="w-10 h-10 border-4 border-accent border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  // Route Guard Check: If not logged in, render the login page inline
  if (!isLoggedIn) {
    return <AdminLoginPage onLoginSuccess={handleLoginSuccess} />;
  }

  const menuItems = [
    { name: 'Dashboard Tổng quan', href: '/admin', icon: <LayoutDashboard size={16} /> },
    { name: 'Quản lý Danh mục', href: '/admin/categories', icon: <FolderTree size={16} /> },
    { name: 'Quản lý Sản phẩm', href: '/admin/products', icon: <Bath size={16} /> },
    { name: 'Quản lý Combo', href: '/admin/combos', icon: <PackageCheck size={16} /> },
    { name: 'Quản lý Banner / Slider', href: '/admin/sliders', icon: <ImageIcon size={16} /> },
    { name: 'Quản lý Bài viết SEO', href: '/admin/posts', icon: <BookOpen size={16} /> },
    { name: 'Khách hàng & Báo giá', href: '/admin/inquiries', icon: <MailQuestion size={16} /> },
    { name: 'Nội dung Trang tĩnh', href: '/admin/pages', icon: <Files size={16} /> },
    { name: 'Cấu hình Website', href: '/admin/settings', icon: <Settings size={16} /> },
  ];

  return (
    <div className="flex min-h-screen bg-neutral-100 font-sans text-neutral-800">
      {/* Sidebar navigation */}
      <aside className="w-64 bg-neutral-900 text-neutral-300 flex flex-col border-r border-neutral-800 shrink-0 select-none">
        <Link href="/" className="p-6 border-b border-neutral-800 flex items-center justify-center hover:bg-neutral-800/50 transition-colors cursor-pointer group min-h-[97px]">
          <img
            src={logoUrl}
            alt={settings?.website_name || 'Client Logo'}
            className="max-h-12 w-auto object-contain brightness-0 invert"
          />
        </Link>

        {/* Status indicator */}
        <div className="p-4 bg-neutral-950/40 border-b border-neutral-800 flex items-center gap-2">
          <div className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </div>
          <span className="text-[10px] font-semibold text-neutral-400 flex items-center gap-1.5">
            {demoActive ? (
              <>
                <UserCheck size={12} className="text-accent" /> Demo Mode (LocalStorage)
              </>
            ) : (
              <>
                <Database size={12} className="text-emerald-400" /> Supabase Connected
              </>
            )}
          </span>
        </div>

        <nav className="flex-grow p-4 flex flex-col gap-1">
          {menuItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-4 py-3 text-xs font-semibold uppercase tracking-wider rounded-lg transition-colors min-h-[44px] ${
                  isActive ? 'bg-accent text-white' : 'text-neutral-400 hover:bg-neutral-800 hover:text-white'
                }`}
              >
                {item.icon}
                <span>{item.name}</span>
              </Link>
            );
          })}
        </nav>

        {/* Footer info & logout */}
        <div className="p-4 border-t border-neutral-800 flex flex-col gap-3 mt-auto">
          <Link
            href="/"
            target="_blank"
            className="flex items-center gap-2 text-[11px] text-neutral-400 hover:text-white px-2 py-1.5 transition-colors"
          >
            <Globe size={14} />
            <span>Xem website ngoài Client</span>
          </Link>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 text-xs font-semibold text-red-400 hover:text-red-300 hover:bg-red-950/20 px-4 py-3 rounded-lg transition-colors min-h-[44px] text-left w-full cursor-pointer"
          >
            <LogOut size={16} />
            <span>Đăng xuất hệ thống</span>
          </button>
        </div>
      </aside>

      {/* Main dashboard content */}
      <main className="flex-grow flex flex-col overflow-y-auto max-h-screen">
        <header className="h-16 bg-white border-b border-neutral-200 px-8 flex items-center justify-between shrink-0">
          <h2 className="text-sm font-extrabold text-neutral-800 uppercase tracking-wider">
            {menuItems.find((m) => m.href === pathname)?.name || 'Quản trị hệ thống'}
          </h2>
          <div className="flex items-center gap-4 text-xs font-medium text-neutral-500">
            <span>Chào mừng Admin</span>
            <div className="w-8 h-8 rounded-full bg-accent text-white flex items-center justify-center font-bold text-sm uppercase">
              A
            </div>
          </div>
        </header>
        <div className="p-8 flex-grow">
          {children}
        </div>
      </main>
    </div>
  );
}
