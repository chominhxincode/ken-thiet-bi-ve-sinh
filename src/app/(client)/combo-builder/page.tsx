'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { useWebsite } from '@/context/WebsiteContext';
import { Product } from '@/services/mockData';
import { Check, Phone, MessageSquare, Trash2, ShieldCheck, ShoppingCart, Eye, X, ChevronRight } from 'lucide-react';

export default function ComboBuilderPage() {
  const { products, categories, settings, setIsQuoteOpen, setQuoteMessage } = useWebsite();
  
  // Track selected product per category
  // Key: category_id, Value: Product
  const [selectedProducts, setSelectedProducts] = useState<Record<string, Product>>({});
  const [activeCategoryId, setActiveCategoryId] = useState<string | null>(null);
  
  // Modal state for product detail gallery
  const [detailProduct, setDetailProduct] = useState<Product | null>(null);
  const [modalActiveImage, setModalActiveImage] = useState<string>('');

  // Focus categories for bathrooms (Bồn cầu, Chậu lavabo, Tủ lavabo, Gương LED, Sen cây, Vòi lavabo, Phụ kiện phòng tắm)
  const builderCategories = useMemo(() => {
    const targets = ['bon-cau', 'chau-lavabo', 'tu-lavabo', 'guong-led', 'sen-cay', 'voi-lavabo', 'phu-kien-phong-tam'];
    return categories
      .filter(c => targets.includes(c.slug))
      .sort((a, b) => {
        return targets.indexOf(a.slug) - targets.indexOf(b.slug);
      });
  }, [categories]);

  // Set default active category ID if not set
  const currentCategoryId = useMemo(() => {
    if (activeCategoryId) return activeCategoryId;
    return builderCategories[0]?.id || null;
  }, [activeCategoryId, builderCategories]);

  // Group products by category_id for easier lookup
  const productsByCategory = useMemo(() => {
    const groups: Record<string, Product[]> = {};
    products.forEach(p => {
      if (!groups[p.category_id]) {
        groups[p.category_id] = [];
      }
      groups[p.category_id].push(p);
    });
    return groups;
  }, [products]);

  // Products belonging to the active category
  const activeProducts = useMemo(() => {
    if (!currentCategoryId) return [];
    return productsByCategory[currentCategoryId] || [];
  }, [productsByCategory, currentCategoryId]);

  // Handle select product (Replaces product of the same category)
  const handleSelectProduct = (categoryId: string, product: Product) => {
    setSelectedProducts(prev => {
      const updated = { ...prev };
      if (updated[categoryId]?.id === product.id) {
        // Toggle selection off
        delete updated[categoryId];
      } else {
        // Select new (replaces existing since it keys by categoryId)
        updated[categoryId] = product;
      }
      return updated;
    });
  };

  // Clear selections
  const handleClearAll = () => {
    setSelectedProducts({});
  };

  // Selected products list
  const selectedList = useMemo(() => {
    return Object.values(selectedProducts);
  }, [selectedProducts]);

  // Count selected items
  const selectedCount = selectedList.length;

  // Math pricing
  const math = useMemo(() => {
    let originalTotal = 0;
    let finalTotal = 0;

    selectedList.forEach(p => {
      const price = p.sale_price !== null && p.sale_price > 0 ? p.sale_price : p.price;
      originalTotal += price;
    });

    // Progressive discount rate: 3 items => 5%, 5 items => 10%, 6+ items => 12%
    let discountRate = 0;
    if (selectedCount >= 6) {
      discountRate = 0.12;
    } else if (selectedCount >= 5) {
      discountRate = 0.10;
    } else if (selectedCount >= 3) {
      discountRate = 0.05;
    }

    const discountAmount = Math.round(originalTotal * discountRate);
    finalTotal = originalTotal - discountAmount;

    return {
      originalTotal,
      discountRate: Math.round(discountRate * 100),
      discountAmount,
      finalTotal
    };
  }, [selectedList, selectedCount]);

  // Launch Quote Modal
  const handleRequestQuote = () => {
    if (selectedCount === 0) return;
    
    // Construct message detailed list
    const itemsDescription = selectedList
      .map((p, idx) => `${idx + 1}. ${p.name} (${p.brand}) - Giá: ${(p.sale_price || p.price).toLocaleString('vi-VN')} đ`)
      .join('\n');
    
    const message = `Chào Showroom, tôi cần tư vấn báo giá trọn gói combo phòng tắm tự phối bao gồm:\n${itemsDescription}\n\nTổng giá trị dự kiến: ${math.finalTotal.toLocaleString('vi-VN')} đ (Đã áp dụng giảm giá combo ${math.discountRate}%). Xin liên hệ lại qua SĐT của tôi!`;

    setQuoteMessage(message);
    setIsQuoteOpen(true);
  };

  // Open Product Detail Modal
  const openDetailModal = (product: Product) => {
    setDetailProduct(product);
    if (product.images && product.images.length > 0) {
      setModalActiveImage(product.images[0]);
    } else {
      setModalActiveImage(product.og_image || '');
    }
  };

  // Toggle selection inside modal
  const handleToggleProductInModal = () => {
    if (!detailProduct) return;
    handleSelectProduct(detailProduct.category_id, detailProduct);
  };

  // Launch Quote Modal for single product from modal
  const handleSingleProductQuote = () => {
    if (!detailProduct) return;
    const price = detailProduct.sale_price !== null && detailProduct.sale_price > 0 ? detailProduct.sale_price : detailProduct.price;
    const message = `Chào Showroom, tôi cần tư vấn báo giá chi tiết sản phẩm: "${detailProduct.name}" (Thương hiệu: ${detailProduct.brand || 'CHÍNH HÃNG'}, Mã sản phẩm: ${detailProduct.sku}). Xin liên hệ lại qua SĐT của tôi!`;
    setQuoteMessage(message);
    setIsQuoteOpen(true);
    setDetailProduct(null); // Close modal
  };

  return (
    <div className="bg-showroom/10 min-h-screen pb-24 lg:pb-20 font-sans">
      {/* Banner */}
      <section className="bg-primary text-white py-12 md:py-16 border-b border-neutral-800 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-neutral-800 via-primary to-neutral-950 opacity-60"></div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 flex flex-col gap-3">
          <span className="text-accent text-xs font-bold tracking-[0.3em] uppercase flex items-center justify-center gap-1.5">
            <ShoppingCart size={14} className="text-accent" /> Phòng tắm thông minh
          </span>
          <h1 className="text-2xl md:text-4xl font-extrabold uppercase tracking-wide">
            Không Gian Phối Combo Tự Chọn
          </h1>
          <div className="w-16 h-0.5 bg-accent mx-auto my-1"></div>
          <p className="text-xs md:text-sm text-neutral-400 max-w-2xl mx-auto leading-relaxed">
            Lựa chọn các thiết bị vệ sinh phù hợp cho phòng tắm của bạn để thiết lập bộ sản phẩm hoàn chỉnh và nhận ưu đãi chiết khấu combo đặc biệt lên đến 12%.
          </p>
        </div>
      </section>

      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-4 mt-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* 1. Left Column: Categories List (Desktop only) */}
          <div className="hidden lg:block lg:col-span-3">
            <div className="flex flex-col gap-2 bg-white border border-neutral-100 rounded-2xl p-4 shadow-sm">
              <h3 className="text-xs font-bold text-neutral-400 uppercase tracking-widest px-3 mb-2">Hạng mục thiết bị</h3>
              {builderCategories.map(cat => {
                const isActive = currentCategoryId === cat.id;
                const isSelectedInCombo = !!selectedProducts[cat.id];
                return (
                  <button
                    key={cat.id}
                    onClick={() => setActiveCategoryId(cat.id)}
                    className={`w-full flex items-center justify-between p-3.5 rounded-xl text-left font-bold text-xs uppercase tracking-wider transition-all duration-300 ${
                      isActive
                        ? 'bg-neutral-900 text-accent shadow-md border-neutral-900'
                        : 'bg-showroom/25 hover:bg-neutral-100 text-primary border border-neutral-100/50'
                    }`}
                  >
                    <span className="truncate">{cat.name}</span>
                    {isSelectedInCombo ? (
                      <span className="flex h-2 w-2 relative shrink-0">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
                      </span>
                    ) : (
                      <span className="text-[10px] text-neutral-400 lowercase group-hover:text-accent select-none font-normal">chưa chọn</span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2. Center Column: Products of Selected Category (Takes 5 cols on desktop, full width on mobile) */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            
            {/* Mobile Tab Strip (Horizontal Scrollable Tabs) */}
            <div className="lg:hidden flex overflow-x-auto whitespace-nowrap scrollbar-none gap-2 border-b border-neutral-200 pb-3 mb-2 -mx-4 px-4">
              {builderCategories.map(cat => {
                const isActive = currentCategoryId === cat.id;
                const isSelectedInCombo = !!selectedProducts[cat.id];
                return (
                  <button
                    key={cat.id}
                    onClick={() => setActiveCategoryId(cat.id)}
                    className={`flex items-center gap-1.5 px-4 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 border ${
                      isActive
                        ? 'bg-neutral-900 border-neutral-900 text-accent shadow-sm'
                        : 'bg-white border-neutral-200 text-primary'
                    }`}
                  >
                    <span>{cat.name}</span>
                    {isSelectedInCombo && (
                      <span className="w-1.5 h-1.5 rounded-full bg-accent"></span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Category Header */}
            <div className="flex justify-between items-center border-b border-neutral-100 pb-3 hidden lg:flex">
              <div>
                <h2 className="text-base font-extrabold text-neutral-800 uppercase tracking-wide">
                  {builderCategories.find(c => c.id === currentCategoryId)?.name || 'Sản phẩm'}
                </h2>
                <p className="text-[10px] text-neutral-400">Chọn 1 thiết bị vệ sinh bên dưới để thêm vào bộ phối</p>
              </div>
            </div>

            {/* Products Grid */}
            {activeProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {activeProducts.map(p => {
                  const isSelected = currentCategoryId ? selectedProducts[currentCategoryId]?.id === p.id : false;
                  const price = p.sale_price !== null && p.sale_price > 0 ? p.sale_price : p.price;
                  const hasDiscount = p.sale_price !== null && p.sale_price > 0;
                  
                  return (
                    <div
                      key={p.id}
                      className={`group bg-white border rounded-2xl overflow-hidden transition-all duration-300 flex flex-col hover:shadow-lg ${
                        isSelected
                          ? 'border-accent bg-amber-50/10 shadow-xs ring-1 ring-accent/30'
                          : 'border-neutral-100'
                      }`}
                    >
                      {/* Image Area */}
                      <div className="relative h-44 sm:h-48 w-full bg-neutral-50 overflow-hidden border-b border-neutral-100/50">
                        <img
                          src={p.images?.[0] || p.og_image}
                          alt={p.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 cursor-pointer"
                          onClick={() => openDetailModal(p)}
                        />
                        {hasDiscount && (
                          <span className="absolute top-3 left-3 bg-red-600 text-white font-extrabold text-[9px] px-2 py-0.5 rounded-md shadow-xs">
                            GIẢM {Math.round(((p.price - p.sale_price!) / p.price) * 100)}%
                          </span>
                        )}
                        {isSelected && (
                          <div className="absolute top-3 right-3 bg-accent text-white w-6 h-6 rounded-full flex items-center justify-center shadow-md">
                            <Check size={14} className="stroke-[3]" />
                          </div>
                        )}
                      </div>

                      {/* Detail Info */}
                      <div className="p-5 flex flex-col gap-1.5 flex-grow">
                        <span className="text-[9px] font-bold text-neutral-400 uppercase tracking-widest">
                          {p.brand || 'CHÍNH HÃNG'}
                        </span>
                        <h3 
                          className="text-xs sm:text-sm font-bold text-neutral-800 line-clamp-1 group-hover:text-accent transition-colors leading-tight cursor-pointer"
                          onClick={() => openDetailModal(p)}
                        >
                          {p.name}
                        </h3>
                        <p className="text-[11px] text-neutral-500 line-clamp-2 leading-relaxed min-h-8">
                          {p.short_description}
                        </p>
                        
                        {/* Price Display */}
                        <div className="flex items-baseline gap-2 mt-auto pt-2">
                          <span className="text-xs sm:text-sm font-extrabold text-neutral-900">
                            {price.toLocaleString('vi-VN')} đ
                          </span>
                          {hasDiscount && (
                            <span className="text-[10px] text-neutral-400 line-through">
                              {p.price.toLocaleString('vi-VN')} đ
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="px-5 pb-5 pt-1 grid grid-cols-2 gap-3">
                        <button
                          onClick={() => openDetailModal(p)}
                          className="py-2 px-3 border border-neutral-200 hover:border-neutral-400 hover:bg-neutral-50 text-neutral-700 font-bold rounded-lg text-[10px] md:text-xs transition-colors flex items-center justify-center gap-1 cursor-pointer"
                        >
                          <Eye size={12} /> Xem ảnh
                        </button>
                        <button
                          onClick={() => currentCategoryId && handleSelectProduct(currentCategoryId, p)}
                          className={`py-2 px-3 font-bold rounded-lg text-[10px] md:text-xs transition-all flex items-center justify-center gap-1 cursor-pointer ${
                            isSelected
                              ? 'bg-neutral-900 hover:bg-neutral-800 text-white shadow-xs'
                              : 'bg-accent hover:bg-accent-dark text-white shadow-2xs'
                          }`}
                        >
                          {isSelected ? 'Đã chọn' : 'Chọn'}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="text-center py-12 text-xs text-neutral-400 bg-white border border-neutral-100 rounded-2xl shadow-2xs italic">
                Đang cập nhật sản phẩm cho danh mục này...
              </div>
            )}
          </div>

          {/* 3. Right Column: Summary Panel (Takes 4 cols on desktop, sticky) */}
          <div className="lg:col-span-4 lg:sticky lg:top-24 flex flex-col gap-6">
            <div className="bg-white border border-neutral-100 rounded-2xl p-6 shadow-sm flex flex-col gap-5">
              <div className="flex justify-between items-center border-b border-neutral-50 pb-3">
                <h3 className="text-xs font-bold text-primary uppercase tracking-wider flex items-center gap-1.5">
                  <ShoppingCart size={16} className="text-accent" /> Combo tự phối ({selectedCount})
                </h3>
                {selectedCount > 0 && (
                  <button
                    onClick={handleClearAll}
                    className="text-[10px] text-neutral-400 hover:text-red-500 font-bold uppercase transition-colors cursor-pointer"
                  >
                    Xóa tất cả
                  </button>
                )}
              </div>

              {/* Selected List mini view */}
              {selectedCount > 0 ? (
                <div className="flex flex-col gap-3.5 max-h-64 overflow-y-auto pr-1 no-scrollbar">
                  {selectedList.map(p => {
                    const price = p.sale_price !== null && p.sale_price > 0 ? p.sale_price : p.price;
                    return (
                      <div key={p.id} className="flex items-center gap-3 text-xs justify-between group">
                        <div className="flex items-center gap-2.5 min-w-0">
                          <img src={p.images?.[0] || p.og_image} alt={p.name} className="w-8 h-8 rounded object-cover border border-neutral-100 shrink-0" />
                          <div className="flex flex-col min-w-0">
                            <span className="font-bold text-neutral-800 truncate">{p.name}</span>
                            <span className="text-[9px] text-neutral-400 uppercase">{p.brand}</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <span className="font-extrabold text-neutral-700">{price.toLocaleString('vi-VN')} đ</span>
                          <button
                            onClick={() => {
                              setSelectedProducts(prev => {
                                const copy = { ...prev };
                                delete copy[p.category_id];
                                return copy;
                              });
                            }}
                            className="text-neutral-300 hover:text-red-500 transition-colors cursor-pointer"
                            title="Xóa khỏi bộ phối"
                          >
                            <Trash2 size={12} />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="text-center py-8 text-neutral-400 flex flex-col gap-2 items-center">
                  <span className="text-xs">Chưa có thiết bị nào được chọn</span>
                  <span className="text-[10px] text-neutral-400 italic">Chọn các thiết bị ở giữa để lập cấu hình phòng tắm</span>
                </div>
              )}

              {/* Price Calculation details */}
              <div className="border-t border-neutral-50 pt-4 flex flex-col gap-2.5 text-xs text-neutral-600">
                <div className="flex justify-between">
                  <span>Tổng tiền thiết bị:</span>
                  <span className="font-bold text-neutral-800">{math.originalTotal.toLocaleString('vi-VN')} đ</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="flex items-center gap-1">
                    Chiết khấu combo:
                    {math.discountRate > 0 && (
                      <span className="bg-red-50 text-red-600 border border-red-100 text-[9px] font-bold px-1.5 py-0.5 rounded">
                        -{math.discountRate}%
                      </span>
                    )}
                  </span>
                  <span className="font-bold text-red-600">-{math.discountAmount.toLocaleString('vi-VN')} đ</span>
                </div>
                
                {/* Info about progressive discount */}
                <div className="bg-neutral-50 border border-neutral-100 rounded-lg p-3 text-[10px] text-neutral-500 leading-relaxed">
                  <span className="font-bold text-neutral-700 block mb-1">Chương trình ưu đãi combo:</span>
                  <ul className="list-disc pl-3.5 space-y-0.5">
                    <li className={selectedCount >= 3 && selectedCount < 5 ? "text-accent font-bold" : ""}>Chọn từ 3 món: Giảm 5% tổng hóa đơn</li>
                    <li className={selectedCount >= 5 && selectedCount < 6 ? "text-accent font-bold" : ""}>Chọn từ 5 món: Giảm 10% tổng hóa đơn</li>
                    <li className={selectedCount >= 6 ? "text-accent font-bold" : ""}>Chọn từ 6 món trở lên: Giảm 12% tổng hóa đơn</li>
                  </ul>
                </div>

                <div className="border-t border-neutral-50 pt-3 flex justify-between items-baseline mt-1.5">
                  <span className="text-sm font-bold text-neutral-800 uppercase">Tổng thanh toán:</span>
                  <span className="text-xl font-black text-accent">{math.finalTotal.toLocaleString('vi-VN')} đ</span>
                </div>
              </div>

              {/* Main Actions */}
              <div className="flex flex-col gap-2.5 mt-2">
                <button
                  onClick={handleRequestQuote}
                  disabled={selectedCount === 0}
                  className="w-full py-3 bg-gold-gradient text-white font-bold uppercase text-xs tracking-wider rounded-lg shadow-sm hover:opacity-95 transition-opacity disabled:opacity-50 flex items-center justify-center gap-2 cursor-pointer"
                >
                  <ShieldCheck size={16} /> Gửi yêu cầu báo giá
                </button>
                <div className="grid grid-cols-2 gap-2">
                  <a
                    href={`tel:${settings.hotline}`}
                    className="py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-lg flex items-center justify-center gap-1 text-center transition-colors shadow-2xs"
                  >
                    <Phone size={12} /> Gọi Hotline
                  </a>
                  <a
                    href={settings.zalo?.startsWith('http') ? settings.zalo : `https://zalo.me/${settings.zalo || ''}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-lg flex items-center justify-center gap-1 text-center transition-colors shadow-2xs"
                  >
                    <MessageSquare size={12} /> Chat Zalo
                  </a>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Sticky Bottom Bar for Mobile Only */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-neutral-200 px-5 py-3.5 z-40 flex items-center justify-between shadow-[0_-4px_12px_rgba(0,0,0,0.06)]">
        <div className="flex flex-col gap-0.5">
          <span className="text-[9px] text-neutral-400 font-bold uppercase tracking-wider">Tổng thanh toán</span>
          <span className="text-base font-black text-accent">{math.finalTotal.toLocaleString('vi-VN')} đ</span>
        </div>
        <button
          onClick={handleRequestQuote}
          disabled={selectedCount === 0}
          className="px-6 py-2.5 bg-neutral-900 hover:bg-neutral-800 disabled:opacity-50 text-white font-bold text-xs uppercase tracking-wider rounded-lg flex items-center gap-1.5 shadow-sm cursor-pointer"
        >
          <ShieldCheck size={14} /> Gửi báo giá
        </button>
      </div>

      {/* Product Detail Modal (Multiple Images Gallery) */}
      {detailProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <div
            onClick={() => setDetailProduct(null)}
            className="absolute inset-0 bg-black/60 backdrop-blur-xs transition-opacity duration-300"
          ></div>
          
          {/* Modal Container */}
          <div className="relative bg-white rounded-2xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto z-10 animate-in zoom-in-95 duration-200">
            {/* Close Button */}
            <button
              onClick={() => setDetailProduct(null)}
              className="absolute top-4 right-4 z-20 text-neutral-400 hover:text-neutral-700 bg-neutral-100 hover:bg-neutral-200 rounded-full p-2.5 transition-colors cursor-pointer min-h-[40px] min-w-[40px] flex items-center justify-center"
            >
              <X size={18} />
            </button>

            {/* Modal Body */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 p-6 md:p-8">
              {/* Left Column: Images (7 cols on desktop) */}
              <div className="md:col-span-7 flex flex-col gap-4">
                <div className="relative aspect-square rounded-xl overflow-hidden bg-neutral-50 border border-neutral-100 flex items-center justify-center">
                  {modalActiveImage ? (
                    <img
                      src={modalActiveImage}
                      alt={detailProduct.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <span className="text-xs text-neutral-400">Không có ảnh</span>
                  )}
                </div>

                {/* Thumbnails */}
                {detailProduct.images && detailProduct.images.length > 1 && (
                  <div className="flex gap-2 overflow-x-auto py-1 no-scrollbar">
                    {detailProduct.images.map((img: string, idx: number) => (
                      <button
                        key={idx}
                        onClick={() => setModalActiveImage(img)}
                        className={`relative w-16 h-16 rounded-lg overflow-hidden bg-neutral-50 border-2 shrink-0 transition-all ${
                          modalActiveImage === img ? 'border-accent shadow-xs' : 'border-transparent hover:border-neutral-300'
                        }`}
                      >
                        <img src={img} alt={`${detailProduct.name} thumb ${idx}`} className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Right Column: Info & Actions (5 cols on desktop) */}
              <div className="md:col-span-5 flex flex-col gap-4">
                <div className="flex flex-col gap-1">
                  <span className="text-accent text-[9px] font-bold tracking-[0.2em] uppercase">
                    {detailProduct.brand || 'CHÍNH HÃNG'}
                  </span>
                  <h2 className="text-base sm:text-lg font-extrabold text-neutral-900 leading-tight">
                    {detailProduct.name}
                  </h2>
                  <p className="text-[10px] text-neutral-400">Mã: <span className="font-semibold">{detailProduct.sku || 'N/A'}</span></p>
                </div>

                {/* Price Box */}
                <div className="bg-showroom/45 p-3.5 border border-neutral-100 rounded-xl flex flex-col gap-0.5">
                  <div className="flex items-baseline gap-2">
                    {detailProduct.sale_price ? (
                      <>
                        <span className="text-base font-extrabold text-neutral-950">
                          {detailProduct.sale_price.toLocaleString('vi-VN')} đ
                        </span>
                        <span className="text-xs text-neutral-400 line-through">
                          {detailProduct.price.toLocaleString('vi-VN')} đ
                        </span>
                      </>
                    ) : (
                      <span className="text-sm font-extrabold text-neutral-950">
                        {detailProduct.price > 0 ? `${detailProduct.price.toLocaleString('vi-VN')} đ` : 'Liên hệ báo giá'}
                      </span>
                    )}
                  </div>
                  {detailProduct.sale_price && (
                    <span className="text-[10px] text-emerald-600 font-semibold">
                      Tiết kiệm: {(detailProduct.price - detailProduct.sale_price).toLocaleString('vi-VN')} đ
                    </span>
                  )}
                </div>

                {/* Specs highlights */}
                <div className="flex flex-col gap-1.5 text-xs border-y border-neutral-100 py-3">
                  <p className="text-neutral-500 text-[11px]">Chất liệu: <span className="text-neutral-800 font-bold ml-1">{detailProduct.material || 'N/A'}</span></p>
                  <p className="text-neutral-500 text-[11px]">Màu sắc: <span className="text-neutral-800 font-bold ml-1">{detailProduct.color || 'N/A'}</span></p>
                  <p className="text-neutral-500 text-[11px]">Bảo hành: <span className="text-neutral-800 font-bold ml-1 text-accent">{detailProduct.warranty || 'N/A'}</span></p>
                  <p className="text-neutral-500 text-[11px]">Xuất xứ: <span className="text-neutral-800 font-bold ml-1">{detailProduct.origin || 'N/A'}</span></p>
                </div>

                {/* Short description */}
                <p className="text-xs text-neutral-600 leading-relaxed">
                  {detailProduct.short_description}
                </p>

                {/* Actions */}
                <div className="flex flex-col gap-2.5 mt-auto pt-4">
                  {(() => {
                    const isSelected = selectedProducts[detailProduct.category_id]?.id === detailProduct.id;
                    return (
                      <button
                        onClick={handleToggleProductInModal}
                        className={`w-full py-3 font-bold rounded-lg text-xs transition-all uppercase tracking-wider cursor-pointer flex items-center justify-center gap-1.5 shadow-sm ${
                          isSelected
                            ? 'bg-neutral-900 text-white hover:bg-neutral-800'
                            : 'bg-accent text-white hover:bg-accent-dark'
                        }`}
                      >
                        {isSelected && <Check size={14} className="stroke-[3]" />}
                        {isSelected ? 'Bỏ chọn khỏi combo' : 'Chọn vào combo'}
                      </button>
                    );
                  })()}
                  
                  <button
                    onClick={handleSingleProductQuote}
                    className="w-full py-3 border border-neutral-200 hover:border-neutral-400 hover:bg-neutral-50 text-neutral-700 font-bold uppercase tracking-wider rounded-lg text-xs transition-colors cursor-pointer flex items-center justify-center gap-1.5"
                  >
                    <ShieldCheck size={14} /> Gửi yêu cầu báo giá
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
