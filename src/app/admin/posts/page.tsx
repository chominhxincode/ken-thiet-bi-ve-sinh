'use client';

import React, { useState } from 'react';
import { useWebsite } from '@/context/WebsiteContext';
import { BookOpen, Plus, Edit, Trash2, X, Save, Eye, Edit3 } from 'lucide-react';
import { marked } from 'marked';
import confetti from 'canvas-confetti';
import ImageUpload from '@/app/admin/components/ImageUpload';

export default function PostCMSPage() {
  const { posts, refreshData, isLoading } = useWebsite();

  // Dialog State
  const [isOpen, setIsOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [deleteTargetId, setDeleteTargetId] = useState('');

  // Form Tab State
  const [activeTab, setActiveTab] = useState<'edit' | 'preview' | 'seo'>('edit');

  // Form State
  const [postId, setPostId] = useState('');
  const [title, setTitle] = useState('');
  const [slug, setSlug] = useState('');
  const [summary, setSummary] = useState('');
  const [content, setContent] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [isActive, setIsActive] = useState(true);
  const [isFeatured, setIsFeatured] = useState(false);

  // SEO State
  const [seoTitle, setSeoTitle] = useState('');
  const [seoDescription, setSeoDescription] = useState('');
  const [seoKeywords, setSeoKeywords] = useState('');

  // Toast
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const showToast = (message: string, type: 'success' | 'error' = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const handleTitleChange = (val: string) => {
    setTitle(val);
    const generated = val
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)+/g, '');
    setSlug(generated);
  };

  const openForm = (p?: any) => {
    setActiveTab('edit');
    if (p) {
      setPostId(p.id);
      setTitle(p.title);
      setSlug(p.slug);
      setSummary(p.summary || '');
      setContent(p.content || '');
      setImageUrl(p.image_url || '');
      setIsActive(p.is_active);
      setIsFeatured(p.is_featured);

      setSeoTitle(p.seo_title || '');
      setSeoDescription(p.seo_description || '');
      setSeoKeywords(p.seo_keywords || '');
    } else {
      setPostId('');
      setTitle('');
      setSlug('');
      setSummary('');
      setContent('');
      setImageUrl('');
      setIsActive(true);
      setIsFeatured(false);

      setSeoTitle('');
      setSeoDescription('');
      setSeoKeywords('');
    }
    setIsOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) {
      showToast('Vui lòng nhập tiêu đề và nội dung bài viết', 'error');
      return;
    }
    setSubmitting(true);
    try {
      const { dataService } = await import('@/services/dataService');
      await dataService.savePost({
        id: postId || undefined,
        title,
        slug,
        summary,
        content,
        image_url: imageUrl,
        is_active: isActive,
        is_featured: isFeatured,
        seo_title: seoTitle || title,
        seo_description: seoDescription,
        seo_keywords: seoKeywords,
        og_image: imageUrl,
      });

      confetti({ particleCount: 50, spread: 60, origin: { y: 0.8 } });
      showToast('Đã lưu ảnh vào database');
      setIsOpen(false);
      await refreshData();
    } catch (err) {
      console.error(err);
      showToast('Có lỗi xảy ra khi lưu bài viết.', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  const triggerDelete = (id: string) => {
    setDeleteTargetId(id);
    setIsDeleteOpen(true);
  };

  const handleDelete = async () => {
    if (!deleteTargetId) return;
    try {
      const { dataService } = await import('@/services/dataService');
      const res = await dataService.deletePost(deleteTargetId);
      if (res) {
        showToast('Xóa bài viết thành công!');
        await refreshData();
      } else {
        showToast('Không thể xóa bài viết.', 'error');
      }
    } catch (err) {
      console.error(err);
      showToast('Đã có lỗi xảy ra khi xóa bài viết.', 'error');
    } finally {
      setIsDeleteOpen(false);
      setDeleteTargetId('');
    }
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="w-8 h-8 border-4 border-accent border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6 font-sans">
      {/* Toast */}
      {toast && (
        <div className={`fixed top-6 right-6 z-50 px-4 py-3 rounded-lg shadow-lg text-white font-bold text-xs uppercase tracking-wider flex items-center gap-2 animate-in slide-in-from-right duration-250 ${
          toast.type === 'success' ? 'bg-emerald-600' : 'bg-rose-600'
        }`}>
          <span>{toast.message}</span>
        </div>
      )}

      {/* Header */}
      <div className="flex justify-between items-center bg-white border border-neutral-200 p-4 rounded-xl shadow-2xs">
        <div className="flex flex-col gap-0.5">
          <span className="text-xs text-neutral-400 font-bold uppercase tracking-wide">Quản lý nội dung</span>
          <h1 className="text-md font-extrabold text-neutral-800 uppercase">Bài viết SEO / Cẩm nang</h1>
        </div>
        <button
          onClick={() => openForm()}
          className="px-4 py-2.5 bg-accent hover:bg-accent-dark text-white font-bold text-xs uppercase tracking-wider rounded-md transition-colors flex items-center gap-1.5 cursor-pointer shadow-sm"
        >
          <Plus size={14} /> Viết bài mới
        </button>
      </div>

      {/* Grid List Table */}
      <div className="bg-white border border-neutral-200 rounded-xl overflow-hidden shadow-2xs">
        {posts.length > 0 ? (
          <div className="overflow-x-auto no-scrollbar">
            <table className="w-full text-xs text-left border-collapse">
              <thead>
                <tr className="border-b border-neutral-200 bg-neutral-50/50 text-neutral-400 font-extrabold uppercase">
                  <th className="py-3 px-6 w-20">Ảnh đại diện</th>
                  <th className="py-3 px-6">Tiêu đề bài viết</th>
                  <th className="py-3 px-6">Đường dẫn SEO</th>
                  <th className="py-3 px-6 w-32">Ngày đăng</th>
                  <th className="py-3 px-6 w-24">Nổi bật</th>
                  <th className="py-3 px-6 w-24">Hiển thị</th>
                  <th className="py-3 px-6 w-28 text-right">Thao tác</th>
                </tr>
              </thead>
              <tbody>
                {posts.map((post) => (
                  <tr key={post.id} className="border-b border-neutral-100 hover:bg-neutral-50/30">
                    <td className="py-3 px-6">
                      <div className="w-12 h-10 rounded overflow-hidden bg-neutral-100 border border-neutral-200 flex items-center justify-center shrink-0">
                        {post.image_url ? (
                          <img src={post.image_url} alt={post.title} className="w-full h-full object-cover" />
                        ) : (
                          <span className="text-[10px] text-neutral-400 font-bold">DOC</span>
                        )}
                      </div>
                    </td>
                    <td className="py-3 px-6 font-bold text-neutral-800 line-clamp-1 mt-3 max-w-xs">{post.title}</td>
                    <td className="py-3 px-6 text-neutral-500 font-mono text-[11px]">{post.slug}</td>
                    <td className="py-3 px-6 text-neutral-600 font-bold">
                      {new Date(post.created_at).toLocaleDateString('vi-VN')}
                    </td>
                    <td className="py-3 px-6">
                      <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase ${
                        post.is_featured ? 'bg-accent/20 text-accent' : 'bg-neutral-50 text-neutral-400'
                      }`}>
                        {post.is_featured ? 'Có' : 'Không'}
                      </span>
                    </td>
                    <td className="py-3 px-6">
                      <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase ${
                        post.is_active ? 'bg-emerald-100 text-emerald-800' : 'bg-neutral-100 text-neutral-500'
                      }`}>
                        {post.is_active ? 'Bật' : 'Tắt'}
                      </span>
                    </td>
                    <td className="py-3 px-6 text-right">
                      <div className="flex justify-end gap-1.5">
                        <button
                          onClick={() => openForm(post)}
                          className="p-1.5 text-neutral-500 hover:text-accent rounded-md hover:bg-neutral-50 min-h-[36px] min-w-[36px] flex items-center justify-center cursor-pointer"
                          title="Sửa bài viết"
                        >
                          <Edit size={14} />
                        </button>
                        <button
                          onClick={() => triggerDelete(post.id)}
                          className="p-1.5 text-neutral-400 hover:text-rose-600 rounded-md hover:bg-rose-50 min-h-[36px] min-w-[36px] flex items-center justify-center cursor-pointer"
                          title="Xóa bài viết"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="p-12 text-center flex flex-col items-center gap-3">
            <BookOpen size={36} className="text-neutral-300 animate-pulse" />
            <p className="text-xs text-neutral-400">Chưa có bài viết nào được đăng. Tạo bài viết đầu tiên!</p>
          </div>
        )}
      </div>

      {/* Large Edit Modal Form */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/60 backdrop-blur-xs" onClick={() => setIsOpen(false)}></div>
          <div className="relative w-full max-w-3xl h-[90vh] bg-white rounded-xl shadow-2xl flex flex-col z-10 animate-in zoom-in-95 duration-200">
            <header className="px-6 py-4 border-b border-neutral-100 flex justify-between items-center shrink-0">
              <h3 className="text-sm font-bold text-primary uppercase tracking-wide">
                {postId ? 'Chỉnh sửa bài viết' : 'Viết bài mới'}
              </h3>
              <button onClick={() => setIsOpen(false)} className="text-neutral-400 hover:text-accent p-1 cursor-pointer">
                <X size={18} />
              </button>
            </header>

            {/* Tabs */}
            <div className="flex border-b border-neutral-100 px-6 shrink-0 bg-neutral-50/50 select-none">
              {(['edit', 'preview', 'seo'] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-3 text-[11px] font-bold uppercase tracking-wider border-b-2 transition-colors cursor-pointer flex items-center gap-1 ${
                    activeTab === tab
                      ? 'border-accent text-accent'
                      : 'border-transparent text-neutral-500 hover:text-neutral-800'
                  }`}
                >
                  {tab === 'edit' ? <Edit3 size={12} /> : tab === 'preview' ? <Eye size={12} /> : null}
                  <span>{tab === 'edit' ? 'Soạn thảo' : tab === 'preview' ? 'Xem trước HTML' : 'Cấu hình SEO'}</span>
                </button>
              ))}
            </div>

            <form onSubmit={handleSave} className="flex-grow overflow-y-auto p-6 flex flex-col gap-5 text-xs text-neutral-600">
              {/* Tab: Editor */}
              {activeTab === 'edit' && (
                <div className="flex flex-col gap-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-bold text-neutral-700 uppercase mb-1">Tiêu đề bài viết *</label>
                      <input
                        type="text"
                        required
                        value={title}
                        onChange={(e) => handleTitleChange(e.target.value)}
                        placeholder="Cách chọn bồn cầu phù hợp cho gia đình..."
                        className="w-full border border-neutral-200 rounded p-2.5 text-xs focus:outline-none focus:border-accent font-semibold text-neutral-800"
                      />
                    </div>
                    <div>
                      <label className="block font-bold text-neutral-700 uppercase mb-1">Đường dẫn SEO (Slug) *</label>
                      <input
                        type="text"
                        required
                        value={slug}
                        onChange={(e) => setSlug(e.target.value)}
                        className="w-full border border-neutral-200 rounded p-2.5 text-xs font-mono focus:outline-none focus:border-accent"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-bold text-neutral-700 uppercase mb-1">Tóm tắt ngắn (Summary)</label>
                    <textarea
                      rows={2}
                      value={summary}
                      onChange={(e) => setSummary(e.target.value)}
                      placeholder="Tóm tắt ngắn gọn nội dung bài viết hiển thị ở danh sách tin tức..."
                      className="w-full border border-neutral-200 rounded p-2.5 text-xs focus:outline-none resize-none"
                    ></textarea>
                  </div>

                  <div>
                    <label className="block font-bold text-neutral-700 uppercase mb-1">Nội dung bài viết (Markdown Editor)</label>
                    <textarea
                      rows={10}
                      required
                      value={content}
                      onChange={(e) => setContent(e.target.value)}
                      placeholder="# Tiêu đề chính\n\nNội dung văn bản...\n\n## 1. Mục lục phụ\n* Ý chính 1\n* Ý chính 2"
                      className="w-full border border-neutral-200 rounded p-2.5 text-xs font-mono focus:outline-none focus:border-accent"
                    ></textarea>
                  </div>

                  <ImageUpload
                    value={imageUrl}
                    onChange={setImageUrl}
                    folder="posts"
                    label="Hình ảnh đại diện bài viết"
                    maxSizeMB={3}
                    aspectRatio="video"
                  />

                  <div className="flex gap-4">
                    <label className="flex items-center gap-2 cursor-pointer select-none">
                      <input type="checkbox" checked={isActive} onChange={(e) => setIsActive(e.target.checked)} className="rounded text-accent" />
                      <span className="font-bold text-neutral-700">Kích hoạt hiển thị</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer select-none">
                      <input type="checkbox" checked={isFeatured} onChange={(e) => setIsFeatured(e.target.checked)} className="rounded text-accent" />
                      <span className="font-bold text-neutral-700">Bài viết nổi bật</span>
                    </label>
                  </div>
                </div>
              )}

              {/* Tab: Markdown HTML Preview */}
              {activeTab === 'preview' && (
                <div className="border border-neutral-100 rounded-xl p-6 bg-white shadow-2xs max-h-[55vh] overflow-y-auto">
                  <h1 className="text-md font-bold text-neutral-800 uppercase tracking-wide border-b border-neutral-50 pb-2 mb-4">
                    {title || 'Chưa nhập tiêu đề'}
                  </h1>
                  <div
                    className="prose prose-sm max-w-none text-xs text-neutral-600 leading-relaxed
                      [&_h2]:text-sm [&_h2]:font-bold [&_h2]:text-primary [&_h2]:mt-6 [&_h2]:mb-2
                      [&_h3]:text-xs [&_h3]:font-bold [&_h3]:text-neutral-800 [&_h3]:mt-4 [&_h3]:mb-1
                      [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:my-2 [&_li]:my-1
                      [&_p]:my-2"
                    dangerouslySetInnerHTML={{
                      __html: content ? (marked.parse(content) as string) : '<p className="text-neutral-400 italic">Nhập nội dung ở tab Soạn thảo để xem trước tại đây.</p>'
                    }}
                  />
                </div>
              )}

              {/* Tab: SEO */}
              {activeTab === 'seo' && (
                <div className="flex flex-col gap-4">
                  <div>
                    <label className="block font-bold text-neutral-700 uppercase mb-1">SEO Title *</label>
                    <input
                      type="text"
                      value={seoTitle}
                      onChange={(e) => setSeoTitle(e.target.value)}
                      placeholder="Tiêu đề hiển thị tìm kiếm Google..."
                      className="w-full border border-neutral-200 rounded p-2.5 text-xs focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-neutral-700 uppercase mb-1">SEO Description</label>
                    <textarea
                      rows={3}
                      value={seoDescription}
                      onChange={(e) => setSeoDescription(e.target.value)}
                      placeholder="Mô tả SEO tóm tắt hiển thị trên Google..."
                      className="w-full border border-neutral-200 rounded p-2.5 text-xs focus:outline-none resize-none"
                    ></textarea>
                  </div>
                  <div>
                    <label className="block font-bold text-neutral-700 uppercase mb-1">Từ khóa SEO (Keywords)</label>
                    <input
                      type="text"
                      value={seoKeywords}
                      onChange={(e) => setSeoKeywords(e.target.value)}
                      placeholder="Ví dụ: bồn cầu, chọn bồn cầu, thiết bị vệ sinh..."
                      className="w-full border border-neutral-200 rounded p-2.5 text-xs focus:outline-none"
                    />
                  </div>
                </div>
              )}
            </form>

            <footer className="px-6 py-4 border-t border-neutral-100 bg-neutral-50/50 flex justify-end gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="px-5 py-2.5 border border-neutral-200 hover:bg-neutral-50 text-neutral-600 font-bold uppercase rounded cursor-pointer"
              >
                Hủy
              </button>
              <button
                type="button"
                disabled={submitting}
                onClick={handleSave}
                className="px-5 py-2.5 bg-neutral-900 hover:bg-accent text-white font-bold uppercase rounded transition-colors flex items-center gap-1.5 cursor-pointer shadow-sm"
              >
                <Save size={14} />
                {submitting ? 'Đang lưu...' : 'Lưu bài viết'}
              </button>
            </footer>
          </div>
        </div>
      )}

      {/* Delete confirmation popup */}
      {isDeleteOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/60 backdrop-blur-xs" onClick={() => setIsDeleteOpen(false)}></div>
          <div className="relative w-full max-w-sm bg-white rounded-xl shadow-2xl p-6 text-center z-10 animate-in zoom-in-95 duration-200">
            <h3 className="text-sm font-bold text-neutral-800 uppercase tracking-wide mb-2">Xác nhận xóa bài viết</h3>
            <p className="text-[11px] text-neutral-500 leading-relaxed mb-6">
              Bạn có chắc chắn muốn xóa bài viết này? Hành động này sẽ xóa vĩnh viễn khỏi danh sách.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setIsDeleteOpen(false)}
                className="flex-1 py-2.5 border border-neutral-200 hover:bg-neutral-50 text-neutral-600 font-bold uppercase rounded text-xs cursor-pointer"
              >
                Hủy
              </button>
              <button
                onClick={handleDelete}
                className="flex-1 py-2.5 bg-rose-600 hover:bg-rose-700 text-white font-bold uppercase rounded text-xs cursor-pointer"
              >
                Xóa ngay
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
