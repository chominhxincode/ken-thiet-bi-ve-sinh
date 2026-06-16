'use client';

import React, { useState, useMemo, useEffect, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams, useRouter } from 'next/navigation';
import { useWebsite } from '@/context/WebsiteContext';
import { Search, SlidersHorizontal, RotateCcw, ChevronDown, Check, Tag } from 'lucide-react';

function ProductArchivePageInner() {
  const { products, categories, isLoading } = useWebsite();
  const searchParams = useSearchParams();
  const router = useRouter();

  // Mobile filters open state
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  // Filter States
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedBrand, setSelectedBrand] = useState('');
  const [priceRange, setPriceRange] = useState({ min: 0, max: 50000000 });
  const [selectedMaterial, setSelectedMaterial] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [selectedStyle, setSelectedStyle] = useState('');
  const [onlyInStock, setOnlyInStock] = useState(false);

  // Sync state with URL params
  useEffect(() => {
    const urlCategory = searchParams.get('category') || '';
    const urlSearch = searchParams.get('search') || '';
    setSelectedCategory(urlCategory);
    setSearch(urlSearch);
  }, [searchParams]);

  // Extract all unique values from products for filters
  const filterOptions = useMemo(() => {
    const brands = new Set<string>();
    const materials = new Set<string>();
    const colors = new Set<string>();
    const styles = new Set<string>();

    products.forEach((p) => {
      if (p.brand) brands.add(p.brand);
      if (p.material) materials.add(p.material);
      if (p.color) colors.add(p.color);
      if (p.style) styles.add(p.style);
    });

    return {
      brands: Array.from(brands),
      materials: Array.from(materials),
      colors: Array.from(colors),
      styles: Array.from(styles),
    };
  }, [products]);

  // Filtering Logic
  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      // 1. Search Query
      if (search.trim()) {
        const query = search.toLowerCase();
        const matchesName = p.name.toLowerCase().includes(query);
        const matchesSku = p.sku.toLowerCase().includes(query);
        const matchesBrand = p.brand.toLowerCase().includes(query);
        const matchesDesc = p.short_description.toLowerCase().includes(query);
        if (!matchesName && !matchesSku && !matchesBrand && !matchesDesc) return false;
      }

      // 2. Category
      if (selectedCategory) {
        const cat = categories.find((c) => c.slug === selectedCategory);
        if (!cat || p.category_id !== cat.id) return false;
      }

      // 3. Brand
      if (selectedBrand && p.brand !== selectedBrand) return false;

      // 4. Price
      const finalPrice = p.sale_price !== null ? p.sale_price : p.price;
      if (finalPrice < priceRange.min || finalPrice > priceRange.max) return false;

      // 5. Material
      if (selectedMaterial && p.material !== selectedMaterial) return false;

      // 6. Color
      if (selectedColor && p.color !== selectedColor) return false;

      // 7. Style
      if (selectedStyle && p.style !== selectedStyle) return false;

      // 8. Stock
      if (onlyInStock && !p.is_in_stock) return false;

      return true;
    });
  }, [products, categories, search, selectedCategory, selectedBrand, priceRange, selectedMaterial, selectedColor, selectedStyle, onlyInStock]);

  const handleResetFilters = () => {
    setSearch('');
    setSelectedCategory('');
    setSelectedBrand('');
    setPriceRange({ min: 0, max: 50000000 });
    setSelectedMaterial('');
    setSelectedColor('');
    setSelectedStyle('');
    setOnlyInStock(false);
    router.push('/san-pham');
  };

  const handleCategoryChange = (slug: string) => {
    setSelectedCategory(slug);
    const params = new URLSearchParams(window.location.search);
    if (slug) {
      params.set('category', slug);
    } else {
      params.delete('category');
    }
    router.push(`/san-pham?${params.toString()}`);
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-[60vh]">
        <div className="w-10 h-10 border-4 border-accent border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 flex flex-col gap-6">
      {/* Breadcrumbs */}
      <nav className="text-xs text-neutral-400 flex items-center gap-1.5">
        <Link href="/" className="hover:text-accent">Trang chủ</Link>
        <span>/</span>
        <span className="text-neutral-600 font-medium">Sản phẩm</span>
        {selectedCategory && (
          <>
            <span>/</span>
            <span className="text-accent font-semibold capitalize">
              {categories.find(c => c.slug === selectedCategory)?.name}
            </span>
          </>
        )}
      </nav>

      {/* Hero header */}
      <div className="flex flex-col gap-2">
        <h1 className="text-2xl md:text-3xl font-extrabold uppercase text-primary tracking-wide">
          {selectedCategory
            ? categories.find((c) => c.slug === selectedCategory)?.name
            : 'Tất cả sản phẩm thiết bị vệ sinh'}
        </h1>
        <p className="text-xs text-neutral-500">
          Tìm thấy <span className="font-bold text-accent">{filteredProducts.length}</span> sản phẩm phù hợp.
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8 items-start">
        {/* Filter Sidebar (Desktop) */}
        <aside className="hidden lg:flex flex-col gap-6 w-64 bg-white border border-neutral-100 rounded-xl p-5 shadow-2xs shrink-0 sticky top-24">
          <div className="flex justify-between items-center border-b border-neutral-100 pb-3">
            <span className="text-xs font-bold uppercase tracking-wider text-primary flex items-center gap-1.5">
              <SlidersHorizontal size={14} /> Bộ lọc nâng cao
            </span>
            <button
              onClick={handleResetFilters}
              className="text-[10px] text-accent hover:underline flex items-center gap-0.5 cursor-pointer"
            >
              <RotateCcw size={10} /> Xóa bộ lọc
            </button>
          </div>

          {/* Search bar inside sidebar */}
          <div className="flex flex-col gap-1.5">
            <span className="text-xs font-bold text-neutral-500 uppercase">Tìm kiếm</span>
            <div className="relative">
              <input
                type="text"
                placeholder="Nhập tên, SKU..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-8 pr-3 py-1.5 border border-neutral-200 rounded-md text-xs focus:outline-none focus:border-accent"
              />
              <Search size={12} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-neutral-400" />
            </div>
          </div>

          {/* Categories select */}
          <div className="flex flex-col gap-1.5">
            <span className="text-xs font-bold text-neutral-500 uppercase">Danh mục</span>
            <div className="flex flex-col gap-1 pl-1 max-h-48 overflow-y-auto">
              <button
                onClick={() => handleCategoryChange('')}
                className={`text-left text-xs py-1 transition-colors ${
                  !selectedCategory ? 'text-accent font-bold' : 'text-neutral-600 hover:text-accent'
                }`}
              >
                Tất cả danh mục
              </button>
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => handleCategoryChange(cat.slug)}
                  className={`text-left text-xs py-1 transition-colors ${
                    selectedCategory === cat.slug ? 'text-accent font-bold' : 'text-neutral-600 hover:text-accent'
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>

          {/* Brands */}
          {filterOptions.brands.length > 0 && (
            <div className="flex flex-col gap-1.5">
              <span className="text-xs font-bold text-neutral-500 uppercase">Thương hiệu</span>
              <div className="flex flex-col gap-1 pl-1">
                <button
                  onClick={() => setSelectedBrand('')}
                  className={`text-left text-xs py-1 transition-colors ${
                    !selectedBrand ? 'text-accent font-bold' : 'text-neutral-600 hover:text-accent'
                  }`}
                >
                  Tất cả thương hiệu
                </button>
                {filterOptions.brands.map((b) => (
                  <button
                    key={b}
                    onClick={() => setSelectedBrand(b)}
                    className={`text-left text-xs py-1 transition-colors ${
                      selectedBrand === b ? 'text-accent font-bold' : 'text-neutral-600 hover:text-accent'
                    }`}
                  >
                    {b}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Price Range Slider */}
          <div className="flex flex-col gap-2">
            <span className="text-xs font-bold text-neutral-500 uppercase">Khoảng giá (đ)</span>
            <div className="flex items-center gap-2">
              <input
                type="number"
                value={priceRange.min}
                onChange={(e) => setPriceRange({ ...priceRange, min: Number(e.target.value) })}
                className="w-1/2 border border-neutral-200 rounded p-1 text-center text-xs"
                placeholder="Tối thiểu"
              />
              <span className="text-neutral-400 text-xs">-</span>
              <input
                type="number"
                value={priceRange.max}
                onChange={(e) => setPriceRange({ ...priceRange, max: Number(e.target.value) })}
                className="w-1/2 border border-neutral-200 rounded p-1 text-center text-xs"
                placeholder="Tối đa"
              />
            </div>
            <input
              type="range"
              min="0"
              max="50000000"
              step="500000"
              value={priceRange.max}
              onChange={(e) => setPriceRange({ ...priceRange, max: Number(e.target.value) })}
              className="w-full accent-accent mt-1 h-1 bg-neutral-200 rounded-lg appearance-none cursor-pointer"
            />
            <span className="text-[10px] text-neutral-400 text-right">
              Giá max: {priceRange.max.toLocaleString('vi-VN')}đ
            </span>
          </div>

          {/* Material */}
          {filterOptions.materials.length > 0 && (
            <div className="flex flex-col gap-1.5">
              <span className="text-xs font-bold text-neutral-500 uppercase">Chất liệu</span>
              <select
                value={selectedMaterial}
                onChange={(e) => setSelectedMaterial(e.target.value)}
                className="border border-neutral-200 rounded-md p-1.5 text-xs bg-white focus:outline-none"
              >
                <option value="">Tất cả chất liệu</option>
                {filterOptions.materials.map((m) => (
                  <option key={m} value={m}>{m}</option>
                ))}
              </select>
            </div>
          )}

          {/* Colors */}
          {filterOptions.colors.length > 0 && (
            <div className="flex flex-col gap-1.5">
              <span className="text-xs font-bold text-neutral-500 uppercase">Màu sắc</span>
              <select
                value={selectedColor}
                onChange={(e) => setSelectedColor(e.target.value)}
                className="border border-neutral-200 rounded-md p-1.5 text-xs bg-white focus:outline-none"
              >
                <option value="">Tất cả màu sắc</option>
                {filterOptions.colors.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
          )}

          {/* Style */}
          {filterOptions.styles.length > 0 && (
            <div className="flex flex-col gap-1.5">
              <span className="text-xs font-bold text-neutral-500 uppercase">Phong cách</span>
              <select
                value={selectedStyle}
                onChange={(e) => setSelectedStyle(e.target.value)}
                className="border border-neutral-200 rounded-md p-1.5 text-xs bg-white focus:outline-none"
              >
                <option value="">Tất cả phong cách</option>
                {filterOptions.styles.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>
          )}

          {/* Stock toggle */}
          <label className="flex items-center gap-2 text-xs text-neutral-700 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={onlyInStock}
              onChange={(e) => setOnlyInStock(e.target.checked)}
              className="rounded border-neutral-300 text-accent focus:ring-accent accent-accent"
            />
            <span>Chỉ xem sản phẩm còn hàng</span>
          </label>
        </aside>

        {/* Mobile Filter Button */}
        <div className="w-full flex lg:hidden items-center justify-between bg-white border border-neutral-100 p-3 rounded-lg shadow-2xs">
          <button
            onClick={() => setShowMobileFilters(!showMobileFilters)}
            className="flex items-center gap-1.5 text-xs font-bold text-neutral-700 min-h-[44px]"
          >
            <SlidersHorizontal size={14} /> Bộ lọc ({showMobileFilters ? 'Đóng' : 'Mở'})
          </button>
          <button
            onClick={handleResetFilters}
            className="text-[10px] text-accent font-bold hover:underline flex items-center gap-0.5"
          >
            <RotateCcw size={10} /> Xóa bộ lọc
          </button>
        </div>

        {/* Mobile Filters Accordion Panel */}
        {showMobileFilters && (
          <div className="lg:hidden w-full bg-white border border-neutral-100 rounded-lg p-4 flex flex-col gap-4 animate-in slide-in-from-top duration-200">
            {/* Search */}
            <div className="flex flex-col gap-1">
              <span className="text-xs font-bold text-neutral-500 uppercase">Tìm kiếm</span>
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Nhập tên..."
                className="w-full p-2 border border-neutral-200 rounded text-xs"
              />
            </div>

            {/* Category select mobile */}
            <div className="flex flex-col gap-1">
              <span className="text-xs font-bold text-neutral-500 uppercase">Danh mục</span>
              <select
                value={selectedCategory}
                onChange={(e) => handleCategoryChange(e.target.value)}
                className="w-full p-2 border border-neutral-200 rounded text-xs bg-white"
              >
                <option value="">Tất cả danh mục</option>
                {categories.map(c => (
                  <option key={c.id} value={c.slug}>{c.name}</option>
                ))}
              </select>
            </div>

            {/* Brand mobile */}
            <div className="flex flex-col gap-1">
              <span className="text-xs font-bold text-neutral-500 uppercase">Thương hiệu</span>
              <select
                value={selectedBrand}
                onChange={(e) => setSelectedBrand(e.target.value)}
                className="w-full p-2 border border-neutral-200 rounded text-xs bg-white"
              >
                <option value="">Tất cả thương hiệu</option>
                {filterOptions.brands.map(b => (
                  <option key={b} value={b}>{b}</option>
                ))}
              </select>
            </div>

            {/* Max Price Mobile */}
            <div className="flex flex-col gap-1">
              <span className="text-xs font-bold text-neutral-500 uppercase">Giá tối đa</span>
              <input
                type="range"
                min="0"
                max="50000000"
                step="500000"
                value={priceRange.max}
                onChange={(e) => setPriceRange({ ...priceRange, max: Number(e.target.value) })}
                className="w-full accent-accent h-1 bg-neutral-200"
              />
              <span className="text-[10px] text-neutral-400 text-right mt-1">
                {priceRange.max.toLocaleString('vi-VN')} đ
              </span>
            </div>

            {/* Stock status */}
            <label className="flex items-center gap-2 text-xs text-neutral-700 cursor-pointer min-h-[44px]">
              <input
                type="checkbox"
                checked={onlyInStock}
                onChange={(e) => setOnlyInStock(e.target.checked)}
                className="rounded accent-accent"
              />
              <span>Chỉ xem sản phẩm còn hàng</span>
            </label>

            <button
              onClick={() => setShowMobileFilters(false)}
              className="w-full py-2 bg-primary text-white font-bold text-xs uppercase rounded"
            >
              Áp dụng bộ lọc
            </button>
          </div>
        )}

        {/* Product Grid */}
        <div className="flex-grow w-full">
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {filteredProducts.map((p) => {
                const discount = p.sale_price ? Math.round(((p.price - p.sale_price) / p.price) * 100) : 0;
                return (
                  <div
                    key={p.id}
                    className="group flex flex-col bg-white border border-neutral-100 rounded-xl overflow-hidden shadow-2xs hover:shadow-lg transition-all duration-300"
                  >
                    <Link href={`/san-pham/${p.slug}`} className="relative block aspect-square bg-neutral-50 overflow-hidden">
                      {p.images && p.images.length > 0 ? (
                        <img
                          src={p.images[0]}
                          alt={p.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-xs text-neutral-400">Chưa có ảnh</div>
                      )}
                      {discount > 0 && (
                        <span className="absolute top-3 left-3 bg-red-600 text-white font-bold text-[10px] px-2 py-0.5 rounded-md">
                          -{discount}%
                        </span>
                      )}
                      {!p.is_in_stock && (
                        <span className="absolute inset-0 bg-black/40 backdrop-blur-xs flex items-center justify-center text-white text-xs font-bold tracking-widest uppercase">
                          Hết hàng
                        </span>
                      )}
                    </Link>

                    <div className="p-4 flex flex-col flex-grow gap-2">
                      <span className="text-[10px] font-extrabold text-neutral-400 uppercase tracking-widest">
                        {p.brand || 'CHÍNH HÃNG'}
                      </span>
                      <Link href={`/san-pham/${p.slug}`} className="text-sm font-bold text-primary group-hover:text-accent transition-colors line-clamp-2 min-h-10 leading-tight">
                        {p.name}
                      </Link>
                      <div className="flex items-baseline gap-2 mt-auto">
                        {p.sale_price ? (
                          <>
                            <span className="text-sm font-extrabold text-primary">
                              {p.sale_price.toLocaleString('vi-VN')} đ
                            </span>
                            <span className="text-[11px] text-neutral-400 line-through">
                              {p.price.toLocaleString('vi-VN')} đ
                            </span>
                          </>
                        ) : (
                          <span className="text-sm font-extrabold text-primary">
                            {p.price > 0 ? `${p.price.toLocaleString('vi-VN')} đ` : 'Liên hệ báo giá'}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            /* Luxury Empty State */
            <div className="bg-white border border-neutral-100 rounded-xl p-12 text-center flex flex-col items-center justify-center gap-4 shadow-2xs">
              <div className="p-4 bg-accent/10 rounded-full text-accent">
                <SlidersHorizontal size={36} />
              </div>
              <h3 className="text-md font-bold text-primary uppercase">Không tìm thấy sản phẩm</h3>
              <p className="text-xs text-neutral-500 max-w-sm leading-relaxed">
                Chúng tôi không tìm thấy sản phẩm nào khớp với bộ lọc hiện tại của bạn. Vui lòng xóa bớt tiêu chí lọc hoặc làm mới trang.
              </p>
              <button
                onClick={handleResetFilters}
                className="px-6 py-2.5 bg-neutral-900 hover:bg-accent text-white font-bold text-xs uppercase tracking-wider rounded-md transition-colors mt-2 cursor-pointer"
              >
                Xóa toàn bộ bộ lọc
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function ProductArchivePage() {
  return (
    <Suspense fallback={
      <div className="flex justify-center items-center min-h-[60vh]">
        <div className="w-10 h-10 border-4 border-accent border-t-transparent rounded-full animate-spin"></div>
      </div>
    }>
      <ProductArchivePageInner />
    </Suspense>
  );
}
