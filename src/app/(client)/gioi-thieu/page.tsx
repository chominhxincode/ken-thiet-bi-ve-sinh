'use client';

import React from 'react';
import Link from 'next/link';
import { useWebsite } from '@/context/WebsiteContext';
import { Compass, Eye, Heart, Milestone, Users, Sparkles } from 'lucide-react';

export default function AboutPage() {
  const { pages, isLoading } = useWebsite();

  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-[60vh]">
        <div className="w-10 h-10 border-4 border-accent border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  const about = pages?.about || {
    title: 'Giới thiệu về chúng tôi',
    banner_url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1600',
    introduction: 'Được thành lập từ năm 2018, Showroom Hoàng Gia tự hào là nhà phân phối hàng đầu các giải pháp phòng tắm và vật liệu hoàn thiện cao cấp tại Việt Nam.',
    mission: 'Cung cấp những thiết bị vệ sinh chính hãng chất lượng cao nhất, nâng tầm chất lượng cuộc sống người Việt.',
    vision: 'Trở thành hệ thống showroom thiết bị vệ sinh cao cấp hàng đầu Việt Nam.',
    values: 'Chính trực - Tận tâm - Sáng tạo - Trách nhiệm.',
    showroom_images: []
  };

  return (
    <div className="flex flex-col gap-16 pb-20">
      {/* Banner */}
      <section className="relative h-[280px] md:h-[350px] bg-primary overflow-hidden flex items-center justify-center text-center">
        <div className="absolute inset-0 bg-black/40 z-10"></div>
        <img
          src={about.banner_url || 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1600'}
          alt={about.title}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="relative z-20 text-white flex flex-col gap-3">
          <span className="text-accent text-xs font-bold tracking-[0.3em] uppercase flex items-center justify-center gap-1.5">
            <Sparkles size={14} /> Hoàng Gia Bathroom
          </span>
          <h1 className="text-2xl md:text-4.5xl font-extrabold uppercase tracking-wide leading-tight">
            {about.title}
          </h1>
        </div>
      </section>

      {/* Introduction */}
      <section className="max-w-4xl mx-auto px-4 text-center flex flex-col gap-6">
        <h2 className="text-lg md:text-xl font-bold uppercase text-primary tracking-wide">
          Câu chuyện thương hiệu
        </h2>
        <p className="text-xs md:text-sm text-neutral-600 leading-relaxed">
          {about.introduction}
        </p>
      </section>

      {/* Mission & Vision */}
      <section className="bg-showroom py-16 px-4 border-y border-neutral-100 w-full">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Mission */}
          <div className="bg-white p-8 rounded-2xl border border-neutral-100 flex flex-col gap-4 text-center items-center">
            <div className="p-4 bg-accent/10 rounded-full text-accent">
              <Compass size={24} />
            </div>
            <h3 className="text-sm font-extrabold text-primary uppercase tracking-wider">Sứ mệnh</h3>
            <p className="text-xs text-neutral-500 leading-relaxed">{about.mission}</p>
          </div>

          {/* Vision */}
          <div className="bg-white p-8 rounded-2xl border border-neutral-100 flex flex-col gap-4 text-center items-center">
            <div className="p-4 bg-accent/10 rounded-full text-accent">
              <Eye size={24} />
            </div>
            <h3 className="text-sm font-extrabold text-primary uppercase tracking-wider">Tầm nhìn</h3>
            <p className="text-xs text-neutral-500 leading-relaxed">{about.vision}</p>
          </div>

          {/* Values */}
          <div className="bg-white p-8 rounded-2xl border border-neutral-100 flex flex-col gap-4 text-center items-center">
            <div className="p-4 bg-accent/10 rounded-full text-accent">
              <Heart size={24} />
            </div>
            <h3 className="text-sm font-extrabold text-primary uppercase tracking-wider">Giá trị cốt lõi</h3>
            <p className="text-xs text-neutral-500 leading-relaxed">{about.values}</p>
          </div>
        </div>
      </section>

      {/* Showroom Images */}
      {about.showroom_images && about.showroom_images.length > 0 && (
        <section className="max-w-6xl mx-auto px-4 w-full flex flex-col gap-8">
          <div className="text-center flex flex-col gap-2">
            <span className="text-accent text-xs font-bold tracking-[0.2em] uppercase">Không gian thực tế</span>
            <h2 className="text-xl md:text-2xl font-bold uppercase text-primary tracking-wide">
              Hình ảnh Showroom Hoàng Gia
            </h2>
            <div className="w-12 h-0.5 bg-accent mx-auto mt-1"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-4">
            {about.showroom_images.map((img: string, idx: number) => (
              <div key={idx} className="relative aspect-video rounded-xl overflow-hidden shadow-2xs border border-neutral-100">
                <img
                  src={img}
                  alt={`Showroom image ${idx + 1}`}
                  className="w-full h-full object-cover hover:scale-103 transition-transform duration-500"
                />
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
