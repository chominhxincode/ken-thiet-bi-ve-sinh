'use client';

import React from 'react';
import Link from 'next/link';
import { useWebsite } from '@/context/WebsiteContext';
import { ChevronRight, Percent, PackageOpen, HelpCircle } from 'lucide-react';

export default function ComboArchivePage() {
  const { combos, isLoading } = useWebsite();

  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-[60vh]">
        <div className="w-10 h-10 border-4 border-accent border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 flex flex-col gap-8">
      {/* Breadcrumbs */}
      <nav className="text-xs text-neutral-400 flex items-center gap-1.5">
        <Link href="/" className="hover:text-accent">Trang chủ</Link>
        <span>/</span>
        <span className="text-neutral-600 font-medium">Combo phòng tắm</span>
      </nav>

      {/* Header */}
      <div className="text-center flex flex-col gap-2 max-w-xl mx-auto">
        <span className="text-accent text-xs font-bold tracking-[0.2em] uppercase">Đồng bộ & Tiết kiệm</span>
        <h1 className="text-2xl md:text-3.5xl font-extrabold text-primary uppercase">Gói Combo Thiết Bị Vệ Sinh</h1>
        <div className="w-12 h-0.5 bg-accent mx-auto mt-1"></div>
        <p className="text-xs text-neutral-500 leading-relaxed mt-2">
          Giải pháp thiết kế phòng tắm trọn gói, kết hợp đồng điệu phong cách từ vòi sen, bồn cầu đến gương LED, giúp kiến tạo không gian đẳng cấp với chi phí ưu đãi nhất.
        </p>
      </div>

      {combos.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-4">
          {combos.map((combo) => {
            const saved = combo.sale_price ? combo.price - combo.sale_price : 0;
            return (
              <div
                key={combo.id}
                className="flex flex-col bg-white rounded-2xl overflow-hidden border border-neutral-100 shadow-sm hover:shadow-lg transition-all duration-300 group"
              >
                <div className="aspect-video relative bg-neutral-50 overflow-hidden">
                  <img
                    src={combo.image_url || 'https://images.unsplash.com/photo-1584622781564-1d987f7333c1?auto=format&fit=crop&q=80&w=800'}
                    alt={combo.name}
                    className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
                  />
                  {saved > 0 && (
                    <span className="absolute top-4 left-4 bg-red-600 text-white font-extrabold text-[10px] px-3 py-1 rounded-full uppercase tracking-wider shadow-sm flex items-center gap-1">
                      <Percent size={10} /> Tiết kiệm lớn
                    </span>
                  )}
                </div>

                <div className="p-6 md:p-8 flex flex-col gap-4 flex-grow">
                  <h2 className="text-base md:text-lg font-bold text-primary group-hover:text-accent transition-colors leading-snug">
                    {combo.name}
                  </h2>
                  <p className="text-xs text-neutral-500 leading-relaxed line-clamp-3">
                    {combo.description}
                  </p>

                  <div className="flex flex-col gap-1.5 py-3 border-y border-neutral-50 mt-2">
                    <div className="flex items-baseline gap-2">
                      {combo.sale_price ? (
                        <>
                          <span className="text-xl font-extrabold text-primary">
                            {combo.sale_price.toLocaleString('vi-VN')} đ
                          </span>
                          <span className="text-xs text-neutral-400 line-through">
                            {combo.price.toLocaleString('vi-VN')} đ
                          </span>
                        </>
                      ) : (
                        <span className="text-md font-extrabold text-primary">
                          {combo.price.toLocaleString('vi-VN')} đ
                        </span>
                      )}
                    </div>
                    {saved > 0 && (
                      <p className="text-[11px] text-emerald-600 font-bold">
                        Giảm trực tiếp: {saved.toLocaleString('vi-VN')} đ vào hóa đơn
                      </p>
                    )}
                  </div>

                  <Link
                    href={`/combo/${combo.slug}`}
                    className="w-full py-3 bg-neutral-900 hover:bg-accent text-white text-xs font-bold uppercase tracking-widest text-center rounded-md transition-colors mt-auto flex items-center justify-center gap-1.5"
                  >
                    Xem chi tiết combo & yêu cầu báo giá <ChevronRight size={14} />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="text-center py-16 bg-showroom border border-neutral-100 rounded-2xl flex flex-col items-center gap-3">
          <PackageOpen size={48} className="text-neutral-300" />
          <p className="text-xs text-neutral-500">Hiện tại chưa có chương trình combo. Vui lòng quay lại sau!</p>
          <Link href="/san-pham" className="px-6 py-2 bg-neutral-950 hover:bg-accent text-white text-xs font-bold uppercase rounded mt-2">
            Xem sản phẩm lẻ
          </Link>
        </div>
      )}
    </div>
  );
}
