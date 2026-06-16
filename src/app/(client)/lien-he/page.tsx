'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useWebsite } from '@/context/WebsiteContext';
import { Phone, Mail, MapPin, Clock, MessageSquare, CheckCircle2, AlertTriangle } from 'lucide-react';

export default function ContactPage() {
  const { settings, pages, refreshData, isLoading } = useWebsite();

  // Inquiry form states
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-[60vh]">
        <div className="w-10 h-10 border-4 border-accent border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  const contactPageContent = pages?.contact || {
    title: 'Liên Hệ Hỗ Trợ & Tư Vấn Showroom',
    banner_url: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&q=80&w=1600',
    hours: 'Thứ 2 - Chủ Nhật: 8:00 - 20:00'
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone) {
      setError('Vui lòng điền họ tên và số điện thoại liên hệ');
      return;
    }
    setIsSubmitting(true);
    setError('');
    try {
      const { dataService } = await import('@/services/dataService');
      await dataService.saveInquiry({
        name,
        phone,
        email,
        message,
        status: 'pending',
        notes: 'Gửi từ biểu mẫu trang Liên Hệ',
      });
      setSuccess(true);
      await refreshData();
      setName('');
      setPhone('');
      setEmail('');
      setMessage('');
      setTimeout(() => setSuccess(false), 5000);
    } catch (err) {
      console.error(err);
      setError('Đã xảy ra lỗi, vui lòng thử lại sau.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col gap-12 pb-20">
      {/* Banner */}
      <section className="relative h-[250px] md:h-[320px] bg-primary overflow-hidden flex items-center justify-center text-center">
        <div className="absolute inset-0 bg-black/40 z-10"></div>
        <img
          src={contactPageContent.banner_url || 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&q=80&w=1600'}
          alt={contactPageContent.title}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="relative z-20 text-white flex flex-col gap-3">
          <span className="text-accent text-xs font-bold tracking-[0.3em] uppercase">Hoàng Gia Showroom</span>
          <h1 className="text-xl md:text-3.5xl font-extrabold uppercase tracking-wide leading-tight">
            {contactPageContent.title}
          </h1>
        </div>
      </section>

      {/* Main Grid */}
      <section className="max-w-7xl mx-auto px-4 w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-start mt-4">
        {/* Left column: Contact Info */}
        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <h2 className="text-lg font-bold text-primary uppercase">Thông tin liên hệ Showroom</h2>
            <p className="text-xs text-neutral-500">
              Hãy liên hệ hoặc trực tiếp ghé thăm Showroom Hoàng Gia để nhận bảng dự toán thiết bị vệ sinh trọn gói ưu đãi nhất.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-2">
            {/* Phone */}
            <div className="border border-neutral-100 p-5 rounded-xl bg-white shadow-2xs flex items-start gap-4">
              <div className="p-3 bg-accent/10 rounded-full text-accent shrink-0">
                <Phone size={18} />
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-[10px] font-bold text-neutral-400 uppercase">Hotline & Zalo</span>
                <a href={`tel:${settings.hotline}`} className="text-sm font-extrabold text-primary hover:text-accent">
                  {settings.hotline || 'N/A'}
                </a>
                <span className="text-[10px] text-neutral-500">Zalo: {settings.zalo || 'N/A'}</span>
              </div>
            </div>

            {/* Email */}
            <div className="border border-neutral-100 p-5 rounded-xl bg-white shadow-2xs flex items-start gap-4">
              <div className="p-3 bg-accent/10 rounded-full text-accent shrink-0">
                <Mail size={18} />
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-[10px] font-bold text-neutral-400 uppercase">Địa chỉ Email</span>
                <a href={`mailto:${settings.email}`} className="text-xs font-bold text-primary hover:text-accent truncate max-w-[150px]">
                  {settings.email || 'N/A'}
                </a>
              </div>
            </div>

            {/* Address */}
            <div className="border border-neutral-100 p-5 rounded-xl bg-white shadow-2xs flex items-start gap-4 sm:col-span-2">
              <div className="p-3 bg-accent/10 rounded-full text-accent shrink-0">
                <MapPin size={18} />
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-[10px] font-bold text-neutral-400 uppercase">Địa chỉ showroom</span>
                <span className="text-xs font-semibold text-neutral-800 leading-relaxed">
                  {settings.address || 'N/A'}
                </span>
              </div>
            </div>

            {/* Hours */}
            <div className="border border-neutral-100 p-5 rounded-xl bg-white shadow-2xs flex items-start gap-4 sm:col-span-2">
              <div className="p-3 bg-accent/10 rounded-full text-accent shrink-0">
                <Clock size={18} />
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-[10px] font-bold text-neutral-400 uppercase">Giờ mở cửa</span>
                <span className="text-xs font-semibold text-neutral-800">
                  {contactPageContent.hours || '8:00 - 20:00 hàng ngày (Cả Chủ Nhật)'}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Right column: Message Form */}
        <div className="bg-white border border-neutral-100 rounded-2xl p-6 md:p-8 shadow-2xs flex flex-col gap-6">
          <div className="border-b border-neutral-50 pb-3">
            <h3 className="text-sm font-bold text-primary uppercase">Gửi thư liên hệ trực tuyến</h3>
            <p className="text-[11px] text-neutral-500 mt-1">
              Bạn có yêu cầu tư vấn sản phẩm, báo giá dự án biệt thự/khách sạn? Hãy gửi thông tin cho chúng tôi.
            </p>
          </div>

          {success ? (
            <div className="bg-emerald-50 text-emerald-800 text-xs p-6 rounded-lg flex flex-col items-center justify-center gap-3 py-12 border border-emerald-100">
              <CheckCircle2 size={36} className="text-emerald-500 animate-bounce" />
              <span className="font-bold text-sm">Gửi liên hệ thành công!</span>
              <span>Chúng tôi đã nhận được thông tin và sẽ phản hồi sớm nhất.</span>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              {error && <p className="text-red-500 text-xs font-semibold">{error}</p>}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-neutral-600 uppercase mb-1">Họ và tên *</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Nguyễn Văn A"
                    className="w-full border border-neutral-200 rounded p-2.5 text-xs focus:outline-none focus:border-accent"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-neutral-600 uppercase mb-1">Số điện thoại *</label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="09xxxxxxxx"
                    className="w-full border border-neutral-200 rounded p-2.5 text-xs focus:outline-none focus:border-accent"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-neutral-600 uppercase mb-1">Địa chỉ Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full border border-neutral-200 rounded p-2.5 text-xs focus:outline-none focus:border-accent"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-neutral-600 uppercase mb-1">Nội dung yêu cầu</label>
                <textarea
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Ví dụ: Cần tư vấn trọn bộ thiết bị vệ sinh cho nhà phố 3 tầng..."
                  className="w-full border border-neutral-200 rounded p-2.5 text-xs focus:outline-none focus:border-accent resize-none"
                ></textarea>
              </div>
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3.5 bg-gold-gradient text-white font-bold uppercase text-xs tracking-wider rounded transition-opacity disabled:opacity-50 mt-2 cursor-pointer"
              >
                {isSubmitting ? 'Đang gửi thông tin...' : 'Gửi liên hệ tư vấn'}
              </button>
            </form>
          )}
        </div>
      </section>

      {/* Google Maps Map Box */}
      {settings.google_maps && (
        <section className="max-w-7xl mx-auto px-4 w-full flex flex-col gap-4 mt-8">
          <h2 className="text-sm font-bold text-primary uppercase border-b border-neutral-100 pb-2 flex items-center gap-1.5">
            Vị trí Showroom trên bản đồ
          </h2>
          <div className="rounded-2xl overflow-hidden border border-neutral-100 shadow-xs h-[400px]">
            <div
              className="w-full h-full [&_iframe]:w-full [&_iframe]:h-full [&_iframe]:border-0"
              dangerouslySetInnerHTML={{ __html: settings.google_maps }}
            />
          </div>
        </section>
      )}
    </div>
  );
}
