'use client';

import React, { useState, useEffect, use } from 'react';
import Link from 'next/link';
import { useWebsite } from '@/context/WebsiteContext';
import { Calendar, ArrowLeft, ChevronRight, User, Tag, Sparkles } from 'lucide-react';
import { marked } from 'marked';

export default function BlogDetailPage({ params: paramsPromise }: { params: Promise<{ slug: string }> }) {
  const params = use(paramsPromise);
  const { posts, isLoading } = useWebsite();
  const [post, setPost] = useState<any>(null);

  useEffect(() => {
    if (posts.length > 0) {
      const found = posts.find((p) => p.slug === params.slug);
      if (found) {
        setPost(found);
      }
    }
  }, [posts, params.slug]);

  if (!post) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center flex flex-col items-center gap-4">
        <h2 className="text-xl font-bold text-neutral-800">Đang tải nội dung bài viết...</h2>
        <Link href="/blog" className="text-accent flex items-center gap-1 hover:underline">
          <ArrowLeft size={16} /> Quay lại cẩm nang
        </Link>
      </div>
    );
  }

  // Get related posts (excluding current post)
  const relatedPosts = posts.filter((p) => p.id !== post.id).slice(0, 4);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 flex flex-col gap-8">
      {/* Schema.org Article JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Article',
            'headline': post.title,
            'image': [post.image_url],
            'datePublished': post.created_at,
            'description': post.summary,
            'author': {
              '@type': 'Organization',
              'name': 'Hoàng Gia Bathroom',
            },
          }),
        }}
      />

      {/* Breadcrumbs */}
      <nav className="text-xs text-neutral-400 flex items-center gap-1.5">
        <Link href="/" className="hover:text-accent">Trang chủ</Link>
        <span>/</span>
        <Link href="/blog" className="hover:text-accent">Cẩm nang</Link>
        <span>/</span>
        <span className="text-neutral-600 font-medium truncate max-w-xs">{post.title}</span>
      </nav>

      {/* Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        {/* Left: Article content */}
        <article className="lg:col-span-2 bg-white border border-neutral-100 rounded-2xl p-6 md:p-10 shadow-2xs flex flex-col gap-6">
          <div className="flex flex-col gap-3">
            <span className="text-accent text-[10px] font-bold tracking-widest uppercase flex items-center gap-1">
              <Sparkles size={12} /> Cẩm nang Showroom
            </span>
            <h1 className="text-xl md:text-3xl font-extrabold text-primary leading-tight font-sans">
              {post.title}
            </h1>
            <div className="flex items-center gap-4 text-xs text-neutral-400 font-medium border-b border-neutral-50 pb-4 mt-2">
              <span className="flex items-center gap-1">
                <Calendar size={13} /> {new Date(post.created_at).toLocaleDateString('vi-VN')}
              </span>
              <span className="flex items-center gap-1">
                <User size={13} /> Hoàng Gia Editor
              </span>
            </div>
          </div>

          {post.image_url && (
            <div className="relative aspect-video rounded-xl overflow-hidden bg-neutral-100 border border-neutral-100 shadow-2xs">
              <img src={post.image_url} alt={post.title} className="w-full h-full object-cover" />
            </div>
          )}

          {/* Markdown Content */}
          <div
            className="prose prose-sm max-w-none text-xs text-neutral-600 leading-relaxed
              [&_h2]:text-sm [&_h2]:font-bold [&_h2]:text-primary [&_h2]:mt-6 [&_h2]:mb-2
              [&_h3]:text-xs [&_h3]:font-bold [&_h3]:text-neutral-800 [&_h3]:mt-4 [&_h3]:mb-1
              [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:my-2 [&_li]:my-1
              [&_p]:my-3 [&_p]:leading-relaxed"
            dangerouslySetInnerHTML={{
              __html: marked.parse(post.content) as string
            }}
          />
        </article>

        {/* Right Sidebar: Related articles */}
        <aside className="bg-white border border-neutral-100 rounded-2xl p-6 shadow-2xs flex flex-col gap-6 sticky top-24">
          <h3 className="text-xs font-extrabold text-primary uppercase border-b border-neutral-100 pb-2.5">
            Bài viết liên quan
          </h3>

          {relatedPosts.length > 0 ? (
            <div className="flex flex-col gap-4">
              {relatedPosts.map((p) => (
                <div key={p.id} className="flex gap-3 items-center group">
                  <Link href={`/blog/${p.slug}`} className="w-16 h-12 rounded overflow-hidden bg-neutral-100 shrink-0">
                    <img src={p.image_url} alt={p.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                  </Link>
                  <div className="flex flex-col gap-0.5">
                    <Link href={`/blog/${p.slug}`} className="text-xs font-bold text-primary hover:text-accent line-clamp-2 leading-tight transition-colors">
                      {p.title}
                    </Link>
                    <span className="text-[9px] text-neutral-400">{new Date(p.created_at).toLocaleDateString('vi-VN')}</span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-xs text-neutral-400 text-center py-4">Chưa có bài viết liên quan</p>
          )}

          <Link
            href="/blog"
            className="w-full py-2.5 bg-neutral-50 hover:bg-neutral-100 text-neutral-700 text-xs font-bold text-center rounded border border-neutral-200 transition-colors flex items-center justify-center gap-1 cursor-pointer"
          >
            <ArrowLeft size={12} /> Quay lại danh sách bài viết
          </Link>
        </aside>
      </div>
    </div>
  );
}
