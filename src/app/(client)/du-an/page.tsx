'use client';

import React from 'react';
import Link from 'next/link';
import { useWebsite } from '@/context/WebsiteContext';
import { Camera } from 'lucide-react';

export default function ProjectsPage() {
  const { pages, isLoading } = useWebsite();

  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-[60vh]">
        <div className="w-10 h-10 border-4 border-accent border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  const projects = pages?.projects || {
    title: 'Dự Án Thực Tế & Trưng Bày',
    banner_url: '',
    description: 'Chiêm ngưỡng các không gian phòng tắm mẫu sang trọng được Showroom Hoàng Gia tư vấn, cung cấp thiết bị và trực tiếp thi công hoàn thiện cho khách hàng.',
    gallery_images: [
      { url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800', title: 'Không gian tắm Luxury Gold cổ điển', desc: 'Sự kết hợp hoàn hảo của vòi sen mạ vàng PVD và bồn cầu thông minh.' },
      { url: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80&w=800', title: 'Showroom trưng bày tủ chậu PVC', desc: 'Khu vực trưng bày các bộ tủ lavabo kháng nước tuyệt đối 100%.' },
      { url: 'https://images.unsplash.com/photo-1584622781564-1d987f7333c1?auto=format&fit=crop&q=80&w=800', title: 'Không gian tắm hiện đại Matte Black', desc: 'Vòi sen và phụ kiện sơn tĩnh điện đen nhám tối giản sang trọng.' },
      { url: 'https://images.unsplash.com/photo-1620626011761-996317b6979a?auto=format&fit=crop&q=80&w=800', title: 'Phòng tắm Penthouse diện tích lớn', desc: 'Bồn cầu thông minh tự động kết hợp với chậu lavabo đá tự nhiên.' },
      { url: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&q=80&w=800', title: 'Khu trưng bày bồn cầu thông minh', desc: 'Trực tiếp trải nghiệm thử nghiệm tính năng xả xoáy Tornado và tự xịt rửa.' },
      { url: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=800', title: 'Không gian gương LED cảm ứng', desc: 'Gương LED 3 màu sấy phá sương tự động cao cấp.' }
    ]
  };

  const galleryImages = projects.gallery_images || [];

  return (
    <div className="flex flex-col gap-10 pb-20">
      {/* Banner */}
      <section className="relative h-[250px] md:h-[300px] bg-primary overflow-hidden flex items-center justify-center text-center">
        <div className="absolute inset-0 bg-black/40 z-10"></div>
        <img
          src={projects.banner_url || 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=1600'}
          alt={projects.title}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="relative z-20 text-white flex flex-col gap-3 px-4">
          <span className="text-accent text-xs font-bold tracking-[0.3em] uppercase flex items-center justify-center gap-1.5">
            <Camera size={14} /> Trực quan showroom
          </span>
          <h1 className="text-2xl md:text-4.5xl font-extrabold uppercase tracking-wide leading-tight">
            {projects.title}
          </h1>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 w-full flex flex-col gap-8">
        {/* Breadcrumbs */}
        <nav className="text-xs text-neutral-400 flex items-center gap-1.5 -mt-4">
          <Link href="/" className="hover:text-accent">Trang chủ</Link>
          <span>/</span>
          <span className="text-neutral-600 font-medium">Dự án & Showroom</span>
        </nav>

        {/* Description */}
        {projects.description && (
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-xs md:text-sm text-neutral-500 leading-relaxed">
              {projects.description}
            </p>
            <div className="w-12 h-0.5 bg-accent mx-auto mt-4"></div>
          </div>
        )}

        {/* Grid Layout */}
        {galleryImages.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-4">
            {galleryImages.map((item: any, idx: number) => (
              <div
                key={idx}
                className="group flex flex-col bg-white border border-neutral-100 rounded-xl overflow-hidden shadow-2xs hover:shadow-md transition-shadow"
              >
                <div className="relative aspect-video bg-neutral-100 overflow-hidden shrink-0">
                  <div className="absolute inset-0 bg-black/10 group-hover:bg-black/30 transition-colors z-10"></div>
                  <img
                    src={item.url}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
                  />
                </div>
                <div className="p-5 flex flex-col gap-1.5">
                  <span className="text-[10px] font-bold text-accent uppercase tracking-wider">Không gian mẫu #{idx + 1}</span>
                  <h3 className="text-sm font-bold text-primary">{item.title}</h3>
                  <p className="text-xs text-neutral-500 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="p-12 text-center text-xs text-neutral-400 italic">
            Chưa có hình ảnh dự án nào được cập nhật.
          </div>
        )}
      </div>
    </div>
  );
}
