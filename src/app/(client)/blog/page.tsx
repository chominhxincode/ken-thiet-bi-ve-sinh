'use client';

import React from 'react';
import Link from 'next/link';
import { useWebsite } from '@/context/WebsiteContext';
import { ChevronRight, Calendar, Bookmark, FileText } from 'lucide-react';

export default function BlogArchivePage() {
  const { posts, isLoading } = useWebsite();

  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-[60vh]">
        <div className="w-10 h-10 border-4 border-accent border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  const featuredPost = posts.find(p => p.is_featured);
  const regularPosts = posts.filter(p => p.id !== featuredPost?.id);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 flex flex-col gap-10">
      {/* Breadcrumbs */}
      <nav className="text-xs text-neutral-400 flex items-center gap-1.5">
        <Link href="/" className="hover:text-accent">Trang chủ</Link>
        <span>/</span>
        <span className="text-neutral-600 font-medium">Cẩm nang tư vấn</span>
      </nav>

      {/* Header */}
      <div className="text-center flex flex-col gap-2 max-w-xl mx-auto">
        <span className="text-accent text-xs font-bold tracking-[0.2em] uppercase">Showroom Blog</span>
        <h1 className="text-2xl md:text-3.5xl font-extrabold text-primary uppercase">Cẩm Nang Thiết Kế Phòng Tắm</h1>
        <div className="w-12 h-0.5 bg-accent mx-auto mt-1"></div>
        <p className="text-xs text-neutral-500 leading-relaxed mt-2">
          Tổng hợp kiến thức chia sẻ thực tế về cách chọn bồn cầu vệ sinh, xu hướng nội thất, cách phối màu gạch phòng tắm, và kinh nghiệm lắp đặt thiết bị.
        </p>
      </div>

      {posts.length > 0 ? (
        <div className="flex flex-col gap-12">
          {/* Featured Post Banner */}
          {featuredPost && (
            <div className="group bg-white border border-neutral-100 rounded-2xl overflow-hidden shadow-xs hover:shadow-md transition-all duration-300 flex flex-col lg:flex-row">
              <div className="lg:w-1/2 aspect-video lg:aspect-auto relative bg-neutral-100 overflow-hidden shrink-0">
                <img
                  src={featuredPost.image_url}
                  alt={featuredPost.title}
                  className="w-full h-full object-cover group-hover:scale-101 transition-transform duration-500"
                />
              </div>
              <div className="p-6 md:p-10 flex flex-col gap-4 lg:w-1/2 justify-center">
                <span className="text-[10px] font-bold text-accent tracking-widest uppercase flex items-center gap-1.5">
                  <Bookmark size={12} /> Bài viết nổi bật
                </span>
                <h2 className="text-lg md:text-2xl font-extrabold text-primary group-hover:text-accent transition-colors leading-tight">
                  <Link href={`/blog/${featuredPost.slug}`}>{featuredPost.title}</Link>
                </h2>
                <p className="text-xs text-neutral-500 leading-relaxed line-clamp-3">
                  {featuredPost.summary}
                </p>
                <div className="flex items-center gap-1 text-[10px] text-neutral-400 font-semibold mt-2">
                  <Calendar size={12} />
                  <span>{new Date(featuredPost.created_at).toLocaleDateString('vi-VN')}</span>
                </div>
                <Link
                  href={`/blog/${featuredPost.slug}`}
                  className="w-fit px-6 py-2.5 bg-neutral-900 hover:bg-accent text-white text-xs font-bold uppercase tracking-wider rounded transition-colors mt-4 flex items-center gap-1"
                >
                  Đọc bài viết <ChevronRight size={14} />
                </Link>
              </div>
            </div>
          )}

          {/* Regular Posts Grid */}
          {regularPosts.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {regularPosts.map((post) => (
                <div
                  key={post.id}
                  className="group flex flex-col bg-white border border-neutral-100 rounded-xl overflow-hidden shadow-2xs hover:shadow-md transition-all duration-300"
                >
                  <Link href={`/blog/${post.slug}`} className="relative aspect-video bg-neutral-50 overflow-hidden">
                    <img src={post.image_url} alt={post.title} className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500" />
                  </Link>

                  <div className="p-6 flex flex-col gap-3 flex-grow">
                    <div className="flex items-center gap-1.5 text-[9px] text-neutral-400 font-bold uppercase tracking-wider">
                      <Calendar size={11} className="text-accent" />
                      <span>{new Date(post.created_at).toLocaleDateString('vi-VN')}</span>
                    </div>
                    <h3 className="text-sm font-bold text-primary group-hover:text-accent transition-colors leading-snug line-clamp-2 min-h-10">
                      <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                    </h3>
                    <p className="text-[11px] text-neutral-500 leading-relaxed line-clamp-3">
                      {post.summary}
                    </p>
                    <Link
                      href={`/blog/${post.slug}`}
                      className="text-[11px] text-primary hover:text-accent font-bold flex items-center gap-0.5 mt-auto"
                    >
                      Đọc tiếp <ChevronRight size={12} />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      ) : (
        <div className="text-center py-16 bg-showroom border border-neutral-100 rounded-2xl flex flex-col items-center gap-3">
          <FileText size={48} className="text-neutral-300" />
          <p className="text-xs text-neutral-500">Chưa có bài viết nào được đăng tải.</p>
        </div>
      )}
    </div>
  );
}
