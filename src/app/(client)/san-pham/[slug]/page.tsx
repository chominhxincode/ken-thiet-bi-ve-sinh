'use client';

import React, { useState, useEffect, use } from 'react';
import Link from 'next/link';
import { useWebsite } from '@/context/WebsiteContext';
import { Phone, MessageSquare, FileText, CheckCircle, ArrowLeft, ZoomIn, ShieldCheck, HelpCircle, X, ChevronRight } from 'lucide-react';
import { marked } from 'marked';

export default function ProductDetailPage({ params: paramsPromise }: { params: Promise<{ slug: string }> }) {
  const params = use(paramsPromise);
  const { products, categories, refreshData } = useWebsite();
  const [product, setProduct] = useState<any>(null);
  const [activeImage, setActiveImage] = useState('');
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  // Inquiry Form state
  const [formName, setFormName] = useState('');
  const [formPhone, setFormPhone] = useState('');
  const [formMsg, setFormMsg] = useState('');
  const [formSuccess, setFormSuccess] = useState(false);
  const [formError, setFormError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (products.length > 0) {
      const found = products.find((p) => p.slug === params.slug);
      if (found) {
        setProduct(found);
        if (found.images && found.images.length > 0) {
          setActiveImage(found.images[0]);
        }
      }
    }
  }, [products, params.slug]);

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center flex flex-col items-center gap-4">
        <h2 className="text-xl font-bold text-neutral-800">Đang tải chi tiết sản phẩm...</h2>
        <Link href="/san-pham" className="text-accent flex items-center gap-1 hover:underline">
          <ArrowLeft size={16} /> Quay lại danh mục
        </Link>
      </div>
    );
  }

  // Related products
  const relatedProducts = products
    .filter((p) => p.category_id === product.category_id && p.id !== product.id)
    .slice(0, 4);

  const discount = product.sale_price ? Math.round(((product.price - product.sale_price) / product.price) * 100) : 0;
  const categoryName = categories.find((c) => c.id === product.category_id)?.name || 'Thiết bị vệ sinh';

  const handleInquirySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName || !formPhone) {
      setFormError('Vui lòng điền họ tên và số điện thoại');
      return;
    }
    setIsSubmitting(true);
    setFormError('');
    try {
      const { dataService } = await import('@/services/dataService');
      await dataService.saveInquiry({
        name: formName,
        phone: formPhone,
        email: '',
        message: `Khách hàng yêu cầu tư vấn sản phẩm: "${product.name}" (Mã: ${product.sku}). Lời nhắn: ${formMsg}`,
        status: 'pending',
        notes: `Từ trang chi tiết: ${product.name}`,
      });
      setFormSuccess(true);
      await refreshData();
      setFormName('');
      setFormPhone('');
      setFormMsg('');
      setTimeout(() => setFormSuccess(false), 5000);
    } catch (err) {
      console.error(err);
      setFormError('Có lỗi xảy ra, vui lòng thử lại sau.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 flex flex-col gap-8">
      {/* Breadcrumbs */}
      <nav className="text-xs text-neutral-400 flex items-center gap-1.5">
        <Link href="/" className="hover:text-accent">Trang chủ</Link>
        <span>/</span>
        <Link href="/san-pham" className="hover:text-accent">Sản phẩm</Link>
        <span>/</span>
        <Link href={`/san-pham?category=${categories.find(c => c.id === product.category_id)?.slug || ''}`} className="hover:text-accent capitalize">
          {categoryName}
        </Link>
        <span>/</span>
        <span className="text-neutral-600 font-medium truncate max-w-xs">{product.name}</span>
      </nav>

      {/* Main Details Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 bg-white border border-neutral-100 rounded-2xl p-6 md:p-8 shadow-2xs">
        {/* Left Side: Images Gallery */}
        <div className="flex flex-col gap-4">
          <div className="relative aspect-square rounded-xl overflow-hidden bg-neutral-50 border border-neutral-100 flex items-center justify-center group">
            {activeImage ? (
              <>
                <img
                  src={activeImage}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
                <button
                  onClick={() => setIsLightboxOpen(true)}
                  className="absolute bottom-4 right-4 bg-white/80 hover:bg-white text-primary p-2.5 rounded-full shadow-md backdrop-blur-xs group-hover:scale-110 transition-transform cursor-pointer"
                  title="Phóng to ảnh"
                >
                  <ZoomIn size={18} />
                </button>
              </>
            ) : (
              <span className="text-neutral-400 text-xs">Chưa có ảnh</span>
            )}
            {discount > 0 && (
              <span className="absolute top-4 left-4 bg-red-600 text-white font-extrabold text-[10px] px-3 py-1 rounded-md">
                GIẢM {discount}%
              </span>
            )}
          </div>

          {/* Thumbnail list */}
          {product.images && product.images.length > 1 && (
            <div className="flex gap-2 overflow-x-auto py-1">
              {product.images.map((img: string, idx: number) => (
                <button
                  key={idx}
                  onClick={() => setActiveImage(img)}
                  className={`relative w-20 h-20 rounded-md overflow-hidden bg-neutral-50 border-2 shrink-0 transition-colors ${
                    activeImage === img ? 'border-accent' : 'border-transparent hover:border-neutral-300'
                  }`}
                >
                  <img src={img} alt={`${product.name} thumb ${idx}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Side: Core details */}
        <div className="flex flex-col gap-5">
          <div className="flex flex-col gap-1.5">
            <span className="text-accent text-[11px] font-extrabold tracking-[0.2em] uppercase">
              {product.brand || 'CHÍNH HÃNG'}
            </span>
            <h1 className="text-xl md:text-2xl.5 font-extrabold text-primary leading-tight">
              {product.name}
            </h1>
            <p className="text-xs text-neutral-400">SKU: <span className="font-semibold">{product.sku || 'N/A'}</span></p>
          </div>

          {/* Pricing */}
          <div className="bg-showroom p-4 rounded-xl border border-neutral-100/50 flex flex-col gap-1">
            <div className="flex items-baseline gap-3">
              {product.sale_price ? (
                <>
                  <span className="text-2xl font-extrabold text-primary">
                    {product.sale_price.toLocaleString('vi-VN')} đ
                  </span>
                  <span className="text-sm text-neutral-400 line-through">
                    {product.price.toLocaleString('vi-VN')} đ
                  </span>
                </>
              ) : (
                <span className="text-xl font-extrabold text-primary">
                  {product.price > 0 ? `${product.price.toLocaleString('vi-VN')} đ` : 'Liên hệ nhận báo giá'}
                </span>
              )}
            </div>
            {product.sale_price && (
              <p className="text-[11px] text-emerald-600 font-semibold">
                Tiết kiệm ngay: {(product.price - product.sale_price).toLocaleString('vi-VN')} đ
              </p>
            )}
          </div>

          {/* Quick Specifications list */}
          <div className="grid grid-cols-2 gap-y-3 gap-x-6 text-xs py-2 border-y border-neutral-100">
            <p className="text-neutral-500">Thương hiệu: <span className="text-neutral-800 font-bold ml-1">{product.brand || 'N/A'}</span></p>
            <p className="text-neutral-500">Xuất xứ: <span className="text-neutral-800 font-bold ml-1">{product.origin || 'N/A'}</span></p>
            <p className="text-neutral-500">Chất liệu: <span className="text-neutral-800 font-bold ml-1">{product.material || 'N/A'}</span></p>
            <p className="text-neutral-500">Màu sắc: <span className="text-neutral-800 font-bold ml-1">{product.color || 'N/A'}</span></p>
            <p className="text-neutral-500">Bảo hành: <span className="text-neutral-800 font-bold ml-1 text-accent">{product.warranty || 'N/A'}</span></p>
            <p className="text-neutral-500">Tình trạng: <span className={`font-bold ml-1 ${product.is_in_stock ? 'text-emerald-600' : 'text-red-500'}`}>{product.is_in_stock ? 'Còn hàng' : 'Hết hàng'}</span></p>
          </div>

          {/* Short description */}
          <p className="text-xs text-neutral-600 leading-relaxed">
            {product.short_description}
          </p>

          {/* Key commitments */}
          <div className="flex items-center gap-4 py-1.5">
            <span className="flex items-center gap-1 text-[10px] text-neutral-500 font-semibold">
              <ShieldCheck size={14} className="text-accent" /> Đền bù 200% nếu hàng giả
            </span>
            <span className="flex items-center gap-1 text-[10px] text-neutral-500 font-semibold">
              <ShieldCheck size={14} className="text-accent" /> Miễn phí giao hàng nội thành
            </span>
          </div>

          {/* Embedded Consultation Form inside detail */}
          <div className="border border-neutral-100 rounded-xl p-4 bg-neutral-50/50 flex flex-col gap-3 mt-2">
            <h4 className="text-xs font-extrabold uppercase text-primary tracking-wide">Nhận báo giá chiết khấu đặc biệt</h4>
            {formSuccess ? (
              <p className="text-xs text-emerald-700 bg-emerald-50 border border-emerald-100 p-2.5 rounded font-semibold text-center">
                Cảm ơn bạn! Chúng tôi sẽ gọi lại báo giá ngay.
              </p>
            ) : (
              <form onSubmit={handleInquirySubmit} className="flex flex-col gap-2.5">
                {formError && <p className="text-red-500 text-[10px] font-bold">{formError}</p>}
                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    type="text"
                    required
                    placeholder="Tên của bạn *"
                    value={formName}
                    onChange={(e) => setFormName(e.target.value)}
                    className="flex-1 p-2 bg-white border border-neutral-200 rounded text-xs focus:outline-none focus:border-accent"
                  />
                  <input
                    type="tel"
                    required
                    placeholder="Số điện thoại *"
                    value={formPhone}
                    onChange={(e) => setFormPhone(e.target.value)}
                    className="flex-1 p-2 bg-white border border-neutral-200 rounded text-xs focus:outline-none focus:border-accent"
                  />
                </div>
                <textarea
                  rows={2}
                  placeholder="Lời nhắn (Ví dụ: báo giá chiết khấu, thời gian lắp đặt...)"
                  value={formMsg}
                  onChange={(e) => setFormMsg(e.target.value)}
                  className="p-2 bg-white border border-neutral-200 rounded text-xs focus:outline-none focus:border-accent resize-none"
                ></textarea>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="py-2.5 bg-neutral-900 hover:bg-accent text-white font-bold text-xs uppercase tracking-wider rounded transition-colors disabled:opacity-50 cursor-pointer"
                >
                  {isSubmitting ? 'Đang gửi...' : 'Yêu cầu gọi lại tư vấn'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Specifications & Detailed Description */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Detailed description */}
        <div className="lg:col-span-2 flex flex-col gap-6 bg-white border border-neutral-100 rounded-2xl p-6 md:p-8 shadow-2xs">
          <h2 className="text-lg font-bold text-primary uppercase border-b border-neutral-100 pb-3">
            Mô tả chi tiết sản phẩm
          </h2>
          <article
            className="prose prose-sm max-w-none text-xs text-neutral-600 leading-relaxed
              [&_h2]:text-sm [&_h2]:font-bold [&_h2]:text-primary [&_h2]:mt-6 [&_h2]:mb-2
              [&_h3]:text-xs [&_h3]:font-bold [&_h3]:text-neutral-800 [&_h3]:mt-4 [&_h3]:mb-1
              [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:my-2 [&_li]:my-1"
            dangerouslySetInnerHTML={{
              __html: product.description ? (marked.parse(product.description) as string) : '<p>Đang cập nhật mô tả chi tiết...</p>'
            }}
          />
        </div>

        {/* Specifications table */}
        <div className="flex flex-col gap-6 bg-white border border-neutral-100 rounded-2xl p-6 shadow-2xs max-h-fit">
          <h2 className="text-base font-bold text-primary uppercase border-b border-neutral-100 pb-3">
            Thông số kỹ thuật
          </h2>
          {product.specifications && Object.keys(product.specifications).length > 0 ? (
            <div className="overflow-x-auto no-scrollbar">
              <table className="w-full text-xs text-left border-collapse">
                <tbody>
                  {Object.entries(product.specifications).map(([key, val]) => (
                    <tr key={key} className="border-b border-neutral-50 last:border-0 hover:bg-neutral-50/50">
                      <td className="py-2.5 pr-4 text-neutral-500 font-medium w-1/3 shrink-0">{key}</td>
                      <td className="py-2.5 text-neutral-800 font-semibold">{val as string}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="text-xs text-neutral-400 text-center py-4">Chưa có thông số kỹ thuật chi tiết</p>
          )}
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="flex flex-col gap-6 mt-6">
          <h2 className="text-lg font-bold text-primary uppercase border-b border-neutral-100 pb-3">
            Sản phẩm cùng danh mục
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {relatedProducts.map((p) => {
              const discountPercent = p.sale_price ? Math.round(((p.price - p.sale_price) / p.price) * 100) : 0;
              return (
                <div
                  key={p.id}
                  className="group flex flex-col bg-white border border-neutral-100 rounded-xl overflow-hidden shadow-2xs hover:shadow-md transition-all duration-300"
                >
                  <Link href={`/san-pham/${p.slug}`} className="relative block aspect-square bg-neutral-50 overflow-hidden">
                    {p.images && p.images.length > 0 ? (
                      <img src={p.images[0]} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-xs text-neutral-400">Chưa có ảnh</div>
                    )}
                    {discountPercent > 0 && (
                      <span className="absolute top-2 left-2 bg-red-600 text-white font-bold text-[9px] px-2 py-0.5 rounded">
                        -{discountPercent}%
                      </span>
                    )}
                  </Link>
                  <div className="p-4 flex flex-col flex-grow gap-1.5">
                    <span className="text-[9px] font-bold text-neutral-400 uppercase tracking-widest">{p.brand}</span>
                    <Link href={`/san-pham/${p.slug}`} className="text-xs font-bold text-primary group-hover:text-accent transition-colors line-clamp-2 min-h-8">
                      {p.name}
                    </Link>
                    <div className="flex items-baseline gap-2 mt-auto">
                      {p.sale_price ? (
                        <>
                          <span className="text-xs font-bold text-primary">{p.sale_price.toLocaleString('vi-VN')} đ</span>
                          <span className="text-[10px] text-neutral-400 line-through">{p.price.toLocaleString('vi-VN')} đ</span>
                        </>
                      ) : (
                        <span className="text-xs font-bold text-primary">{p.price > 0 ? `${p.price.toLocaleString('vi-VN')} đ` : 'Liên hệ'}</span>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Lightbox Modal */}
      {isLightboxOpen && activeImage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4">
          <button
            onClick={() => setIsLightboxOpen(false)}
            className="absolute top-6 right-6 text-white/75 hover:text-white p-2 bg-white/10 hover:bg-white/20 rounded-full transition-colors cursor-pointer"
            aria-label="Close Lightbox"
          >
            <X size={24} />
          </button>
          <div className="relative max-w-4xl max-h-[85vh] w-full h-full flex items-center justify-center">
            <img src={activeImage} alt={product.name} className="max-w-full max-h-full object-contain rounded" />
          </div>
        </div>
      )}
    </div>
  );
}
