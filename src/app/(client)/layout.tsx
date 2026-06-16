'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useWebsite } from '@/context/WebsiteContext';
import { Menu, X, Phone, MessageSquare, FileText, ChevronDown, MapPin, Mail, Clock, Search, HelpCircle, CheckCircle2 } from 'lucide-react';

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  const { settings, categories, products, combos, refreshData, isQuoteOpen, setIsQuoteOpen, quoteMessage, setQuoteMessage } = useWebsite();
  const logoUrl = settings?.logo_url || '/logo.png';

  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [quoteTab, setQuoteTab] = useState<'form' | 'direct'>('form');
  const [quoteForm, setQuoteForm] = useState({ name: '', phone: '', email: '', message: '', target_type: 'product' as 'product' | 'combo', target_id: '' });
  const [quoteSuccess, setQuoteSuccess] = useState(false);
  const [quoteError, setQuoteError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  React.useEffect(() => {
    if (isQuoteOpen) {
      setQuoteForm(prev => ({ ...prev, message: quoteMessage }));
    }
  }, [isQuoteOpen, quoteMessage]);

  const navLinks = [
    { name: 'Trang chủ', href: '/' },
    { name: 'Sản phẩm', href: '/san-pham' },
    { name: 'Combo', href: '/combo' },
    { name: 'Phối combo', href: '/combo-builder' },
    { name: 'Dự án', href: '/du-an' },
    { name: 'Blog', href: '/blog' },
    { name: 'Giới thiệu', href: '/gioi-thieu' },
    { name: 'Liên hệ', href: '/lien-he' },
  ];

  const handleQuoteSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!quoteForm.name || !quoteForm.phone) {
      setQuoteError('Vui lòng điền tên và số điện thoại');
      return;
    }
    setIsSubmitting(true);
    setQuoteError('');
    try {
      const { dataService } = await import('@/services/dataService');
      await dataService.saveQuoteRequest({
        name: quoteForm.name,
        phone: quoteForm.phone,
        email: quoteForm.email,
        target_type: quoteForm.target_type,
        target_id: quoteForm.target_id || (combos[0]?.id || products[0]?.id || ''),
        message: quoteForm.message,
        status: 'pending',
        notes: 'Gửi từ nút báo giá nhanh trên website client',
      });
      setQuoteSuccess(true);
      await refreshData();
      setQuoteForm({ name: '', phone: '', email: '', message: '', target_type: 'product', target_id: '' });
      setTimeout(() => {
        setIsQuoteOpen(false);
        setQuoteSuccess(false);
      }, 2500);
    } catch (err) {
      console.error(err);
      setQuoteError('Đã xảy ra lỗi, vui lòng thử lại sau.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* Top Utility Bar */}
      <div className="bg-primary text-neutral-100 text-xs py-2 px-4 border-b border-neutral-800">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1">
              <Phone size={12} className="text-accent" /> Hotline: <a href={`tel:${settings.hotline || ''}`} className="hover:text-accent transition-colors font-medium">{settings.hotline || 'N/A'}</a>
            </span>
            <span className="hidden md:flex items-center gap-1 text-neutral-400">
              <Clock size={12} /> 8:00 - 20:00 hàng ngày
            </span>
          </div>
          <div className="flex items-center gap-4">
            <span className="hidden sm:inline text-neutral-400">{settings.address || ''}</span>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-neutral-100 shadow-sm transition-all">
        {/* Desktop Header Container */}
        <div className="hidden lg:flex max-w-7xl mx-auto px-4 h-20 items-center justify-between gap-2 xl:gap-4">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 select-none group shrink-0">
            <img src={logoUrl} alt={settings.website_name || 'Ken Thiết Bị Vệ Sinh'} className="h-12 w-auto object-contain" />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center flex-nowrap gap-0.5 xl:gap-2 max-w-full overflow-hidden select-none">
            {navLinks.map((link) => {
              const isActive = pathname === link.href || (link.href !== '/' && pathname.startsWith(link.href));
              if (link.name === 'Sản phẩm') {
                return (
                  <div key={link.name} className="relative group py-2 shrink-0">
                    <Link
                      href={link.href}
                      className={`px-1.5 xl:px-2 py-2 text-[12px] xl:text-[13.5px] font-semibold tracking-wide whitespace-nowrap flex items-center gap-0.5 transition-all ${
                        isActive ? 'text-accent' : 'text-neutral-700 hover:text-accent'
                      }`}
                    >
                      {link.name}
                      <ChevronDown size={11} className="group-hover:rotate-180 transition-transform duration-300" />
                    </Link>
                    {/* Categories Dropdown */}
                    <div className="absolute top-full left-1/2 -translate-x-1/2 w-64 bg-white border border-neutral-100 shadow-xl rounded-b-lg p-2 hidden group-hover:block transition-all animate-in fade-in duration-200">
                      <div className="grid grid-cols-1 gap-1">
                        <Link
                          href="/san-pham"
                          className="px-4 py-2.5 text-xs text-neutral-800 font-semibold hover:bg-neutral-50 hover:text-accent rounded-md transition-colors"
                        >
                          Tất cả sản phẩm
                        </Link>
                        <div className="h-px bg-neutral-100 my-1"></div>
                        {categories.map((cat) => (
                          <Link
                            key={cat.id}
                            href={`/san-pham?category=${cat.slug}`}
                            className="px-4 py-2 text-xs text-neutral-600 hover:bg-neutral-50 hover:text-accent rounded-md transition-colors"
                          >
                            {cat.name}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              }
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`px-1.5 xl:px-2 py-2 text-[12px] xl:text-[13.5px] font-semibold tracking-wide whitespace-nowrap transition-all shrink-0 ${
                    isActive ? 'text-accent border-b-2 border-accent' : 'text-neutral-700 hover:text-accent border-b-2 border-transparent'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* Search & Actions */}
          <div className="hidden md:flex items-center gap-3">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (searchQuery.trim()) {
                  window.location.href = `/san-pham?search=${encodeURIComponent(searchQuery)}`;
                }
              }}
              className="relative"
            >
              <input
                type="text"
                placeholder="Tìm sản phẩm..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-48 xl:w-56 pl-9 pr-4 py-1.5 bg-neutral-50 border border-neutral-200 rounded-full text-xs focus:outline-none focus:border-accent focus:bg-white transition-all"
              />
              <Search size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400" />
            </form>

            <button
              onClick={() => setIsQuoteOpen(true)}
              className="px-5 py-2 text-xs font-semibold uppercase tracking-wider bg-gold-gradient text-white shadow-sm hover:shadow hover:opacity-90 rounded-md transition-all cursor-pointer"
            >
              NHẬN BÁO GIÁ
            </button>
          </div>
        </div>

        {/* Mobile Header Container */}
        <div className="flex lg:hidden relative w-full px-4 h-16 items-center justify-between select-none">
          {/* Left: Hamburger Button */}
          <div className="flex items-center">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 -ml-2 text-primary hover:text-accent transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center cursor-pointer"
              aria-label="Toggle navigation menu"
            >
              {isMenuOpen ? <X size={22} className="text-neutral-600" /> : <Menu size={22} className="text-neutral-600" />}
            </button>
          </div>

          {/* Center: Logo */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 max-w-[160px]">
            <Link href="/" className="flex items-center justify-center select-none group">
              <img src={logoUrl} alt={settings.website_name || 'Ken Thiết Bị Vệ Sinh'} className="h-10 w-auto object-contain max-w-[140px] max-h-[44px]" />
            </Link>
          </div>

          {/* Right: Hotline / Quote / Placeholder to balance layout */}
          <div className="flex items-center gap-1">
            <button
              onClick={() => setIsQuoteOpen(true)}
              className="p-2 -mr-2 text-primary hover:text-accent transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center cursor-pointer"
              title="Báo giá nhanh"
            >
              <FileText size={18} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          {/* Overlay */}
          <div className="fixed inset-0 bg-black/40 backdrop-blur-xs" onClick={() => setIsMenuOpen(false)}></div>
          {/* Drawer Body */}
          <div className="relative flex flex-col w-4/5 max-w-sm h-full bg-white shadow-2xl z-10 p-6 overflow-y-auto animate-in slide-in-from-left duration-300">
            <div className="flex justify-between items-center mb-6">
              <Link href="/" className="flex flex-col" onClick={() => setIsMenuOpen(false)}>
                <span className="text-md font-bold text-primary tracking-wider">HOÀNG GIA</span>
                <span className="text-[9px] text-accent tracking-widest font-semibold">BATHROOM</span>
              </Link>
              <button
                onClick={() => setIsMenuOpen(false)}
                className="p-2 text-neutral-500 hover:text-accent rounded-full"
              >
                <X size={20} />
              </button>
            </div>

            {/* Mobile Search */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (searchQuery.trim()) {
                  setIsMenuOpen(false);
                  window.location.href = `/san-pham?search=${encodeURIComponent(searchQuery)}`;
                }
              }}
              className="relative mb-6"
            >
              <input
                type="text"
                placeholder="Tìm sản phẩm..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2 bg-neutral-50 border border-neutral-200 rounded-md text-xs focus:outline-none focus:border-accent"
              />
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
            </form>

            <nav className="flex flex-col gap-1 mb-8">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMenuOpen(false)}
                  className={`py-3 px-2 text-sm font-medium border-b border-neutral-50 hover:text-accent transition-colors flex justify-between items-center ${
                    pathname === link.href ? 'text-accent' : 'text-neutral-700'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </nav>

            <div>
              <p className="text-xs font-semibold text-neutral-400 uppercase tracking-widest mb-3">Danh mục sản phẩm</p>
              <div className="flex flex-col gap-2 pl-2">
                {categories.map((cat) => (
                  <Link
                    key={cat.id}
                    href={`/san-pham?category=${cat.slug}`}
                    onClick={() => setIsMenuOpen(false)}
                    className="text-xs text-neutral-600 hover:text-accent py-1.5"
                  >
                    {cat.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <main className="flex-grow bg-showroom/35">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-primary text-white border-t border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 py-12 md:py-16 grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12">
          {/* Brand Info */}
          <div className="md:col-span-1 flex flex-col gap-4">
            <img src={logoUrl} alt={settings.website_name || 'Ken Thiết Bị Vệ Sinh'} className="h-12 w-auto object-contain self-start" />
            <p className="text-xs text-neutral-400 leading-relaxed">
              {settings.seo_description || 'Ken Thiết Bị Vệ Sinh chuyên cung cấp bồn cầu, lavabo, sen cây, vòi lavabo, tủ lavabo, gương LED, phụ kiện phòng tắm cao cấp tại Đồng Tháp.'}
            </p>
            <div className="flex items-center gap-3 mt-2">
              {settings.social_facebook && (
                <a href={settings.social_facebook} target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-full bg-neutral-800 flex items-center justify-center text-neutral-300 hover:bg-accent hover:text-white transition-colors" title="Facebook">
                  f
                </a>
              )}
              {settings.social_tiktok && (
                <a href={settings.social_tiktok} target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-full bg-neutral-800 flex items-center justify-center text-neutral-300 hover:bg-accent hover:text-white transition-colors" title="TikTok">
                  t
                </a>
              )}
              {settings.social_youtube && (
                <a href={settings.social_youtube} target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-full bg-neutral-800 flex items-center justify-center text-neutral-300 hover:bg-accent hover:text-white transition-colors" title="YouTube">
                  y
                </a>
              )}
            </div>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col gap-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-accent">Đường dẫn nhanh</h4>
            <div className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <Link key={link.name} href={link.href} className="text-xs text-neutral-400 hover:text-accent transition-colors w-fit">
                  {link.name}
                </Link>
              ))}
              <Link href="/chinh-sach-bao-hanh" className="text-xs text-neutral-400 hover:text-accent transition-colors w-fit">
                Chính sách bảo hành
              </Link>
              <Link href="/chinh-sach-doi-tra" className="text-xs text-neutral-400 hover:text-accent transition-colors w-fit">
                Chính sách đổi trả
              </Link>
              <Link href="/chinh-sach-van-chuyen" className="text-xs text-neutral-400 hover:text-accent transition-colors w-fit">
                Chính sách vận chuyển
              </Link>
            </div>
          </div>

          {/* Contact Details */}
          <div className="flex flex-col gap-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-accent">Thông tin liên hệ</h4>
            <div className="flex flex-col gap-3">
              <p className="text-xs text-neutral-300 flex items-start gap-2 leading-relaxed">
                <MapPin size={16} className="text-accent shrink-0 mt-0.5" />
                <span>{settings.address || 'N/A'}</span>
              </p>
              <p className="text-xs text-neutral-300 flex items-center gap-2">
                <Phone size={14} className="text-accent shrink-0" />
                <a href={`tel:${settings.hotline}`} className="hover:text-accent">{settings.hotline || 'N/A'}</a>
              </p>
              <p className="text-xs text-neutral-300 flex items-center gap-2">
                <Mail size={14} className="text-accent shrink-0" />
                <a href={`mailto:${settings.email}`} className="hover:text-accent">{settings.email || 'N/A'}</a>
              </p>
              <p className="text-xs text-neutral-300 flex items-center gap-2">
                <Clock size={14} className="text-accent shrink-0" />
                <span>7:30 - 19:30 (Cả chủ nhật)</span>
              </p>
            </div>
          </div>

          {/* Showroom Map */}
          <div className="flex flex-col gap-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-accent">Bản đồ Showroom</h4>
            <div className="rounded-lg overflow-hidden border border-neutral-800 h-32 md:h-36">
              {settings.google_maps ? (
                <div
                  className="w-full h-full [&_iframe]:w-full [&_iframe]:h-full [&_iframe]:border-0"
                  dangerouslySetInnerHTML={{ __html: settings.google_maps }}
                />
              ) : (
                <div className="w-full h-full bg-neutral-800 flex items-center justify-center text-xs text-neutral-500">
                  Chưa cấu hình bản đồ
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-neutral-800 py-6 px-4 text-center">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-3 text-[11px] text-neutral-500">
            <p>© {new Date().getFullYear()} {settings.website_name || 'Ken Thiết Bị Vệ Sinh'}. Thiết kế chuẩn SEO & Core Web Vitals.</p>
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1"><CheckCircle2 size={12} className="text-accent" /> Chính hãng 100%</span>
              <span className="flex items-center gap-1"><CheckCircle2 size={12} className="text-accent" /> Giao hàng toàn quốc</span>
            </div>
          </div>
        </div>
      </footer>

      {/* Mobile Floating/Sticky Action Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-neutral-100 shadow-[0_-4px_16px_rgba(0,0,0,0.06)] flex items-center md:hidden h-14 select-none">
        <a
          href={`tel:${settings.hotline || ''}`}
          className="flex-1 flex flex-col items-center justify-center gap-1 text-[10px] font-semibold text-neutral-700 hover:text-accent border-r border-neutral-100 min-h-[44px]"
        >
          <Phone size={18} className="text-accent" />
          Gọi ngay
        </a>
        <a
          href={settings.zalo?.startsWith('http') ? settings.zalo : `https://zalo.me/${settings.zalo || ''}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 flex flex-col items-center justify-center gap-1 text-[10px] font-semibold text-neutral-700 hover:text-accent border-r border-neutral-100 min-h-[44px]"
        >
          <MessageSquare size={18} className="text-blue-500" />
          Zalo
        </a>
        <button
          onClick={() => {
            setQuoteTab('form');
            setIsQuoteOpen(true);
          }}
          className="flex-2 flex items-center justify-center gap-1.5 h-full text-xs font-bold text-white bg-gold-gradient hover:opacity-90 transition-opacity min-h-[44px] cursor-pointer"
        >
          <FileText size={16} />
          Nhận báo giá
        </button>
      </div>

      {/* Spacing for mobile contact bar */}
      <div className="h-14 md:hidden"></div>

      {/* Floating Contact Buttons (Desktop & Mobile) */}
      <div className="fixed bottom-20 md:bottom-8 right-6 z-40 flex flex-col gap-3">
        {/* Zalo Button */}
        <a
          href={settings.zalo?.startsWith('http') ? settings.zalo : `https://zalo.me/${settings.zalo || ''}`}
          target="_blank"
          rel="noopener noreferrer"
          className="w-12 h-12 rounded-full bg-blue-600 hover:bg-blue-700 text-white flex items-center justify-center shadow-lg hover:scale-110 active:scale-95 transition-all duration-300 relative group animate-pulse"
          title="Chat Zalo"
        >
          <MessageSquare size={22} className="relative z-10" />
          <span className="absolute right-14 bg-neutral-900 text-white text-[11px] px-2 py-1 rounded shadow-md whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
            Chat Zalo
          </span>
        </a>

        {/* Call Button */}
        <a
          href={`tel:${settings.hotline || ''}`}
          className="w-12 h-12 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white flex items-center justify-center shadow-lg hover:scale-110 active:scale-95 transition-all duration-300 relative group"
          title="Gọi ngay"
        >
          <span className="absolute inset-0 rounded-full bg-emerald-600 animate-ping opacity-75"></span>
          <Phone size={22} className="relative z-10" />
          <span className="absolute right-14 bg-neutral-900 text-white text-[11px] px-2 py-1 rounded shadow-md whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
            Gọi ngay: {settings.hotline}
          </span>
        </a>
      </div>

      {/* Quote Request Modal Popup */}
      {isQuoteOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/60 backdrop-blur-xs" onClick={() => setIsQuoteOpen(false)}></div>
          <div className="relative w-full max-w-md bg-white rounded-xl shadow-2xl p-6 md:p-8 animate-in zoom-in-95 duration-200 z-10 max-h-[90vh] overflow-y-auto font-sans">
            <button
              onClick={() => setIsQuoteOpen(false)}
              className="absolute top-4 right-4 p-1.5 text-neutral-400 hover:text-accent rounded-full transition-colors cursor-pointer"
            >
              <X size={18} />
            </button>
            
            <h3 className="text-lg font-bold text-primary mb-1 uppercase tracking-wide">Liên hệ báo giá</h3>
            <p className="text-xs text-neutral-500 mb-6">
              Vui lòng chọn hình thức kết nối tiện lợi nhất với showroom {settings.website_name || 'Ken Thiết Bị Vệ Sinh'}.
            </p>

            {/* Selector Tabs */}
            <div className="flex border border-neutral-200 p-1 rounded-lg bg-neutral-50 mb-6 text-xs font-semibold">
              <button
                type="button"
                onClick={() => setQuoteTab('form')}
                className={`flex-1 py-2 text-center rounded-md transition-all cursor-pointer ${
                  quoteTab === 'form' ? 'bg-neutral-900 text-white shadow-xs' : 'text-neutral-500 hover:text-neutral-800'
                }`}
              >
                Gửi yêu cầu báo giá
              </button>
              <button
                type="button"
                onClick={() => setQuoteTab('direct')}
                className={`flex-1 py-2 text-center rounded-md transition-all cursor-pointer ${
                  quoteTab === 'direct' ? 'bg-neutral-900 text-white shadow-xs' : 'text-neutral-500 hover:text-neutral-800'
                }`}
              >
                Liên hệ trực tiếp
              </button>
            </div>

            {quoteTab === 'form' ? (
              quoteSuccess ? (
                <div className="bg-emerald-50 text-emerald-800 text-xs p-4 rounded-lg flex flex-col items-center justify-center gap-2 py-8 border border-emerald-100">
                  <CheckCircle2 size={32} className="text-emerald-500" />
                  <span className="font-bold text-sm">Gửi yêu cầu thành công!</span>
                  <span>Chúng tôi sẽ gọi lại ngay lập tức.</span>
                </div>
              ) : (
                <form onSubmit={handleQuoteSubmit} className="flex flex-col gap-4 text-xs">
                  {quoteError && <p className="text-red-500 text-xs font-semibold">{quoteError}</p>}
                  <div>
                    <label className="block text-xs font-bold text-neutral-600 uppercase mb-1.5">Họ và tên *</label>
                    <input
                      type="text"
                      required
                      value={quoteForm.name}
                      onChange={(e) => setQuoteForm({ ...quoteForm, name: e.target.value })}
                      placeholder="Nguyễn Văn A"
                      className="w-full border border-neutral-200 rounded-md p-2.5 text-sm focus:outline-none focus:border-accent"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-neutral-600 uppercase mb-1.5">Số điện thoại *</label>
                    <input
                      type="tel"
                      required
                      value={quoteForm.phone}
                      onChange={(e) => setQuoteForm({ ...quoteForm, phone: e.target.value })}
                      placeholder="09xx xxx xxx"
                      className="w-full border border-neutral-200 rounded-md p-2.5 text-sm focus:outline-none focus:border-accent"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-neutral-600 uppercase mb-1.5">Địa chỉ Email</label>
                    <input
                      type="email"
                      value={quoteForm.email}
                      onChange={(e) => setQuoteForm({ ...quoteForm, email: e.target.value })}
                      placeholder="name@example.com"
                      className="w-full border border-neutral-200 rounded-md p-2.5 text-sm focus:outline-none focus:border-accent"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-neutral-600 uppercase mb-1.5">Sản phẩm quan tâm</label>
                    <select
                      value={quoteForm.target_type}
                      onChange={(e) => setQuoteForm({ ...quoteForm, target_type: e.target.value as 'product' | 'combo', target_id: '' })}
                      className="w-full border border-neutral-200 rounded-md p-2.5 text-sm bg-white focus:outline-none focus:border-accent"
                    >
                      <option value="product">Sản phẩm cụ thể</option>
                      <option value="combo">Combo trọn bộ</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-neutral-600 uppercase mb-1.5">Lựa chọn chi tiết</label>
                    {quoteForm.target_type === 'product' ? (
                      <select
                        value={quoteForm.target_id}
                        onChange={(e) => setQuoteForm({ ...quoteForm, target_id: e.target.value })}
                        className="w-full border border-neutral-200 rounded-md p-2.5 text-sm bg-white focus:outline-none focus:border-accent"
                      >
                        <option value="">-- Chọn sản phẩm --</option>
                        {products.map(p => (
                          <option key={p.id} value={p.id}>{p.name} {p.brand ? `- ${p.brand}` : ''}</option>
                        ))}
                      </select>
                    ) : (
                      <select
                        value={quoteForm.target_id}
                        onChange={(e) => setQuoteForm({ ...quoteForm, target_id: e.target.value })}
                        className="w-full border border-neutral-200 rounded-md p-2.5 text-sm bg-white focus:outline-none focus:border-accent"
                      >
                        <option value="">-- Chọn combo --</option>
                        {combos.map(c => (
                          <option key={c.id} value={c.id}>{c.name}</option>
                        ))}
                      </select>
                    )}
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-neutral-600 uppercase mb-1.5">Lời nhắn / Yêu cầu cụ thể</label>
                    <textarea
                      rows={3}
                      value={quoteForm.message}
                      onChange={(e) => setQuoteForm({ ...quoteForm, message: e.target.value })}
                      placeholder="Ví dụ: Cần báo giá bồn cầu thông minh và tủ lavabo..."
                      className="w-full border border-neutral-200 rounded-md p-2.5 text-sm focus:outline-none focus:border-accent resize-none"
                    ></textarea>
                  </div>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3 bg-gold-gradient text-white font-bold uppercase text-xs tracking-wider rounded-md shadow-sm hover:opacity-95 transition-opacity disabled:opacity-50 mt-2 cursor-pointer"
                  >
                    {isSubmitting ? 'Đang gửi...' : 'Gửi yêu cầu ngay'}
                  </button>
                </form>
              )
            ) : (
              <div className="flex flex-col gap-4 py-4">
                <p className="text-xs text-neutral-600 mb-2 leading-relaxed">
                  Quý khách vui lòng bấm chọn gọi điện hoặc nhắn tin trực tiếp để nhân viên tư vấn nhanh nhất:
                </p>
                <a
                  href={`tel:${settings.hotline}`}
                  className="flex items-center justify-center gap-3 w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-lg transition-colors text-sm shadow-sm"
                >
                  <Phone size={18} />
                  Gọi Hotline: {settings.hotline}
                </a>
                <a
                  href={settings.zalo?.startsWith('http') ? settings.zalo : `https://zalo.me/${settings.zalo || ''}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-3 w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg transition-colors text-sm shadow-sm"
                >
                  <MessageSquare size={18} />
                  Chat trực tiếp Zalo
                </a>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
