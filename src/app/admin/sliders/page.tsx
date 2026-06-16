'use client';

import React, { useState } from 'react';
import { useWebsite } from '@/context/WebsiteContext';
import { Image as ImageIcon, Plus, Edit, Trash2, X, Save } from 'lucide-react';
import confetti from 'canvas-confetti';
import ImageUpload from '@/app/admin/components/ImageUpload';

export default function SliderCMSPage() {
  const { sliders, refreshData, isLoading } = useWebsite();

  // Dialog State
  const [isOpen, setIsOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [deleteTargetId, setDeleteTargetId] = useState('');

  // Form State
  const [slideId, setSlideId] = useState('');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [imageDesktop, setImageDesktop] = useState('');
  const [imageMobile, setImageMobile] = useState('');
  const [ctaText, setCtaText] = useState('');
  const [ctaLink, setCtaLink] = useState('');
  const [sortOrder, setSortOrder] = useState('0');
  const [isActive, setIsActive] = useState(true);

  // Toast
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const showToast = (message: string, type: 'success' | 'error' = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const openForm = (s?: any) => {
    if (s) {
      setSlideId(s.id);
      setTitle(s.title || '');
      setDescription(s.description || '');
      setImageDesktop(s.image_desktop || '');
      setImageMobile(s.image_mobile || '');
      setCtaText(s.cta_text || '');
      setCtaLink(s.cta_link || '');
      setSortOrder(s.sort_order.toString());
      setIsActive(s.is_active);
    } else {
      setSlideId('');
      setTitle('');
      setDescription('');
      setImageDesktop('');
      setImageMobile('');
      setCtaText('');
      setCtaLink('');
      setSortOrder('0');
      setIsActive(true);
    }
    setIsOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!imageDesktop.trim()) {
      showToast('Đường dẫn ảnh Desktop là bắt buộc', 'error');
      return;
    }
    setSubmitting(true);
    try {
      const { dataService } = await import('@/services/dataService');
      await dataService.saveSlider({
        id: slideId || undefined,
        title,
        description,
        image_desktop: imageDesktop,
        image_mobile: imageMobile || imageDesktop,
        cta_text: ctaText,
        cta_link: ctaLink,
        sort_order: Number(sortOrder) || 0,
        is_active: isActive,
      });

      confetti({ particleCount: 50, spread: 60, origin: { y: 0.8 } });
      showToast('Đã lưu ảnh vào database');
      setIsOpen(false);
      await refreshData();
    } catch (err) {
      console.error(err);
      showToast('Có lỗi xảy ra khi lưu slide.', 'error');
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
      const res = await dataService.deleteSlider(deleteTargetId);
      if (res) {
        showToast('Xóa Slide thành công!');
        await refreshData();
      } else {
        showToast('Không thể xóa Slide.', 'error');
      }
    } catch (err) {
      console.error(err);
      showToast('Đã có lỗi xảy ra khi xóa slide.', 'error');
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
          <span className="text-xs text-neutral-400 font-bold uppercase tracking-wide">Quản lý giao diện</span>
          <h1 className="text-md font-extrabold text-neutral-800 uppercase">Banner / Slider trang chủ</h1>
        </div>
        <button
          onClick={() => openForm()}
          className="px-4 py-2.5 bg-accent hover:bg-accent-dark text-white font-bold text-xs uppercase tracking-wider rounded-md transition-colors flex items-center gap-1.5 cursor-pointer shadow-sm"
        >
          <Plus size={14} /> Thêm slide mới
        </button>
      </div>

      {/* List Grid Table */}
      <div className="bg-white border border-neutral-200 rounded-xl overflow-hidden shadow-2xs">
        {sliders.length > 0 ? (
          <div className="overflow-x-auto no-scrollbar">
            <table className="w-full text-xs text-left border-collapse">
              <thead>
                <tr className="border-b border-neutral-200 bg-neutral-50/50 text-neutral-400 font-extrabold uppercase">
                  <th className="py-3 px-6 w-28">Hình ảnh</th>
                  <th className="py-3 px-6">Tiêu đề chính</th>
                  <th className="py-3 px-6">Mô tả tóm tắt</th>
                  <th className="py-3 px-6 w-32">Nút hành động</th>
                  <th className="py-3 px-6 w-24">Thứ tự</th>
                  <th className="py-3 px-6 w-24">Hiển thị</th>
                  <th className="py-3 px-6 w-28 text-right">Thao tác</th>
                </tr>
              </thead>
              <tbody>
                {sliders.map((slide) => (
                  <tr key={slide.id} className="border-b border-neutral-100 hover:bg-neutral-50/30">
                    <td className="py-3 px-6">
                      <div className="w-20 h-10 rounded overflow-hidden bg-neutral-100 border border-neutral-200 flex items-center justify-center shrink-0">
                        <img src={slide.image_desktop} alt={slide.title} className="w-full h-full object-cover" />
                      </div>
                    </td>
                    <td className="py-3 px-6 font-bold text-neutral-800">{slide.title || '---'}</td>
                    <td className="py-3 px-6 text-neutral-500 line-clamp-1 mt-3.5 max-w-xs">{slide.description || '---'}</td>
                    <td className="py-3 px-6 font-semibold text-neutral-700">
                      {slide.cta_text ? `${slide.cta_text} -> ${slide.cta_link}` : '---'}
                    </td>
                    <td className="py-3 px-6 font-bold text-neutral-800">{slide.sort_order}</td>
                    <td className="py-3 px-6">
                      <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase ${
                        slide.is_active ? 'bg-emerald-100 text-emerald-800' : 'bg-neutral-100 text-neutral-500'
                      }`}>
                        {slide.is_active ? 'Bật' : 'Tắt'}
                      </span>
                    </td>
                    <td className="py-3 px-6 text-right">
                      <div className="flex justify-end gap-1.5">
                        <button
                          onClick={() => openForm(slide)}
                          className="p-1.5 text-neutral-500 hover:text-accent rounded-md hover:bg-neutral-50 min-h-[36px] min-w-[36px] flex items-center justify-center cursor-pointer"
                          title="Sửa slide"
                        >
                          <Edit size={14} />
                        </button>
                        <button
                          onClick={() => triggerDelete(slide.id)}
                          className="p-1.5 text-neutral-400 hover:text-rose-600 rounded-md hover:bg-rose-50 min-h-[36px] min-w-[36px] flex items-center justify-center cursor-pointer"
                          title="Xóa slide"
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
            <ImageIcon size={36} className="text-neutral-300 animate-pulse" />
            <p className="text-xs text-neutral-400">Chưa có Slide nào được thêm. Tạo Slide đầu tiên!</p>
          </div>
        )}
      </div>

      {/* Slide Dialog Form */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/60 backdrop-blur-xs" onClick={() => setIsOpen(false)}></div>
          <div className="relative w-full max-w-md bg-white rounded-xl shadow-2xl p-6 md:p-8 z-10 animate-in zoom-in-95 duration-200">
            <button onClick={() => setIsOpen(false)} className="absolute top-4 right-4 text-neutral-400 hover:text-accent p-1 cursor-pointer">
              <X size={18} />
            </button>
            <h3 className="text-sm font-bold text-primary uppercase border-b border-neutral-100 pb-3 tracking-wide">
              {slideId ? 'Chỉnh sửa Slide' : 'Tạo mới Slide'}
            </h3>

            <form onSubmit={handleSave} className="flex flex-col gap-4 mt-4 text-xs text-neutral-600">
              <div>
                <label className="block font-bold text-neutral-700 uppercase mb-1">Tiêu đề chính trên Banner</label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Kiến tạo không gian tắm thượng lưu"
                  className="w-full border border-neutral-200 rounded p-2.5 text-xs focus:outline-none focus:border-accent font-semibold text-neutral-800"
                />
              </div>

              <div>
                <label className="block font-bold text-neutral-700 uppercase mb-1">Mô tả phụ ngắn</label>
                <textarea
                  rows={2}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Showroom trưng bày chính hãng TOTO, Grohe..."
                  className="w-full border border-neutral-200 rounded p-2.5 text-xs focus:outline-none focus:border-accent resize-none"
                ></textarea>
              </div>

              <ImageUpload
                value={imageDesktop}
                onChange={setImageDesktop}
                folder="sliders"
                label="Ảnh Desktop *"
                maxSizeMB={5}
                aspectRatio="video"
              />

              <ImageUpload
                value={imageMobile}
                onChange={setImageMobile}
                folder="sliders"
                label="Ảnh Mobile (Tùy chọn)"
                maxSizeMB={5}
                aspectRatio="any"
              />

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-neutral-700 uppercase mb-1">Tên nút bấm (CTA)</label>
                  <input
                    type="text"
                    value={ctaText}
                    onChange={(e) => setCtaText(e.target.value)}
                    placeholder="Xem ngay"
                    className="w-full border border-neutral-200 rounded p-2.5 text-xs focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-bold text-neutral-700 uppercase mb-1">Đường dẫn nút (CTA Link)</label>
                  <input
                    type="text"
                    value={ctaLink}
                    onChange={(e) => setCtaLink(e.target.value)}
                    placeholder="/san-pham"
                    className="w-full border border-neutral-200 rounded p-2.5 text-xs focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-neutral-700 uppercase mb-1">Thứ tự ưu tiên</label>
                  <input
                    type="number"
                    value={sortOrder}
                    onChange={(e) => setSortOrder(e.target.value)}
                    className="w-full border border-neutral-200 rounded p-2.5 text-xs focus:outline-none"
                  />
                </div>
                <div className="flex flex-col justify-end">
                  <label className="flex items-center gap-2 cursor-pointer select-none py-3">
                    <input type="checkbox" checked={isActive} onChange={(e) => setIsActive(e.target.checked)} className="rounded" />
                    <span className="font-bold text-neutral-700">Kích hoạt hiển thị</span>
                  </label>
                </div>
              </div>

              <div className="flex gap-3 mt-4">
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="flex-1 py-3 border border-neutral-200 hover:bg-neutral-50 text-neutral-600 font-bold uppercase rounded cursor-pointer"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="flex-1 py-3 bg-neutral-900 hover:bg-accent text-white font-bold uppercase rounded transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Save size={14} />
                  {submitting ? 'Đang lưu...' : 'Lưu Slide'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete confirm dialog */}
      {isDeleteOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/60 backdrop-blur-xs" onClick={() => setIsDeleteOpen(false)}></div>
          <div className="relative w-full max-w-sm bg-white rounded-xl shadow-2xl p-6 text-center z-10 animate-in zoom-in-95 duration-200">
            <h3 className="text-sm font-bold text-neutral-800 uppercase tracking-wide mb-2">Xác nhận xóa Slide</h3>
            <p className="text-[11px] text-neutral-500 leading-relaxed mb-6">
              Bạn có chắc chắn muốn xóa Slide này? Hành động này sẽ xóa vĩnh viễn khỏi website.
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
