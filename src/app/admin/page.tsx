'use client';

import React from 'react';
import { useWebsite } from '@/context/WebsiteContext';
import { Bath, FolderTree, BookOpen, Mail, FileText, CheckCircle2, TrendingUp, AlertCircle } from 'lucide-react';
import Link from 'next/link';

export default function AdminDashboardPage() {
  const { products, categories, posts, inquiries, quoteRequests, isLoading } = useWebsite();

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="w-8 h-8 border-4 border-accent border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  // Calculate stats
  const totalProducts = products.length;
  const totalCategories = categories.length;
  const totalPosts = posts.length;
  const totalInquiries = inquiries.length;
  const totalQuotes = quoteRequests.length;

  const inStockCount = products.filter(p => p.is_in_stock).length;
  const featuredCount = products.filter(p => p.is_featured).length;

  const stats = [
    { name: 'Tổng sản phẩm', value: totalProducts, sub: `${inStockCount} sản phẩm còn hàng`, icon: <Bath size={20} className="text-blue-500" /> },
    { name: 'Tổng danh mục', value: totalCategories, sub: 'Danh mục thiết bị vệ sinh', icon: <FolderTree size={20} className="text-emerald-500" /> },
    { name: 'Tổng bài viết SEO', value: totalPosts, sub: 'Bài viết chia sẻ cẩm nang', icon: <BookOpen size={20} className="text-purple-500" /> },
    { name: 'Liên hệ tư vấn', value: totalInquiries, sub: `${inquiries.filter(i => i.status === 'pending').length} yêu cầu chưa xử lý`, icon: <Mail size={20} className="text-amber-500" /> },
    { name: 'Yêu cầu báo giá', value: totalQuotes, sub: `${quoteRequests.filter(q => q.status === 'pending').length} báo giá chưa xử lý`, icon: <FileText size={20} className="text-indigo-500" /> },
  ];

  // Recent 5 Inquiries
  const recentInquiries = inquiries.slice(0, 5);
  // Recent 5 Quotes
  const recentQuotes = quoteRequests.slice(0, 5);

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'pending':
        return <span className="bg-amber-100 text-amber-800 text-[10px] font-bold px-2 py-0.5 rounded uppercase">Chờ xử lý</span>;
      case 'consulting':
        return <span className="bg-blue-100 text-blue-800 text-[10px] font-bold px-2 py-0.5 rounded uppercase font-semibold">Đang tư vấn</span>;
      case 'quoted':
        return <span className="bg-purple-100 text-purple-800 text-[10px] font-bold px-2 py-0.5 rounded uppercase font-semibold">Đã báo giá</span>;
      case 'completed':
        return <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2 py-0.5 rounded uppercase font-semibold">Hoàn thành</span>;
      case 'cancelled':
        return <span className="bg-rose-100 text-rose-800 text-[10px] font-bold px-2 py-0.5 rounded uppercase font-semibold">Hủy bỏ</span>;
      default:
        return <span className="bg-neutral-100 text-neutral-800 text-[10px] font-bold px-2 py-0.5 rounded uppercase">{status}</span>;
    }
  };

  return (
    <div className="flex flex-col gap-8 font-sans">
      {/* Overview stats cards grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
        {stats.map((s) => (
          <div key={s.name} className="bg-white border border-neutral-200 rounded-xl p-5 shadow-2xs flex items-center justify-between">
            <div className="flex flex-col gap-1">
              <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider">{s.name}</span>
              <span className="text-2xl font-black text-neutral-800 leading-tight">{s.value}</span>
              <span className="text-[9px] text-neutral-500 font-semibold">{s.sub}</span>
            </div>
            <div className="p-3 bg-neutral-50 border border-neutral-100 rounded-lg shrink-0">
              {s.icon}
            </div>
          </div>
        ))}
      </div>

      {/* Extra stats */}
      <div className="bg-white border border-neutral-200 rounded-xl p-5 flex flex-col md:flex-row justify-around items-center gap-6 shadow-2xs">
        <div className="flex items-center gap-3">
          <TrendingUp className="text-accent" size={24} />
          <div className="flex flex-col">
            <span className="text-xs font-bold text-neutral-800 uppercase tracking-wide">Sản phẩm nổi bật</span>
            <span className="text-xs text-neutral-500">{featuredCount} sản phẩm được hiển thị đặc biệt ở trang chủ</span>
          </div>
        </div>
        <div className="h-px w-full md:h-8 md:w-px bg-neutral-200"></div>
        <div className="flex items-center gap-3">
          <CheckCircle2 className="text-emerald-500" size={24} />
          <div className="flex flex-col">
            <span className="text-xs font-bold text-neutral-800 uppercase tracking-wide">Tỷ lệ còn hàng</span>
            <span className="text-xs text-neutral-500">
              {totalProducts > 0 ? `${Math.round((inStockCount / totalProducts) * 100)}%` : '0%'} số lượng sản phẩm đang có sẵn trong kho
            </span>
          </div>
        </div>
      </div>

      {/* Double Tables grid: inquiries & quotes */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
        {/* Inquiries */}
        <div className="bg-white border border-neutral-200 rounded-xl p-6 shadow-2xs flex flex-col gap-4">
          <div className="flex justify-between items-center border-b border-neutral-100 pb-3">
            <h3 className="text-xs font-bold text-primary uppercase tracking-wide flex items-center gap-1.5">
              <Mail size={16} className="text-accent" /> Yêu cầu liên hệ tư vấn mới nhất
            </h3>
            <Link href="/admin/inquiries" className="text-[10px] text-accent hover:underline font-bold">
              Xem tất cả
            </Link>
          </div>
          {recentInquiries.length > 0 ? (
            <div className="overflow-x-auto no-scrollbar">
              <table className="w-full text-xs text-left border-collapse">
                <thead>
                  <tr className="border-b border-neutral-100 text-neutral-400 font-bold uppercase">
                    <th className="py-2.5">Khách hàng</th>
                    <th className="py-2.5">Số điện thoại</th>
                    <th className="py-2.5">Trạng thái</th>
                    <th className="py-2.5 text-right">Ngày gửi</th>
                  </tr>
                </thead>
                <tbody>
                  {recentInquiries.map((i) => (
                    <tr key={i.id} className="border-b border-neutral-50 hover:bg-neutral-50/50">
                      <td className="py-2.5 font-bold text-neutral-800">{i.name}</td>
                      <td className="py-2.5 text-neutral-600">{i.phone}</td>
                      <td className="py-2.5">{getStatusBadge(i.status)}</td>
                      <td className="py-2.5 text-right text-neutral-500">
                        {new Date(i.created_at).toLocaleDateString('vi-VN')}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="text-xs text-neutral-400 text-center py-8">Chưa có liên hệ mới</p>
          )}
        </div>

        {/* Quotes */}
        <div className="bg-white border border-neutral-200 rounded-xl p-6 shadow-2xs flex flex-col gap-4">
          <div className="flex justify-between items-center border-b border-neutral-100 pb-3">
            <h3 className="text-xs font-bold text-primary uppercase tracking-wide flex items-center gap-1.5">
              <FileText size={16} className="text-accent" /> Yêu cầu báo giá mới nhất
            </h3>
            <Link href="/admin/inquiries" className="text-[10px] text-accent hover:underline font-bold">
              Xem tất cả
            </Link>
          </div>
          {recentQuotes.length > 0 ? (
            <div className="overflow-x-auto no-scrollbar">
              <table className="w-full text-xs text-left border-collapse">
                <thead>
                  <tr className="border-b border-neutral-100 text-neutral-400 font-bold uppercase">
                    <th className="py-2.5">Khách hàng</th>
                    <th className="py-2.5">Loại yêu cầu</th>
                    <th className="py-2.5">Trạng thái</th>
                    <th className="py-2.5 text-right">Ngày gửi</th>
                  </tr>
                </thead>
                <tbody>
                  {recentQuotes.map((q) => (
                    <tr key={q.id} className="border-b border-neutral-50 hover:bg-neutral-50/50">
                      <td className="py-2.5 font-bold text-neutral-800">{q.name}</td>
                      <td className="py-2.5 text-neutral-600 capitalize">
                        {q.target_type === 'product' ? 'Sản phẩm' : 'Gói combo'}
                      </td>
                      <td className="py-2.5">{getStatusBadge(q.status)}</td>
                      <td className="py-2.5 text-right text-neutral-500">
                        {new Date(q.created_at).toLocaleDateString('vi-VN')}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="text-xs text-neutral-400 text-center py-8">Chưa có yêu cầu báo giá mới</p>
          )}
        </div>
      </div>
    </div>
  );
}
