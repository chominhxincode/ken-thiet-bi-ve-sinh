'use client';

import React, { useState, useMemo } from 'react';
import { useWebsite } from '@/context/WebsiteContext';
import { Bath, Plus, Edit, Trash2, X, Save, Search, Settings, ShieldAlert, Sparkles, Star, Maximize2 } from 'lucide-react';
import confetti from 'canvas-confetti';
import ImageUpload from '@/app/admin/components/ImageUpload';

export default function ProductCMSPage() {
  const { products, categories, refreshData, isLoading } = useWebsite();

  // Filter States
  const [searchQuery, setSearchQuery] = useState('');
  const [filterCategory, setFilterCategory] = useState('');

  // Dialog States
  const [isOpen, setIsOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [deleteTargetId, setDeleteTargetId] = useState('');

  // Active form tab
  const [activeTab, setActiveTab] = useState<'basic' | 'attributes' | 'specs' | 'seo'>('basic');

  // Form State
  const [prodId, setProdId] = useState('');
  const [name, setName] = useState('');
  const [slug, setSlug] = useState('');
  const [sku, setSku] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [brand, setBrand] = useState('');
  const [price, setPrice] = useState('0');
  const [salePrice, setSalePrice] = useState('');
  const [isInStock, setIsInStock] = useState(true);

  const [material, setMaterial] = useState('');
  const [color, setColor] = useState('');
  const [dimensions, setDimensions] = useState('');
  const [style, setStyle] = useState('');
  const [technology, setTechnology] = useState('');
  const [origin, setOrigin] = useState('');
  const [warranty, setWarranty] = useState('');

  const [shortDescription, setShortDescription] = useState('');
  const [description, setDescription] = useState('');
  
  // Specs form state (Array of { key, val })
  const [specsRows, setSpecsRows] = useState<{ key: string; val: string }[]>([]);

  // Images state (Array of string URLs)
  const [imageUrls, setImageUrls] = useState<string[]>([]);
  const [newImageUrl, setNewImageUrl] = useState('');

  // Flags
  const [isActive, setIsActive] = useState(true);
  const [isFeatured, setIsFeatured] = useState(false);
  const [isBestSeller, setIsBestSeller] = useState(false);
  const [isPromotion, setIsPromotion] = useState(false);

  // SEO
  const [seoTitle, setSeoTitle] = useState('');
  const [seoDescription, setSeoDescription] = useState('');

  // Cover Image
  const [ogImage, setOgImage] = useState('');

  // Drag and drop sorting
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);

  // Fullscreen Lightbox
  const [lightboxUrl, setLightboxUrl] = useState<string | null>(null);

  // Toast
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleDragStart = (e: React.DragEvent, index: number) => {
    setDraggedIndex(index);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e: React.DragEvent, index: number) => {
    e.preventDefault();
    if (draggedIndex === null || draggedIndex === index) return;
    
    const items = [...imageUrls];
    const draggedItem = items[draggedIndex];
    items.splice(draggedIndex, 1);
    items.splice(index, 0, draggedItem);
    
    setDraggedIndex(index);
    setImageUrls(items);
  };

  const handleDragEnd = () => {
    setDraggedIndex(null);
  };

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

  // Specs helpers
  const addSpecRow = () => {
    setSpecsRows([...specsRows, { key: '', val: '' }]);
  };
  const removeSpecRow = (idx: number) => {
    setSpecsRows(specsRows.filter((_, i) => i !== idx));
  };
  const updateSpecRow = (idx: number, field: 'key' | 'val', val: string) => {
    const updated = [...specsRows];
    updated[idx][field] = val;
    setSpecsRows(updated);
  };

  // Image Url list helpers
  const addImageUrl = () => {
    if (newImageUrl.trim()) {
      setImageUrls([...imageUrls, newImageUrl.trim()]);
      setNewImageUrl('');
    }
  };
  const removeImageUrl = (idx: number) => {
    setImageUrls(imageUrls.filter((_, i) => i !== idx));
  };

  const openForm = (p?: any) => {
    setActiveTab('basic');
    if (p) {
      setProdId(p.id);
      setName(p.name);
      setSlug(p.slug);
      setSku(p.sku || '');
      setCategoryId(p.category_id || '');
      setBrand(p.brand || '');
      setPrice(p.price.toString());
      setSalePrice(p.sale_price ? p.sale_price.toString() : '');
      setIsInStock(p.is_in_stock);

      setMaterial(p.material || '');
      setColor(p.color || '');
      setDimensions(p.dimensions || '');
      setStyle(p.style || '');
      setTechnology(p.technology || '');
      setOrigin(p.origin || '');
      setWarranty(p.warranty || '');

      setShortDescription(p.short_description || '');
      setDescription(p.description || '');

      // Parse specs
      const parsedSpecs = p.specifications
        ? Object.entries(p.specifications).map(([key, val]) => ({ key, val: val as string }))
        : [];
      setSpecsRows(parsedSpecs);

      setImageUrls(p.images || []);
      setNewImageUrl('');
      setOgImage(p.og_image || '');

      setIsActive(p.is_active);
      setIsFeatured(p.is_featured);
      setIsBestSeller(p.is_best_seller);
      setIsPromotion(p.is_promotion);

      setSeoTitle(p.seo_title || '');
      setSeoDescription(p.seo_description || '');
    } else {
      setProdId('');
      setName('');
      setSlug('');
      setSku('SKU-' + Date.now().toString().slice(-6));
      setCategoryId(categories[0]?.id || '');
      setBrand('');
      setPrice('0');
      setSalePrice('');
      setIsInStock(true);

      setMaterial('');
      setColor('');
      setDimensions('');
      setStyle('');
      setTechnology('');
      setOrigin('');
      setWarranty('');

      setShortDescription('');
      setDescription('');
      setSpecsRows([
        { key: 'Kích thước', val: '' },
        { key: 'Chất liệu', val: '' },
        { key: 'Công nghệ', val: '' },
      ]);
      setImageUrls([]);
      setNewImageUrl('');
      setOgImage('');

      setIsActive(true);
      setIsFeatured(false);
      setIsBestSeller(false);
      setIsPromotion(false);

      setSeoTitle('');
      setSeoDescription('');
    }
    setIsOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    setSubmitting(true);

    // Convert specsRows back to JSON specs
    const specsJson: Record<string, string> = {};
    specsRows.forEach((row) => {
      if (row.key.trim()) {
        specsJson[row.key.trim()] = row.val.trim();
      }
    });

    try {
      const { dataService } = await import('@/services/dataService');
      await dataService.saveProduct({
        id: prodId || undefined,
        name,
        slug,
        sku,
        category_id: categoryId || "",
        brand,
        price: Number(price) || 0,
        sale_price: salePrice ? Number(salePrice) : null,
        is_in_stock: isInStock,
        material,
        color,
        dimensions,
        style,
        technology,
        origin,
        warranty,
        short_description: shortDescription,
        description,
        specifications: specsJson,
        images: imageUrls,
        is_active: isActive,
        is_featured: isFeatured,
        is_best_seller: isBestSeller,
        is_promotion: isPromotion,
        seo_title: seoTitle || name,
        seo_description: seoDescription,
        og_image: ogImage || imageUrls[0] || '',
      });

      confetti({ particleCount: 50, spread: 60, origin: { y: 0.8 } });
      showToast('Đã lưu ảnh vào database');
      setIsOpen(false);
      await refreshData();
    } catch (err) {
      console.error(err);
      showToast('Có lỗi xảy ra khi lưu sản phẩm.', 'error');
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
      const res = await dataService.deleteProduct(deleteTargetId);
      if (res) {
        showToast('Xóa sản phẩm thành công!');
        await refreshData();
      } else {
        showToast('Không thể xóa sản phẩm, vui lòng thử lại.', 'error');
      }
    } catch (err) {
      console.error(err);
      showToast('Có lỗi xảy ra khi xóa sản phẩm.', 'error');
    } finally {
      setIsDeleteOpen(false);
      setDeleteTargetId('');
    }
  };

  // Filtering list for Admin table view
  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const mName = p.name.toLowerCase().includes(q);
        const mSku = p.sku.toLowerCase().includes(q);
        const mBrand = p.brand.toLowerCase().includes(q);
        if (!mName && !mSku && !mBrand) return false;
      }
      if (filterCategory && p.category_id !== filterCategory) return false;
      return true;
    });
  }, [products, searchQuery, filterCategory]);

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

      {/* Header bar */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white border border-neutral-200 p-4 rounded-xl shadow-2xs">
        <div className="flex flex-col gap-0.5">
          <span className="text-xs text-neutral-400 font-bold uppercase tracking-wide">Quản lý kho hàng</span>
          <h1 className="text-md font-extrabold text-neutral-800 uppercase">Sản phẩm lẻ</h1>
        </div>
        <button
          onClick={() => openForm()}
          className="px-4 py-2.5 bg-accent hover:bg-accent-dark text-white font-bold text-xs uppercase tracking-wider rounded-md transition-colors flex items-center gap-1.5 cursor-pointer shadow-sm"
        >
          <Plus size={14} /> Thêm sản phẩm mới
        </button>
      </div>

      {/* Filters & Search */}
      <div className="bg-white border border-neutral-200 rounded-xl p-4 flex flex-col sm:flex-row gap-4 shadow-2xs">
        <div className="relative flex-grow">
          <input
            type="text"
            placeholder="Tìm theo tên sản phẩm, SKU hoặc thương hiệu..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 border border-neutral-200 rounded-md text-xs focus:outline-none focus:border-accent"
          />
          <Search size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400" />
        </div>
        <select
          value={filterCategory}
          onChange={(e) => setFilterCategory(e.target.value)}
          className="border border-neutral-200 rounded-md px-3 py-2 text-xs bg-white focus:outline-none w-full sm:w-56"
        >
          <option value="">Tất cả danh mục</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>{c.name}</option>
          ))}
        </select>
      </div>

      {/* Products table */}
      <div className="bg-white border border-neutral-200 rounded-xl overflow-hidden shadow-2xs">
        {filteredProducts.length > 0 ? (
          <div className="overflow-x-auto no-scrollbar">
            <table className="w-full text-xs text-left border-collapse">
              <thead>
                <tr className="border-b border-neutral-200 bg-neutral-50/50 text-neutral-400 font-extrabold uppercase">
                  <th className="py-3 px-6 w-16">Hình</th>
                  <th className="py-3 px-6">Tên sản phẩm</th>
                  <th className="py-3 px-6">SKU / Mã</th>
                  <th className="py-3 px-6">Thương hiệu</th>
                  <th className="py-3 px-6">Giá niêm yết / Bán lẻ</th>
                  <th className="py-3 px-6">Danh mục</th>
                  <th className="py-3 px-6">Tình trạng</th>
                  <th className="py-3 px-6 w-28 text-right">Thao tác</th>
                </tr>
              </thead>
              <tbody>
                {filteredProducts.map((p) => (
                  <tr key={p.id} className="border-b border-neutral-100 hover:bg-neutral-50/30">
                    <td className="py-3 px-6">
                      <div className="w-10 h-10 rounded-md overflow-hidden bg-neutral-100 border border-neutral-200 flex items-center justify-center shrink-0">
                        {p.images && p.images.length > 0 ? (
                          <img src={p.images[0]} alt={p.name} className="w-full h-full object-cover" />
                        ) : (
                          <span className="text-[10px] text-neutral-400 font-bold">N/A</span>
                        )}
                      </div>
                    </td>
                    <td className="py-3 px-6">
                      <div className="flex flex-col gap-0.5">
                        <span className="font-bold text-neutral-800 line-clamp-1">{p.name}</span>
                        <div className="flex gap-2">
                          {p.is_featured && <span className="text-[8px] bg-accent/25 text-accent font-bold px-1 rounded">Nổi bật</span>}
                          {p.is_promotion && <span className="text-[8px] bg-red-100 text-red-600 font-bold px-1 rounded">Khuyến mãi</span>}
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-6 font-semibold text-neutral-600 font-mono text-[11px]">{p.sku}</td>
                    <td className="py-3 px-6 text-neutral-600 font-bold">{p.brand || '---'}</td>
                    <td className="py-3 px-6">
                      <div className="flex flex-col">
                        {p.sale_price ? (
                          <>
                            <span className="font-bold text-neutral-800">{p.sale_price.toLocaleString('vi-VN')}đ</span>
                            <span className="text-[10px] text-neutral-400 line-through">{p.price.toLocaleString('vi-VN')}đ</span>
                          </>
                        ) : (
                          <span className="font-bold text-neutral-800">{p.price > 0 ? `${p.price.toLocaleString('vi-VN')}đ` : 'Liên hệ'}</span>
                        )}
                      </div>
                    </td>
                    <td className="py-3 px-6 text-neutral-500 font-semibold">
                      {categories.find((c) => c.id === p.category_id)?.name || 'Chưa phân loại'}
                    </td>
                    <td className="py-3 px-6">
                      <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase ${
                        p.is_in_stock ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
                      }`}>
                        {p.is_in_stock ? 'Còn hàng' : 'Hết hàng'}
                      </span>
                    </td>
                    <td className="py-3 px-6 text-right">
                      <div className="flex justify-end gap-1.5">
                        <button
                          onClick={() => openForm(p)}
                          className="p-1.5 text-neutral-500 hover:text-accent rounded-md hover:bg-neutral-50 min-h-[36px] min-w-[36px] flex items-center justify-center cursor-pointer"
                          title="Sửa sản phẩm"
                        >
                          <Edit size={14} />
                        </button>
                        <button
                          onClick={() => triggerDelete(p.id)}
                          className="p-1.5 text-neutral-400 hover:text-rose-600 rounded-md hover:bg-rose-50 min-h-[36px] min-w-[36px] flex items-center justify-center cursor-pointer"
                          title="Xóa sản phẩm"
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
            <Bath size={36} className="text-neutral-300 animate-bounce" />
            <p className="text-xs text-neutral-400">Không tìm thấy sản phẩm nào khớp bộ lọc.</p>
          </div>
        )}
      </div>

      {/* Large Scrollable Dialog for Product editing */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/60 backdrop-blur-xs" onClick={() => setIsOpen(false)}></div>
          <div className="relative w-full max-w-3xl h-[90vh] bg-white rounded-xl shadow-2xl flex flex-col z-10 animate-in zoom-in-95 duration-200">
            <header className="px-6 py-4 border-b border-neutral-100 flex justify-between items-center shrink-0">
              <h3 className="text-sm font-bold text-primary uppercase tracking-wide">
                {prodId ? 'Chỉnh sửa sản phẩm vệ sinh' : 'Tạo sản phẩm vệ sinh mới'}
              </h3>
              <button
                onClick={() => setIsOpen(false)}
                className="text-neutral-400 hover:text-accent p-1 rounded-full cursor-pointer"
              >
                <X size={18} />
              </button>
            </header>

            {/* Modal Tabs navigation */}
            <div className="flex border-b border-neutral-100 px-6 shrink-0 bg-neutral-50/50 select-none">
              {(['basic', 'attributes', 'specs', 'seo'] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-3 text-[11px] font-bold uppercase tracking-wider border-b-2 transition-colors cursor-pointer ${
                    activeTab === tab
                      ? 'border-accent text-accent'
                      : 'border-transparent text-neutral-500 hover:text-neutral-800'
                  }`}
                >
                  {tab === 'basic' ? 'Cơ bản' : tab === 'attributes' ? 'Đặc tính cao cấp' : tab === 'specs' ? 'Thông số & Mô tả' : 'Hình ảnh & SEO'}
                </button>
              ))}
            </div>

            {/* Modal Body (Scrollable form) */}
            <form onSubmit={handleSave} className="flex-grow overflow-y-auto p-6 flex flex-col gap-6 text-xs text-neutral-600">
              {/* Tab: Basic Info */}
              {activeTab === 'basic' && (
                <div className="flex flex-col gap-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-bold text-neutral-700 uppercase mb-1">Tên sản phẩm *</label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => handleNameChange(e.target.value)}
                        placeholder="Bồn cầu thông minh TOTO Royal"
                        className="w-full border border-neutral-200 rounded p-2 text-xs focus:outline-none focus:border-accent font-semibold text-neutral-800"
                      />
                    </div>
                    <div>
                      <label className="block font-bold text-neutral-700 uppercase mb-1">Đường dẫn SEO (Slug) *</label>
                      <input
                        type="text"
                        required
                        value={slug}
                        onChange={(e) => setSlug(e.target.value)}
                        placeholder="bon-cau-thong-minh-toto-royal"
                        className="w-full border border-neutral-200 rounded p-2 text-xs font-mono focus:outline-none focus:border-accent"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block font-bold text-neutral-700 uppercase mb-1">SKU / Mã sản phẩm *</label>
                      <input
                        type="text"
                        required
                        value={sku}
                        onChange={(e) => setSku(e.target.value)}
                        className="w-full border border-neutral-200 rounded p-2 text-xs focus:outline-none focus:border-accent"
                      />
                    </div>
                    <div>
                      <label className="block font-bold text-neutral-700 uppercase mb-1">Danh mục sản phẩm</label>
                      <select
                        value={categoryId}
                        onChange={(e) => setCategoryId(e.target.value)}
                        className="w-full border border-neutral-200 rounded p-2 text-xs bg-white focus:outline-none"
                      >
                        <option value="">Chưa chọn</option>
                        {categories.map((c) => (
                          <option key={c.id} value={c.id}>{c.name}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block font-bold text-neutral-700 uppercase mb-1">Thương hiệu</label>
                      <input
                        type="text"
                        value={brand}
                        onChange={(e) => setBrand(e.target.value)}
                        placeholder="TOTO, Inax, Grohe..."
                        className="w-full border border-neutral-200 rounded p-2 text-xs focus:outline-none focus:border-accent"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block font-bold text-neutral-700 uppercase mb-1">Giá bán niêm yết (đ) *</label>
                      <input
                        type="number"
                        required
                        value={price}
                        onChange={(e) => setPrice(e.target.value)}
                        className="w-full border border-neutral-200 rounded p-2 text-xs focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block font-bold text-neutral-700 uppercase mb-1">Giá khuyến mãi (nếu có)</label>
                      <input
                        type="number"
                        value={salePrice}
                        onChange={(e) => setSalePrice(e.target.value)}
                        placeholder="Bỏ trống nếu không sale"
                        className="w-full border border-neutral-200 rounded p-2 text-xs focus:outline-none"
                      />
                    </div>
                    <div className="flex flex-col justify-end">
                      <label className="flex items-center gap-2 cursor-pointer select-none py-2.5">
                        <input
                          type="checkbox"
                          checked={isInStock}
                          onChange={(e) => setIsInStock(e.target.checked)}
                          className="rounded accent-accent"
                        />
                        <span className="font-bold text-neutral-700 uppercase">Sản phẩm còn hàng</span>
                      </label>
                    </div>
                  </div>

                  {/* Highlights section */}
                  <div className="border border-neutral-100 rounded-xl p-4 bg-neutral-50/50 flex flex-col gap-3 mt-2">
                    <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest">Thiết lập nhãn/cờ</span>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <label className="flex items-center gap-2 cursor-pointer select-none">
                        <input type="checkbox" checked={isActive} onChange={(e) => setIsActive(e.target.checked)} className="rounded" />
                        <span>Kích hoạt hiển thị</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer select-none">
                        <input type="checkbox" checked={isFeatured} onChange={(e) => setIsFeatured(e.target.checked)} className="rounded" />
                        <span>Đánh dấu nổi bật</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer select-none">
                        <input type="checkbox" checked={isBestSeller} onChange={(e) => setIsBestSeller(e.target.checked)} className="rounded" />
                        <span>Sản phẩm bán chạy</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer select-none">
                        <input type="checkbox" checked={isPromotion} onChange={(e) => setIsPromotion(e.target.checked)} className="rounded" />
                        <span>Sản phẩm khuyến mãi</span>
                      </label>
                    </div>
                  </div>
                </div>
              )}

              {/* Tab: Attributes */}
              {activeTab === 'attributes' && (
                <div className="flex flex-col gap-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-bold text-neutral-700 uppercase mb-1">Chất liệu cao cấp</label>
                      <input
                        type="text"
                        value={material}
                        onChange={(e) => setMaterial(e.target.value)}
                        placeholder="Sứ nung nén, men Aqua Ceramic, Đồng thau..."
                        className="w-full border border-neutral-200 rounded p-2 text-xs focus:outline-none focus:border-accent"
                      />
                    </div>
                    <div>
                      <label className="block font-bold text-neutral-700 uppercase mb-1">Màu sắc showroom</label>
                      <input
                        type="text"
                        value={color}
                        onChange={(e) => setColor(e.target.value)}
                        placeholder="Trắng tuyết, Đen nhám, Vàng Gold bóng..."
                        className="w-full border border-neutral-200 rounded p-2 text-xs focus:outline-none focus:border-accent"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block font-bold text-neutral-700 uppercase mb-1">Kích thước (D x R x C)</label>
                      <input
                        type="text"
                        value={dimensions}
                        onChange={(e) => setDimensions(e.target.value)}
                        placeholder="720 x 410 x 540 mm"
                        className="w-full border border-neutral-200 rounded p-2 text-xs focus:outline-none focus:border-accent"
                      />
                    </div>
                    <div>
                      <label className="block font-bold text-neutral-700 uppercase mb-1">Kiểu dáng / Phong cách</label>
                      <input
                        type="text"
                        value={style}
                        onChange={(e) => setStyle(e.target.value)}
                        placeholder="Tối giản Minimalism, Cổ điển Hoàng Gia..."
                        className="w-full border border-neutral-200 rounded p-2 text-xs focus:outline-none focus:border-accent"
                      />
                    </div>
                    <div>
                      <label className="block font-bold text-neutral-700 uppercase mb-1">Xuất xứ sản phẩm</label>
                      <input
                        type="text"
                        value={origin}
                        onChange={(e) => setOrigin(e.target.value)}
                        placeholder="Nhật Bản, Đức, Italy, Việt Nam..."
                        className="w-full border border-neutral-200 rounded p-2 text-xs focus:outline-none focus:border-accent"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-bold text-neutral-700 uppercase mb-1">Công nghệ đột phá</label>
                      <input
                        type="text"
                        value={technology}
                        onChange={(e) => setTechnology(e.target.value)}
                        placeholder="Xả xoáy Tornado, Mạ chân không PVD..."
                        className="w-full border border-neutral-200 rounded p-2 text-xs focus:outline-none focus:border-accent"
                      />
                    </div>
                    <div>
                      <label className="block font-bold text-neutral-700 uppercase mb-1">Chế độ bảo hành chính hãng</label>
                      <input
                        type="text"
                        value={warranty}
                        onChange={(e) => setWarranty(e.target.value)}
                        placeholder="10 năm phần sứ, 3 năm điện tử..."
                        className="w-full border border-neutral-200 rounded p-2 text-xs focus:outline-none focus:border-accent"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Tab: Descriptions & specs builder */}
              {activeTab === 'specs' && (
                <div className="flex flex-col gap-5">
                  <div>
                    <label className="block font-bold text-neutral-700 uppercase mb-1">Mô tả ngắn (Hiển thị đầu trang)</label>
                    <textarea
                      rows={2}
                      value={shortDescription}
                      onChange={(e) => setShortDescription(e.target.value)}
                      placeholder="Mô tả tóm tắt tính năng nổi bật của sản phẩm..."
                      className="w-full border border-neutral-200 rounded p-2 text-xs focus:outline-none focus:border-accent resize-none"
                    ></textarea>
                  </div>

                  <div>
                    <label className="block font-bold text-neutral-700 uppercase mb-1">Mô tả chi tiết bài viết (Hỗ trợ Markdown) *</label>
                    <textarea
                      rows={6}
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      placeholder="## Giới thiệu tính năng\n* Vòi rửa cảm biến thông minh tự động...\n* Men tự rửa CeFiONtect..."
                      className="w-full border border-neutral-200 rounded p-2 text-xs font-mono focus:outline-none focus:border-accent"
                    ></textarea>
                  </div>

                  {/* Dynamic Specs forms */}
                  <div className="flex flex-col gap-2">
                    <div className="flex justify-between items-center border-b border-neutral-100 pb-2">
                      <span className="font-bold text-neutral-700 uppercase">Thông số kỹ thuật dạng danh sách</span>
                      <button
                        type="button"
                        onClick={addSpecRow}
                        className="text-[10px] text-accent font-bold uppercase hover:underline flex items-center gap-0.5 cursor-pointer"
                      >
                        + Thêm dòng thông số
                      </button>
                    </div>

                    <div className="flex flex-col gap-2.5 max-h-48 overflow-y-auto pr-2">
                      {specsRows.map((row, idx) => (
                        <div key={idx} className="flex gap-2 items-center">
                          <input
                            type="text"
                            required
                            placeholder="Tên thông số (Ví dụ: Áp lực nước)"
                            value={row.key}
                            onChange={(e) => updateSpecRow(idx, 'key', e.target.value)}
                            className="w-2/5 border border-neutral-200 rounded p-1.5 text-[11px] focus:outline-none"
                          />
                          <input
                            type="text"
                            required
                            placeholder="Giá trị (Ví dụ: 0.07-0.75 MPa)"
                            value={row.val}
                            onChange={(e) => updateSpecRow(idx, 'val', e.target.value)}
                            className="w-3/5 border border-neutral-200 rounded p-1.5 text-[11px] focus:outline-none"
                          />
                          <button
                            type="button"
                            onClick={() => removeSpecRow(idx)}
                            className="text-red-500 hover:text-red-700 p-1 cursor-pointer"
                          >
                            <X size={14} />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Tab: Images & SEO */}
              {activeTab === 'seo' && (
                <div className="flex flex-col gap-5">
                  {/* Images & Cover Manager */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {/* Cover Image Upload */}
                    <div className="md:col-span-1 border border-neutral-100 rounded-xl p-4 bg-neutral-50/50 flex flex-col gap-3">
                      <label className="block font-bold text-neutral-700 uppercase">Ảnh bìa đại diện (Cover)</label>
                      <ImageUpload
                        value={ogImage}
                        onChange={setOgImage}
                        folder="products"
                        aspectRatio="square"
                        maxSizeMB={5}
                      />
                      <span className="text-[10px] text-neutral-400 leading-normal">
                        Đây là ảnh đại diện của sản phẩm, xuất hiện ở danh sách sản phẩm ngoài trang chủ/danh mục và SEO.
                      </span>
                    </div>

                    {/* Secondary Images List */}
                    <div className="md:col-span-2 border border-neutral-100 rounded-xl p-4 bg-neutral-50/50 flex flex-col gap-3">
                      <div className="flex justify-between items-center border-b border-neutral-100 pb-2">
                        <label className="block font-bold text-neutral-700 uppercase">Danh sách ảnh phụ chi tiết ({imageUrls.length})</label>
                        <span className="text-[10px] text-neutral-400 font-semibold italic">Kéo thả các ô để sắp xếp hiển thị</span>
                      </div>

                      {imageUrls.length > 0 ? (
                        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-3 max-h-[200px] overflow-y-auto pr-1">
                          {imageUrls.map((url, idx) => (
                            <div
                              key={idx}
                              draggable
                              onDragStart={(e) => handleDragStart(e, idx)}
                              onDragOver={(e) => handleDragOver(e, idx)}
                              onDragEnd={handleDragEnd}
                              className={`relative aspect-square border border-neutral-200 rounded-lg overflow-hidden group bg-white cursor-grab active:cursor-grabbing hover:border-accent hover:shadow-xs transition-all ${
                                draggedIndex === idx ? 'ring-2 ring-accent opacity-50' : ''
                              }`}
                            >
                              <img src={url} alt={`preview ${idx}`} className="w-full h-full object-cover select-none" />
                              
                              {/* Hover Actions */}
                              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-1.5 z-10">
                                <button
                                  type="button"
                                  onClick={() => setLightboxUrl(url)}
                                  className="p-1 bg-white/20 hover:bg-white/40 text-white rounded transition-colors"
                                  title="Xem ảnh lớn"
                                >
                                  <Maximize2 size={10} />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setOgImage(url)}
                                  className={`p-1 rounded transition-colors ${
                                    ogImage === url ? 'bg-amber-500 text-white' : 'bg-white/20 hover:bg-white/40 text-white'
                                  }`}
                                  title="Đặt làm ảnh đại diện"
                                >
                                  <Star size={10} fill={ogImage === url ? 'currentColor' : 'none'} />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => removeImageUrl(idx)}
                                  className="p-1 bg-rose-600/80 hover:bg-rose-600 text-white rounded transition-colors"
                                  title="Xóa ảnh"
                                >
                                  <Trash2 size={10} />
                                </button>
                              </div>

                              {ogImage === url && (
                                <span className="absolute top-1 left-1 bg-amber-500 text-white rounded-full p-0.5 shadow-sm z-20">
                                  <Star size={8} fill="currentColor" />
                                </span>
                              )}
                              <span className="absolute bottom-1 right-1 bg-neutral-900/60 text-white text-[8px] px-1 rounded z-20">
                                #{idx + 1}
                              </span>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <p className="text-[11px] text-neutral-400 italic py-4 text-center">Chưa có ảnh phụ nào. Tải ảnh mới ở bên dưới.</p>
                      )}

                      {/* Add secondary images */}
                      <div className="border-t border-neutral-100 pt-3 mt-1 flex flex-col gap-2">
                        <div className="flex gap-2">
                          <input
                            type="text"
                            placeholder="Dán đường dẫn ảnh phụ nâng cao..."
                            value={newImageUrl}
                            onChange={(e) => setNewImageUrl(e.target.value)}
                            className="flex-grow border border-neutral-200 rounded p-2 text-xs focus:outline-none focus:border-accent"
                          />
                          <button
                            type="button"
                            onClick={addImageUrl}
                            className="px-4 py-2 bg-neutral-900 text-white font-bold text-xs uppercase rounded hover:bg-accent cursor-pointer animate-none"
                          >
                            Thêm
                          </button>
                        </div>
                        <ImageUpload
                          value=""
                          onChange={(url) => {
                            if (url) {
                              setImageUrls([...imageUrls, url]);
                              if (!ogImage) {
                                setOgImage(url);
                              }
                            }
                          }}
                          folder="products"
                          maxSizeMB={5}
                        />
                      </div>
                    </div>
                  </div>

                  {/* SEO Configuration */}
                  <div className="flex flex-col gap-3.5 border-t border-neutral-100 pt-4">
                    <span className="font-bold text-neutral-700 uppercase flex items-center gap-1">
                      <Sparkles size={14} className="text-accent" /> Cấu hình thẻ SEO
                    </span>
                    <div>
                      <label className="block text-[10px] font-bold text-neutral-500 uppercase mb-1">SEO Meta Title</label>
                      <input
                        type="text"
                        value={seoTitle}
                        onChange={(e) => setSeoTitle(e.target.value)}
                        placeholder="Tiêu đề hiển thị trên Google tab"
                        className="w-full border border-neutral-200 rounded p-2 text-xs focus:outline-none focus:border-accent"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-neutral-500 uppercase mb-1">SEO Meta Description</label>
                      <textarea
                        rows={2}
                        value={seoDescription}
                        onChange={(e) => setSeoDescription(e.target.value)}
                        placeholder="Mô tả tóm tắt nội dung khi tìm kiếm trên Google..."
                        className="w-full border border-neutral-200 rounded p-2 text-xs focus:outline-none focus:border-accent resize-none"
                      ></textarea>
                    </div>
                  </div>
                </div>
              )}
            </form>

            <footer className="px-6 py-4 border-t border-neutral-100 flex justify-between items-center shrink-0 bg-neutral-50/50">
              <span className="text-[10px] text-neutral-400 font-semibold italic">Lưu ý: Bấm lưu để đồng bộ tất cả các tab</span>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="px-5 py-2.5 border border-neutral-200 hover:bg-neutral-50 text-neutral-600 font-bold uppercase rounded cursor-pointer"
                >
                  Đóng
                </button>
                <button
                  type="button"
                  disabled={submitting}
                  onClick={handleSave}
                  className="px-5 py-2.5 bg-neutral-900 hover:bg-accent text-white font-bold uppercase rounded transition-colors flex items-center gap-1.5 cursor-pointer shadow-sm"
                >
                  <Save size={14} />
                  {submitting ? 'Đang lưu...' : 'Lưu lại sản phẩm'}
                </button>
              </div>
            </footer>
          </div>
        </div>
      )}

      {/* Delete confirmation popup */}
      {isDeleteOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/60 backdrop-blur-xs" onClick={() => setIsDeleteOpen(false)}></div>
          <div className="relative w-full max-w-sm bg-white rounded-xl shadow-2xl p-6 text-center z-10 animate-in zoom-in-95 duration-200">
            <h3 className="text-sm font-bold text-neutral-800 uppercase tracking-wide mb-2">Xác nhận xóa sản phẩm</h3>
            <p className="text-[11px] text-neutral-500 leading-relaxed mb-6">
              Bạn có chắc chắn muốn xóa sản phẩm này? Hành động này sẽ xóa vĩnh viễn và không thể khôi phục.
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

      {/* Fullscreen Lightbox Preview */}
      {lightboxUrl && (
        <div className="fixed inset-0 z-[9999] bg-black/90 flex items-center justify-center p-4">
          <button
            onClick={() => setLightboxUrl(null)}
            className="absolute top-6 right-6 text-white/70 hover:text-white bg-white/10 hover:bg-white/20 p-2.5 rounded-full backdrop-blur-md transition-all cursor-pointer hover:scale-105"
            title="Đóng xem thử"
          >
            <X size={24} />
          </button>
          <div className="relative max-w-5xl max-h-[85vh] overflow-hidden flex items-center justify-center animate-in zoom-in-95 duration-200">
            <img
              src={lightboxUrl}
              alt="Fullscreen Preview"
              className="max-w-full max-h-[85vh] object-contain rounded-lg shadow-2xl"
            />
          </div>
        </div>
      )}
    </div>
  );
}
