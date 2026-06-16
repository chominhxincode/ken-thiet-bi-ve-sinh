'use client';

import React, { useState } from 'react';
import { useWebsite } from '@/context/WebsiteContext';
import { PackageCheck, Plus, Edit, Trash2, X, Save, Check } from 'lucide-react';
import confetti from 'canvas-confetti';
import ImageUpload from '@/app/admin/components/ImageUpload';

export default function ComboCMSPage() {
  const { combos, products, refreshData, isLoading } = useWebsite();

  // Dialog state
  const [isOpen, setIsOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [deleteTargetId, setDeleteTargetId] = useState('');

  // Form State
  const [comboId, setComboId] = useState('');
  const [name, setName] = useState('');
  const [slug, setSlug] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('0');
  const [salePrice, setSalePrice] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [isActive, setIsActive] = useState(true);
  const [selectedProductIds, setSelectedProductIds] = useState<string[]>([]);

  // Toast
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const showToast = (message: string, type: 'success' | 'error' = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const handleNameChange = (val: string) => {
    setName(val);
    const generated = val
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)+/g, '');
    setSlug(generated);
  };

  const toggleProductSelect = (id: string) => {
    if (selectedProductIds.includes(id)) {
      setSelectedProductIds(selectedProductIds.filter(pId => pId !== id));
    } else {
      setSelectedProductIds([...selectedProductIds, id]);
    }
  };

  const openForm = (c?: any) => {
    if (c) {
      setComboId(c.id);
      setName(c.name);
      setSlug(c.slug);
      setDescription(c.description || '');
      setPrice(c.price.toString());
      setSalePrice(c.sale_price ? c.sale_price.toString() : '');
      setImageUrl(c.image_url || '');
      setIsActive(c.is_active);
      setSelectedProductIds(c.product_ids || []);
    } else {
      setComboId('');
      setName('');
      setSlug('');
      setDescription('');
      setPrice('0');
      setSalePrice('');
      setImageUrl('');
      setIsActive(true);
      setSelectedProductIds([]);
    }
    setIsOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    setSubmitting(true);
    try {
      const { dataService } = await import('@/services/dataService');
      await dataService.saveCombo({
        id: comboId || undefined,
        name,
        slug,
        description,
        price: Number(price) || 0,
        sale_price: salePrice ? Number(salePrice) : null,
        image_url: imageUrl,
        is_active: isActive,
        product_ids: selectedProductIds,
      });

      confetti({ particleCount: 50, spread: 60, origin: { y: 0.8 } });
      showToast('Đã lưu ảnh vào database');
      setIsOpen(false);
      await refreshData();
    } catch (err) {
      console.error(err);
      showToast('Có lỗi xảy ra khi lưu combo.', 'error');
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
      const res = await dataService.deleteCombo(deleteTargetId);
      if (res) {
        showToast('Xóa combo thành công!');
        await refreshData();
      } else {
        showToast('Không thể xóa combo.', 'error');
      }
    } catch (err) {
      console.error(err);
      showToast('Đã có lỗi xảy ra khi xóa combo.', 'error');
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
          <span className="text-xs text-neutral-400 font-bold uppercase tracking-wide">Quản lý kho hàng</span>
          <h1 className="text-md font-extrabold text-neutral-800 uppercase">Combo & Gói thiết bị vệ sinh</h1>
        </div>
        <button
          onClick={() => openForm()}
          className="px-4 py-2.5 bg-accent hover:bg-accent-dark text-white font-bold text-xs uppercase tracking-wider rounded-md transition-colors flex items-center gap-1.5 cursor-pointer shadow-sm"
        >
          <Plus size={14} /> Thêm combo mới
        </button>
      </div>

      {/* Grid List */}
      <div className="bg-white border border-neutral-200 rounded-xl overflow-hidden shadow-2xs">
        {combos.length > 0 ? (
          <div className="overflow-x-auto no-scrollbar">
            <table className="w-full text-xs text-left border-collapse">
              <thead>
                <tr className="border-b border-neutral-200 bg-neutral-50/50 text-neutral-400 font-extrabold uppercase">
                  <th className="py-3 px-6 w-20">Hình</th>
                  <th className="py-3 px-6">Tên Combo</th>
                  <th className="py-3 px-6">Đường dẫn</th>
                  <th className="py-3 px-6">Giá niêm yết / Bán lẻ</th>
                  <th className="py-3 px-6 w-32">Số sản phẩm</th>
                  <th className="py-3 px-6 w-24">Hiển thị</th>
                  <th className="py-3 px-6 w-28 text-right">Thao tác</th>
                </tr>
              </thead>
              <tbody>
                {combos.map((c) => (
                  <tr key={c.id} className="border-b border-neutral-100 hover:bg-neutral-50/30">
                    <td className="py-3 px-6">
                      <div className="w-12 h-10 rounded overflow-hidden bg-neutral-100 border border-neutral-200 flex items-center justify-center shrink-0">
                        {c.image_url ? (
                          <img src={c.image_url} alt={c.name} className="w-full h-full object-cover" />
                        ) : (
                          <span className="text-[9px] text-neutral-400 font-bold">CMB</span>
                        )}
                      </div>
                    </td>
                    <td className="py-3 px-6 font-bold text-neutral-800">{c.name}</td>
                    <td className="py-3 px-6 text-neutral-500 font-mono text-[11px]">{c.slug}</td>
                    <td className="py-3 px-6">
                      <div className="flex flex-col">
                        {c.sale_price ? (
                          <>
                            <span className="font-bold text-neutral-800">{c.sale_price.toLocaleString('vi-VN')}đ</span>
                            <span className="text-[10px] text-neutral-400 line-through">{c.price.toLocaleString('vi-VN')}đ</span>
                          </>
                        ) : (
                          <span className="font-bold text-neutral-800">{c.price.toLocaleString('vi-VN')}đ</span>
                        )}
                      </div>
                    </td>
                    <td className="py-3 px-6 text-neutral-700 font-bold pl-12">{c.product_ids?.length || 0}</td>
                    <td className="py-3 px-6">
                      <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase ${
                        c.is_active ? 'bg-emerald-100 text-emerald-800' : 'bg-neutral-100 text-neutral-500'
                      }`}>
                        {c.is_active ? 'Bật' : 'Tắt'}
                      </span>
                    </td>
                    <td className="py-3 px-6 text-right">
                      <div className="flex justify-end gap-1.5">
                        <button
                          onClick={() => openForm(c)}
                          className="p-1.5 text-neutral-500 hover:text-accent rounded-md hover:bg-neutral-50 min-h-[36px] min-w-[36px] flex items-center justify-center cursor-pointer"
                          title="Sửa combo"
                        >
                          <Edit size={14} />
                        </button>
                        <button
                          onClick={() => triggerDelete(c.id)}
                          className="p-1.5 text-neutral-400 hover:text-rose-600 rounded-md hover:bg-rose-50 min-h-[36px] min-w-[36px] flex items-center justify-center cursor-pointer"
                          title="Xóa combo"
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
            <PackageCheck size={36} className="text-neutral-300 animate-pulse" />
            <p className="text-xs text-neutral-400">Chưa có combo gói sản phẩm nào. Tạo gói đầu tiên!</p>
          </div>
        )}
      </div>

      {/* Edit Form Modal */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/60 backdrop-blur-xs" onClick={() => setIsOpen(false)}></div>
          <div className="relative w-full max-w-2xl h-[85vh] bg-white rounded-xl shadow-2xl flex flex-col z-10 animate-in zoom-in-95 duration-200">
            <header className="px-6 py-4 border-b border-neutral-100 flex justify-between items-center shrink-0">
              <h3 className="text-sm font-bold text-primary uppercase tracking-wide">
                {comboId ? 'Chỉnh sửa gói Combo' : 'Tạo mới gói Combo'}
              </h3>
              <button onClick={() => setIsOpen(false)} className="text-neutral-400 hover:text-accent p-1 cursor-pointer">
                <X size={18} />
              </button>
            </header>

            <form onSubmit={handleSave} className="flex-grow overflow-y-auto p-6 flex flex-col gap-5 text-xs text-neutral-600">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-neutral-700 uppercase mb-1">Tên gói Combo *</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => handleNameChange(e.target.value)}
                    placeholder="Combo Phòng Tắm Luxury Gold"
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
                <label className="block font-bold text-neutral-700 uppercase mb-1">Mô tả tóm tắt gói combo</label>
                <textarea
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Bao gồm trọn bộ bồn cầu, vòi chậu, sen tắm mạ vàng..."
                  className="w-full border border-neutral-200 rounded p-2.5 text-xs focus:outline-none focus:border-accent resize-none"
                ></textarea>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block font-bold text-neutral-700 uppercase mb-1">Giá bán lẻ (đ) *</label>
                  <input
                    type="number"
                    required
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    className="w-full border border-neutral-200 rounded p-2.5 text-xs focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-bold text-neutral-700 uppercase mb-1">Giá Combo ưu đãi (đ)</label>
                  <input
                    type="number"
                    value={salePrice}
                    onChange={(e) => setSalePrice(e.target.value)}
                    placeholder="Bỏ trống nếu không ưu đãi"
                    className="w-full border border-neutral-200 rounded p-2.5 text-xs focus:outline-none"
                  />
                </div>
                <div className="flex flex-col justify-end">
                  <label className="flex items-center gap-2 cursor-pointer py-3 select-none">
                    <input type="checkbox" checked={isActive} onChange={(e) => setIsActive(e.target.checked)} className="rounded" />
                    <span className="font-bold text-neutral-700 uppercase">Hoạt động hiển thị</span>
                  </label>
                </div>
              </div>

              <ImageUpload
                value={imageUrl}
                onChange={setImageUrl}
                folder="combos"
                label="Đường dẫn hình ảnh đại diện gói"
                maxSizeMB={3}
                aspectRatio="square"
              />

              {/* Binding Products checklists */}
              <div className="flex flex-col gap-2 border-t border-neutral-100 pt-4">
                <span className="font-bold text-neutral-700 uppercase pb-1">
                  Chọn các sản phẩm thuộc gói Combo
                </span>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2 max-h-48 overflow-y-auto border border-neutral-200 rounded p-3 bg-neutral-50/50">
                  {products.map((p) => {
                    const isChecked = selectedProductIds.includes(p.id);
                    return (
                      <label
                        key={p.id}
                        onClick={() => toggleProductSelect(p.id)}
                        className={`flex items-center gap-3 p-2 rounded-lg border cursor-pointer select-none transition-colors ${
                          isChecked ? 'bg-accent/10 border-accent/30 text-neutral-800' : 'bg-white border-neutral-100 hover:bg-neutral-50 text-neutral-600'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => {}} // handled by click
                          className="rounded text-accent focus:ring-accent"
                        />
                        <div className="flex flex-col">
                          <span className="font-bold text-[11px] leading-tight line-clamp-1">{p.name}</span>
                          <span className="text-[9px] text-neutral-400 font-mono">{p.sku} | {p.brand}</span>
                        </div>
                      </label>
                    );
                  })}
                </div>
              </div>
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
                {submitting ? 'Đang lưu...' : 'Lưu gói Combo'}
              </button>
            </footer>
          </div>
        </div>
      )}

      {/* Delete confirmation dialog */}
      {isDeleteOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/60 backdrop-blur-xs" onClick={() => setIsDeleteOpen(false)}></div>
          <div className="relative w-full max-w-sm bg-white rounded-xl shadow-2xl p-6 text-center z-10 animate-in zoom-in-95 duration-200">
            <h3 className="text-sm font-bold text-neutral-800 uppercase tracking-wide mb-2">Xác nhận xóa combo</h3>
            <p className="text-[11px] text-neutral-500 leading-relaxed mb-6">
              Bạn có chắc chắn muốn xóa gói combo này? Hành động này sẽ xóa vĩnh viễn và không thể khôi phục.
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
