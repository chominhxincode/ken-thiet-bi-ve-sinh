'use client';

import React, { useState } from 'react';
import { useWebsite } from '@/context/WebsiteContext';
import { FolderTree, Plus, Edit, Trash2, X, Check, Save } from 'lucide-react';
import confetti from 'canvas-confetti';
import ImageUpload from '@/app/admin/components/ImageUpload';

export default function CategoryCMSPage() {
  const { categories, refreshData, isLoading } = useWebsite();

  // Dialog State
  const [isOpen, setIsOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [deleteTargetId, setDeleteTargetId] = useState('');

  // Form State
  const [catId, setCatId] = useState('');
  const [name, setName] = useState('');
  const [slug, setSlug] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [sortOrder, setSortOrder] = useState('0');
  const [isActive, setIsActive] = useState(true);

  // Toast State
  const [toast, setToast] = useState<{ type: 'success' | 'error' | 'info'; message: string } | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const showToast = (message: string, type: 'success' | 'error' | 'info' = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const openForm = (cat?: any) => {
    if (cat) {
      setCatId(cat.id);
      setName(cat.name);
      setSlug(cat.slug);
      setImageUrl(cat.image_url);
      setSortOrder(cat.sort_order.toString());
      setIsActive(cat.is_active);
    } else {
      setCatId('');
      setName('');
      setSlug('');
      setImageUrl('');
      setSortOrder('0');
      setIsActive(true);
    }
    setIsOpen(true);
  };

  const handleNameChange = (val: string) => {
    setName(val);
    // Auto-generate slug from name
    const generated = val
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)+/g, '');
    setSlug(generated);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    setSubmitting(true);
    try {
      const { dataService } = await import('@/services/dataService');
      await dataService.saveCategory({
        id: catId || undefined,
        name,
        slug,
        image_url: imageUrl,
        sort_order: Number(sortOrder) || 0,
        is_active: isActive,
      });

      confetti({ particleCount: 50, spread: 60, origin: { y: 0.8 } });
      showToast('Đã lưu ảnh vào database');
      setIsOpen(false);
      await refreshData();
    } catch (err) {
      console.error(err);
      showToast('Đã có lỗi xảy ra khi lưu danh mục.', 'error');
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
      const res = await dataService.deleteCategory(deleteTargetId);
      if (res) {
        showToast('Xóa danh mục thành công!');
        await refreshData();
      } else {
        showToast('Không thể xóa danh mục, vui lòng thử lại.', 'error');
      }
    } catch (err) {
      console.error(err);
      showToast('Đã xảy ra lỗi khi xóa danh mục.', 'error');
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
          toast.type === 'success' ? 'bg-emerald-600' : toast.type === 'error' ? 'bg-rose-600' : 'bg-blue-600'
        }`}>
          <span>{toast.message}</span>
        </div>
      )}

      {/* Header section */}
      <div className="flex justify-between items-center bg-white border border-neutral-200 p-4 rounded-xl shadow-2xs">
        <div className="flex flex-col gap-0.5">
          <span className="text-xs text-neutral-400 font-bold uppercase tracking-wide">Quản lý kho hàng</span>
          <h1 className="text-md font-extrabold text-neutral-800 uppercase">Danh mục thiết bị vệ sinh</h1>
        </div>
        <button
          onClick={() => openForm()}
          className="px-4 py-2.5 bg-accent hover:bg-accent-dark text-white font-bold text-xs uppercase tracking-wider rounded-md transition-colors flex items-center gap-1.5 cursor-pointer shadow-sm"
        >
          <Plus size={14} /> Thêm danh mục mới
        </button>
      </div>

      {/* Table grid */}
      <div className="bg-white border border-neutral-200 rounded-xl overflow-hidden shadow-2xs">
        {categories.length > 0 ? (
          <div className="overflow-x-auto no-scrollbar">
            <table className="w-full text-xs text-left border-collapse">
              <thead>
                <tr className="border-b border-neutral-200 bg-neutral-50/50 text-neutral-400 font-extrabold uppercase">
                  <th className="py-3 px-6 w-16">Hình</th>
                  <th className="py-3 px-6">Tên danh mục</th>
                  <th className="py-3 px-6">Đường dẫn (Slug)</th>
                  <th className="py-3 px-6 w-24">Thứ tự</th>
                  <th className="py-3 px-6 w-24">Hiển thị</th>
                  <th className="py-3 px-6 w-28 text-right">Thao tác</th>
                </tr>
              </thead>
              <tbody>
                {categories.map((cat) => (
                  <tr key={cat.id} className="border-b border-neutral-100 hover:bg-neutral-50/30">
                    <td className="py-3 px-6">
                      <div className="w-10 h-10 rounded-md overflow-hidden bg-neutral-100 border border-neutral-200 flex items-center justify-center shrink-0">
                        {cat.image_url ? (
                          <img src={cat.image_url} alt={cat.name} className="w-full h-full object-cover" />
                        ) : (
                          <span className="text-[10px] text-neutral-400 font-bold">NVS</span>
                        )}
                      </div>
                    </td>
                    <td className="py-3 px-6 font-bold text-neutral-800">{cat.name}</td>
                    <td className="py-3 px-6 text-neutral-500 font-mono text-[11px]">{cat.slug}</td>
                    <td className="py-3 px-6 text-neutral-700 font-bold">{cat.sort_order}</td>
                    <td className="py-3 px-6">
                      <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase ${
                        cat.is_active ? 'bg-emerald-100 text-emerald-800' : 'bg-neutral-100 text-neutral-500'
                      }`}>
                        {cat.is_active ? 'Bật' : 'Tắt'}
                      </span>
                    </td>
                    <td className="py-3 px-6 text-right">
                      <div className="flex justify-end gap-1.5">
                        <button
                          onClick={() => openForm(cat)}
                          className="p-1.5 text-neutral-500 hover:text-accent rounded-md hover:bg-neutral-50 min-h-[36px] min-w-[36px] flex items-center justify-center cursor-pointer"
                          title="Sửa danh mục"
                        >
                          <Edit size={14} />
                        </button>
                        <button
                          onClick={() => triggerDelete(cat.id)}
                          className="p-1.5 text-neutral-400 hover:text-rose-600 rounded-md hover:bg-rose-50 min-h-[36px] min-w-[36px] flex items-center justify-center cursor-pointer"
                          title="Xóa danh mục"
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
            <FolderTree size={36} className="text-neutral-300 animate-pulse" />
            <p className="text-xs text-neutral-400">Chưa có danh mục nào được tạo. Hãy tạo danh mục đầu tiên!</p>
          </div>
        )}
      </div>

      {/* Add/Edit Modal Dialog */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/60 backdrop-blur-xs" onClick={() => setIsOpen(false)}></div>
          <div className="relative w-full max-w-md bg-white rounded-xl shadow-2xl p-6 md:p-8 z-10 animate-in zoom-in-95 duration-200">
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-4 right-4 text-neutral-400 hover:text-accent p-1.5 rounded-full"
            >
              <X size={18} />
            </button>
            <h3 className="text-md font-bold text-primary border-b border-neutral-100 pb-3 uppercase tracking-wide">
              {catId ? 'Chỉnh sửa danh mục' : 'Thêm danh mục mới'}
            </h3>

            <form onSubmit={handleSave} className="flex flex-col gap-4 mt-4 text-xs">
              <div>
                <label className="block font-bold text-neutral-600 uppercase mb-1.5">Tên danh mục *</label>
                <input
                  type="text"
                  required
                  placeholder="Ví dụ: Bồn cầu thông minh, Sen cây..."
                  value={name}
                  onChange={(e) => handleNameChange(e.target.value)}
                  className="w-full border border-neutral-200 rounded p-2.5 text-xs focus:outline-none focus:border-accent"
                />
              </div>

              <div>
                <label className="block font-bold text-neutral-600 uppercase mb-1.5">Đường dẫn SEO (Slug) *</label>
                <input
                  type="text"
                  required
                  placeholder="bon-cau-thong-minh"
                  value={slug}
                  onChange={(e) => setSlug(e.target.value)}
                  className="w-full border border-neutral-200 rounded p-2.5 text-xs font-mono focus:outline-none focus:border-accent"
                />
              </div>

              <ImageUpload
                value={imageUrl}
                onChange={setImageUrl}
                folder="categories"
                label="Đường dẫn hình ảnh đại diện"
                maxSizeMB={3}
                aspectRatio="square"
              />

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-neutral-600 uppercase mb-1.5">Thứ tự hiển thị</label>
                  <input
                    type="number"
                    value={sortOrder}
                    onChange={(e) => setSortOrder(e.target.value)}
                    className="w-full border border-neutral-200 rounded p-2.5 text-xs focus:outline-none focus:border-accent"
                  />
                </div>
                <div className="flex flex-col justify-center">
                  <label className="block font-bold text-neutral-600 uppercase mb-1.5">Hiển thị website</label>
                  <label className="flex items-center gap-2 mt-1 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={isActive}
                      onChange={(e) => setIsActive(e.target.checked)}
                      className="rounded text-accent focus:ring-accent"
                    />
                    <span>Hoạt động</span>
                  </label>
                </div>
              </div>

              <div className="flex gap-3 mt-4">
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="flex-1 py-3 border border-neutral-200 hover:bg-neutral-50 text-neutral-600 font-bold uppercase rounded transition-colors cursor-pointer text-center"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="flex-1 py-3 bg-neutral-900 hover:bg-accent text-white font-bold uppercase rounded transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Save size={14} />
                  {submitting ? 'Đang lưu...' : 'Lưu lại'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Dialog */}
      {isDeleteOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/60 backdrop-blur-xs" onClick={() => setIsDeleteOpen(false)}></div>
          <div className="relative w-full max-w-sm bg-white rounded-xl shadow-2xl p-6 text-center z-10 animate-in zoom-in-95 duration-200">
            <h3 className="text-sm font-bold text-neutral-800 uppercase tracking-wide mb-2">Xác nhận xóa danh mục</h3>
            <p className="text-[11px] text-neutral-500 leading-relaxed mb-6">
              Bạn có chắc chắn muốn xóa danh mục này? Hành động này sẽ xóa vĩnh viễn và không thể khôi phục.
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
