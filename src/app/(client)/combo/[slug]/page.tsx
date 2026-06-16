'use client';

import React, { useState, useEffect, use } from 'react';
import Link from 'next/link';
import { useWebsite } from '@/context/WebsiteContext';
import { ArrowLeft, Check, CheckCircle2, ChevronRight, FileText, MessageSquare, Phone, ShieldCheck } from 'lucide-react';

export default function ComboDetailPage({ params: paramsPromise }: { params: Promise<{ slug: string }> }) {
  const params = use(paramsPromise);
  const { combos, products, refreshData } = useWebsite();
  const [combo, setCombo] = useState<any>(null);

  // Quote Request state
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (combos.length > 0) {
      const found = combos.find((c) => c.slug === params.slug);
      if (found) {
        setCombo(found);
      }
    }
  }, [combos, params.slug]);

  if (!combo) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center flex flex-col items-center gap-4">
        <h2 className="text-xl font-bold text-neutral-800">Đang tải chi tiết combo...</h2>
        <Link href="/combo" className="text-accent flex items-center gap-1 hover:underline">
          <ArrowLeft size={16} /> Quay lại danh sách combo
        </Link>
      </div>
    );
  }

  // Get all products that belong to this combo
  const comboProducts = products.filter((p) => combo.product_ids?.includes(p.id));

  const savedAmount = combo.sale_price ? combo.price - combo.sale_price : 0;

  const handleSubmitQuote = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone) {
      setError('Vui lòng điền họ tên và số điện thoại');
      return;
    }
    setIsSubmitting(true);
    setError('');
    try {
      const { dataService } = await import('@/services/dataService');
      await dataService.saveQuoteRequest({
        name,
        phone,
        email,
        target_type: 'combo',
        target_id: combo.id,
        message: message || `Khách hàng yêu cầu tư vấn gói Combo: "${combo.name}"`,
        status: 'pending',
        notes: `Từ trang chi tiết combo: ${combo.name}`,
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
      setError('Có lỗi xảy ra, vui lòng thử lại sau.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 flex flex-col gap-8">
      {/* Breadcrumbs */}
      <nav className="text-xs text-neutral-400 flex items-center gap-1.5">
        <Link href="/" className="hover:text-accent">Trang chủ</Link>
        <span>/</span>
        <Link href="/combo" className="hover:text-accent">Combo phòng tắm</Link>
        <span>/</span>
        <span className="text-neutral-600 font-medium truncate max-w-xs">{combo.name}</span>
      </nav>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        {/* Left: Combo Inclusions & Description */}
        <div className="lg:col-span-2 flex flex-col gap-8">
          {/* Header Card */}
          <div className="bg-white border border-neutral-100 rounded-2xl overflow-hidden shadow-2xs">
            <div className="aspect-video relative bg-neutral-100">
              <img
                src={combo.image_url || 'https://images.unsplash.com/photo-1584622781564-1d987f7333c1?auto=format&fit=crop&q=80&w=800'}
                alt={combo.name}
                className="w-full h-full object-cover"
              />
              {savedAmount > 0 && (
                <div className="absolute bottom-6 left-6 bg-accent text-white font-extrabold text-xs px-4 py-1.5 rounded shadow-lg uppercase tracking-wider">
                  Tiết kiệm {savedAmount.toLocaleString('vi-VN')} đ khi chọn combo
                </div>
              )}
            </div>
            <div className="p-6 md:p-8 flex flex-col gap-4">
              <h1 className="text-xl md:text-2xl font-extrabold text-primary leading-snug">{combo.name}</h1>
              <p className="text-xs text-neutral-600 leading-relaxed">{combo.description}</p>
            </div>
          </div>

          {/* Inclusions */}
          <div className="flex flex-col gap-6">
            <h2 className="text-base font-bold text-primary uppercase border-b border-neutral-100 pb-3 flex items-center gap-2">
              Các sản phẩm nằm trong combo ({comboProducts.length})
            </h2>

            {comboProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {comboProducts.map((p) => (
                  <div
                    key={p.id}
                    className="flex bg-white border border-neutral-100 rounded-xl overflow-hidden shadow-2xs hover:shadow-md transition-shadow group"
                  >
                    <Link href={`/san-pham/${p.slug}`} className="w-1/3 aspect-square bg-neutral-50 relative shrink-0 overflow-hidden">
                      {p.images && p.images.length > 0 ? (
                        <img src={p.images[0]} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-[10px] text-neutral-400">Không có ảnh</div>
                      )}
                    </Link>
                    <div className="p-4 flex flex-col gap-1 flex-grow justify-center">
                      <span className="text-[9px] font-extrabold text-neutral-400 uppercase tracking-widest">{p.brand}</span>
                      <Link href={`/san-pham/${p.slug}`} className="text-xs font-bold text-primary hover:text-accent line-clamp-2 leading-tight transition-colors">
                        {p.name}
                      </Link>
                      <p className="text-[10px] text-neutral-500 line-clamp-1 mt-1">{p.material} | {p.color}</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-neutral-400 py-6 text-center bg-showroom rounded-xl border border-neutral-100">
                Chưa có sản phẩm lẻ nào được thêm vào combo này.
              </p>
            )}
          </div>
        </div>

        {/* Right: Booking & Pricing sidebar */}
        <div className="flex flex-col gap-6 sticky top-24">
          {/* Pricing Box */}
          <div className="bg-white border border-neutral-100 rounded-2xl p-6 shadow-2xs flex flex-col gap-4">
            <h3 className="text-xs font-extrabold text-neutral-400 uppercase tracking-widest">Chi tiết giá gói</h3>
            <div className="flex flex-col gap-1 pb-3 border-b border-neutral-100">
              <div className="flex items-baseline gap-2.5">
                {combo.sale_price ? (
                  <>
                    <span className="text-2xl font-extrabold text-primary">
                      {combo.sale_price.toLocaleString('vi-VN')} đ
                    </span>
                    <span className="text-sm text-neutral-400 line-through">
                      {combo.price.toLocaleString('vi-VN')} đ
                    </span>
                  </>
                ) : (
                  <span className="text-xl font-extrabold text-primary">
                    {combo.price.toLocaleString('vi-VN')} đ
                  </span>
                )}
              </div>
              {savedAmount > 0 && (
                <p className="text-[11px] text-emerald-600 font-bold">
                  Đã tiết kiệm: {savedAmount.toLocaleString('vi-VN')} đ
                </p>
              )}
            </div>

            <div className="flex flex-col gap-2.5 text-[11px] text-neutral-600">
              <div className="flex items-center gap-2">
                <Check size={14} className="text-accent" />
                <span>Trọn bộ thiết bị đồng điệu</span>
              </div>
              <div className="flex items-center gap-2">
                <Check size={14} className="text-accent" />
                <span>Hỗ trợ kỹ thuật khảo sát miễn phí</span>
              </div>
              <div className="flex items-center gap-2">
                <Check size={14} className="text-accent" />
                <span>Bảo hành tận công trình</span>
              </div>
            </div>
          </div>

          {/* Quote Form */}
          <div className="bg-white border border-neutral-100 rounded-2xl p-6 shadow-2xs flex flex-col gap-4">
            <h3 className="text-xs font-extrabold text-primary uppercase border-b border-neutral-100 pb-2.5">
              Đăng ký báo giá Combo
            </h3>

            {success ? (
              <div className="bg-emerald-50 text-emerald-800 text-xs p-4 rounded-lg flex flex-col items-center gap-2 border border-emerald-100 py-6 text-center">
                <CheckCircle2 size={28} className="text-emerald-500" />
                <span className="font-bold">Đã gửi yêu cầu thành công!</span>
                <span>Chúng tôi sẽ gọi lại ngay lập tức để lập bảng báo giá.</span>
              </div>
            ) : (
              <form onSubmit={handleSubmitQuote} className="flex flex-col gap-3">
                {error && <p className="text-red-500 text-[10px] font-bold">{error}</p>}
                <div>
                  <label className="block text-[10px] font-bold text-neutral-500 uppercase mb-1">Họ tên *</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Nguyễn Văn A"
                    className="w-full border border-neutral-200 rounded p-2 text-xs focus:outline-none focus:border-accent"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-neutral-500 uppercase mb-1">Số điện thoại *</label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="09xx xxx xxx"
                    className="w-full border border-neutral-200 rounded p-2 text-xs focus:outline-none focus:border-accent"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-neutral-500 uppercase mb-1">Địa chỉ Email</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@example.com"
                    className="w-full border border-neutral-200 rounded p-2 text-xs focus:outline-none focus:border-accent"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-neutral-500 uppercase mb-1">Yêu cầu thêm</label>
                  <textarea
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Ví dụ: Cần thay đổi mẫu lavabo, tư vấn chiết khấu..."
                    className="w-full border border-neutral-200 rounded p-2 text-xs focus:outline-none focus:border-accent resize-none"
                  ></textarea>
                </div>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3 bg-gold-gradient text-white font-bold uppercase text-[10px] tracking-wider rounded transition-opacity disabled:opacity-50 mt-1 cursor-pointer"
                >
                  {isSubmitting ? 'Đang gửi...' : 'Gửi yêu cầu báo giá'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
