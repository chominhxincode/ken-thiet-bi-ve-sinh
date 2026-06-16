'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useWebsite } from '@/context/WebsiteContext';
import { ChevronLeft, ChevronRight, Award, ShieldCheck, HeartHandshake, Truck, Wrench, ArrowRight, Sparkles, Check } from 'lucide-react';

export default function HomePage() {
  const { sliders, categories, products, combos, posts, pages, isLoading } = useWebsite();
  const [currentSlide, setCurrentSlide] = useState(0);

  // Auto-play slider
  useEffect(() => {
    if (sliders.length <= 1) return;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % sliders.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [sliders]);

  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-[60vh]">
        <div className="w-12 h-12 border-4 border-accent border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  const homeContent = pages?.home || {
    hero_title: 'Thiết Bị Vệ Sinh Cao Cấp',
    hero_description: 'Kiến tạo không gian phòng tắm sang trọng chuẩn 5 sao',
    hero_cta_text: 'Xem sản phẩm',
    hero_cta_link: '/san-pham',
    commitments: [],
    showroom_images: []
  };

  const featuredProducts = products.filter(p => p.is_featured);
  const promoProducts = products.filter(p => p.is_promotion).slice(0, 4);

  // Map icons for commitments
  const commitmentIcons = [
    <Award key="0" className="text-accent w-10 h-10" />,
    <ShieldCheck key="1" className="text-accent w-10 h-10" />,
    <HeartHandshake key="2" className="text-accent w-10 h-10" />,
    <Truck key="3" className="text-accent w-10 h-10" />,
    <Wrench key="4" className="text-accent w-10 h-10" />,
  ];

  return (
    <div className="flex flex-col gap-16 pb-20">
      {/* Hero Slider Banner */}
      <section className="relative h-[480px] md:h-[620px] bg-primary overflow-hidden">
        {sliders.length > 0 ? (
          <div className="w-full h-full relative">
            {sliders.map((slide, index) => (
              <div
                key={slide.id}
                className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                  index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'
                }`}
              >
                {/* Background image */}
                <div className="absolute inset-0 bg-black/40 z-10"></div>
                <img
                  src={slide.image_desktop}
                  alt={slide.title}
                  className="w-full h-full object-cover object-center"
                />

                {/* Content Overlay */}
                <div className="absolute inset-0 z-20 flex items-center">
                  <div className="max-w-7xl mx-auto px-6 w-full text-white flex flex-col gap-4 md:gap-6 animate-in fade-in duration-700">
                    <span className="text-accent font-bold text-xs md:text-sm tracking-[0.3em] uppercase flex items-center gap-2">
                      <Sparkles size={16} /> Showroom Hoàng Gia
                    </span>
                    <h1 className="text-3xl md:text-6xl font-extrabold max-w-2xl leading-tight font-sans">
                      {slide.title}
                    </h1>
                    <p className="text-sm md:text-lg text-neutral-200 max-w-xl leading-relaxed">
                      {slide.description}
                    </p>
                    {slide.cta_text && (
                      <Link
                        href={slide.cta_link || '/san-pham'}
                        className="w-fit px-8 py-3.5 bg-accent hover:bg-accent-dark text-white font-bold text-xs uppercase tracking-widest rounded-md shadow-lg transition-colors mt-2"
                      >
                        {slide.cta_text}
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            ))}

            {/* Slider Controls */}
            {sliders.length > 1 && (
              <>
                <button
                  onClick={() => setCurrentSlide((prev) => (prev - 1 + sliders.length) % sliders.length)}
                  className="absolute left-4 top-1/2 -translate-y-1/2 z-30 p-2 text-white bg-black/25 hover:bg-accent rounded-full transition-colors hidden md:block min-h-[44px] min-w-[44px]"
                  aria-label="Previous Slide"
                >
                  <ChevronLeft size={24} />
                </button>
                <button
                  onClick={() => setCurrentSlide((prev) => (prev + 1) % sliders.length)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 z-30 p-2 text-white bg-black/25 hover:bg-accent rounded-full transition-colors hidden md:block min-h-[44px] min-w-[44px]"
                  aria-label="Next Slide"
                >
                  <ChevronRight size={24} />
                </button>

                {/* Dot Indicators */}
                <div className="absolute bottom-6 left-0 right-0 z-30 flex justify-center gap-2">
                  {sliders.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setCurrentSlide(idx)}
                      className={`w-2.5 h-2.5 rounded-full transition-all ${
                        idx === currentSlide ? 'bg-accent w-8' : 'bg-white/40'
                      }`}
                      aria-label={`Go to slide ${idx + 1}`}
                    ></button>
                  ))}
                </div>
              </>
            )}
          </div>
        ) : (
          /* Fallback Hero if no sliders exist */
          <div className="w-full h-full flex items-center justify-center text-center px-4 bg-gradient-to-r from-neutral-900 to-neutral-800">
            <div className="flex flex-col gap-4 text-white max-w-2xl">
              <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
                {homeContent.hero_title}
              </h1>
              <p className="text-md md:text-lg text-neutral-300 leading-relaxed">
                {homeContent.hero_description}
              </p>
              <Link
                href={homeContent.hero_cta_link || '/san-pham'}
                className="w-fit mx-auto px-8 py-3 bg-accent hover:bg-accent-dark font-bold text-xs uppercase tracking-widest rounded-md mt-4 transition-colors"
              >
                {homeContent.hero_cta_text}
              </Link>
            </div>
          </div>
        )}
      </section>

      {/* Featured Categories */}
      <section className="max-w-7xl mx-auto px-4 w-full flex flex-col gap-8">
        <div className="text-center flex flex-col gap-2">
          <span className="text-accent text-xs font-bold tracking-[0.2em] uppercase">Khám phá</span>
          <h2 className="text-2xl md:text-3.5xl font-extrabold text-primary uppercase">Danh mục sản phẩm</h2>
          <div className="w-16 h-0.5 bg-accent mx-auto mt-2"></div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 md:gap-8">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              href={`/san-pham?category=${cat.slug}`}
              className="flex flex-col justify-center items-center text-center gap-4 group p-5 md:p-6 min-h-[170px] md:min-h-[190px] bg-showroom hover:bg-white border border-neutral-100 hover:border-accent shadow-sm hover:shadow-lg rounded-2xl transition-all duration-300 cursor-pointer"
            >
              <div className="w-20 h-20 md:w-24 md:h-24 rounded-full overflow-hidden bg-neutral-50 shrink-0 border border-neutral-200 group-hover:border-accent transition-colors flex items-center justify-center">
                {cat.image_url ? (
                  <img
                    src={cat.image_url}
                    alt={cat.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                ) : (
                  <span className="text-xs text-neutral-400 font-bold">NVS</span>
                )}
              </div>
              <span className="text-sm md:text-base font-bold text-primary uppercase tracking-wide group-hover:text-accent transition-colors">
                {cat.name}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Commitments Bar */}
      <section className="bg-showroom py-12 px-4 border-y border-neutral-100 w-full">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
          {(homeContent.commitments && homeContent.commitments.length > 0
            ? homeContent.commitments
            : [
                { title: 'Hàng chính hãng', description: 'Cam kết bồi thường 200% nếu phát hiện sản phẩm giả nhái' },
                { title: 'Bảo hành rõ ràng', description: 'Chính sách bảo hành từ 3 đến 10 năm tại công trình' },
                { title: 'Tư vấn tận tâm', description: 'Khảo sát tận công trình, báo giá theo ngân sách chi tiết' },
                { title: 'Giao hàng nhanh', description: 'Giao hàng miễn phí nội thành cực nhanh trong 24h' },
                { title: 'Hỗ trợ lắp đặt', description: 'Đội ngũ thợ tay nghề cao, lắp đặt gọn gàng kỹ lưỡng' },
              ]
          ).map((item: any, idx: number) => (
            <div key={idx} className="flex flex-col items-center text-center gap-3 p-2 bg-white rounded-lg shadow-2xs hover:shadow-xs transition-shadow">
              <div className="p-3 bg-accent/10 rounded-full mb-1">
                {commitmentIcons[idx % commitmentIcons.length]}
              </div>
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-primary">{item.title}</h4>
              <p className="text-[11px] text-neutral-500 leading-relaxed max-w-xs">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-4 w-full flex flex-col gap-8">
        <div className="flex justify-between items-end border-b border-neutral-100 pb-4">
          <div className="flex flex-col gap-1">
            <span className="text-accent text-xs font-bold tracking-[0.2em] uppercase">Bộ sưu tập nổi bật</span>
            <h2 className="text-xl md:text-2xl font-extrabold text-primary uppercase">Sản phẩm tiêu biểu</h2>
          </div>
          <Link href="/san-pham" className="text-xs text-accent hover:text-accent-dark font-bold flex items-center gap-1">
            Xem tất cả <ArrowRight size={14} />
          </Link>
        </div>

        {featuredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {featuredProducts.map((p) => {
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
                    {p.is_best_seller && (
                      <span className="absolute top-3 right-3 bg-primary text-accent font-bold text-[9px] uppercase tracking-wider px-2 py-0.5 rounded-md border border-accent">
                        Best Seller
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
          <div className="text-center py-12 text-xs text-neutral-400 bg-showroom rounded-lg">
            Đang cập nhật sản phẩm nổi bật...
          </div>
        )}
      </section>

      {/* Special Combos / Bathroom Gói Giải Pháp */}
      <section className="bg-marble py-16 px-4 border-y border-neutral-200/50 w-full">
        <div className="max-w-7xl mx-auto flex flex-col gap-10">
          <div className="text-center flex flex-col gap-2">
            <span className="text-accent text-xs font-bold tracking-[0.2em] uppercase">Tiết kiệm & Đồng bộ</span>
            <h2 className="text-2xl md:text-3.5xl font-extrabold text-primary uppercase">Giải pháp Combo phòng tắm</h2>
            <div className="w-16 h-0.5 bg-accent mx-auto mt-2"></div>
            <p className="text-xs text-neutral-500 max-w-xl mx-auto leading-relaxed mt-2">
              Lựa chọn hoàn hảo giúp thiết lập đồng bộ chất liệu và màu sắc cho phòng tắm của bạn. Tiết kiệm chi phí lên đến 30% so với mua lẻ.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-4">
            {combos.map((combo) => {
              const savedAmount = combo.sale_price ? combo.price - combo.sale_price : 0;
              return (
                <div
                  key={combo.id}
                  className="flex flex-col md:flex-row bg-white rounded-2xl overflow-hidden border border-neutral-100 shadow-md hover:shadow-xl transition-all duration-300 group"
                >
                  <div className="md:w-2/5 relative aspect-video md:aspect-auto bg-neutral-100 overflow-hidden shrink-0">
                    <img
                      src={combo.image_url || 'https://images.unsplash.com/photo-1584622781564-1d987f7333c1?auto=format&fit=crop&q=80&w=800'}
                      alt={combo.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    {savedAmount > 0 && (
                      <span className="absolute top-4 left-4 bg-accent text-white font-extrabold text-[10px] px-3 py-1 rounded-full uppercase tracking-wider shadow-sm">
                        Ưu đãi lớn
                      </span>
                    )}
                  </div>
                  <div className="p-6 flex flex-col flex-grow gap-4">
                    <h3 className="text-md font-bold text-primary group-hover:text-accent transition-colors leading-snug">
                      {combo.name}
                    </h3>
                    <p className="text-xs text-neutral-500 line-clamp-3 leading-relaxed">
                      {combo.description}
                    </p>
                    <div className="flex flex-col gap-1">
                      <div className="flex items-baseline gap-2">
                        {combo.sale_price ? (
                          <>
                            <span className="text-lg font-extrabold text-primary">
                              {combo.sale_price.toLocaleString('vi-VN')} đ
                            </span>
                            <span className="text-xs text-neutral-400 line-through">
                              {combo.price.toLocaleString('vi-VN')} đ
                            </span>
                          </>
                        ) : (
                          <span className="text-md font-extrabold text-primary">
                            {combo.price.toLocaleString('vi-VN')} đ
                          </span>
                        )}
                      </div>
                      {savedAmount > 0 && (
                        <p className="text-[11px] text-emerald-600 font-semibold">
                          Tiết kiệm ngay: {savedAmount.toLocaleString('vi-VN')} đ
                        </p>
                      )}
                    </div>
                    <Link
                      href={`/combo/${combo.slug}`}
                      className="w-fit px-5 py-2.5 bg-neutral-900 hover:bg-accent text-white text-xs font-bold uppercase tracking-wider rounded-md mt-auto transition-colors flex items-center gap-1.5"
                    >
                      Xem chi tiết <ChevronRight size={14} />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Showroom / Real Project Photos */}
      <section className="max-w-7xl mx-auto px-4 w-full flex flex-col gap-8">
        <div className="text-center flex flex-col gap-2">
          <span className="text-accent text-xs font-bold tracking-[0.2em] uppercase">Không gian thực tế</span>
          <h2 className="text-2xl font-extrabold text-primary uppercase">Hình ảnh Showroom & Dự án</h2>
          <div className="w-16 h-0.5 bg-accent mx-auto mt-2"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {(homeContent.showroom_images && homeContent.showroom_images.length > 0
            ? homeContent.showroom_images
            : [
                'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800',
                'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80&w=800',
                'https://images.unsplash.com/photo-1584622781564-1d987f7333c1?auto=format&fit=crop&q=80&w=800',
              ]
          ).map((imgUrl: string, idx: number) => (
            <div key={idx} className="relative aspect-video rounded-xl overflow-hidden group shadow-sm border border-neutral-100">
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors z-10"></div>
              <img
                src={imgUrl}
                alt={`Showroom project ${idx + 1}`}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute bottom-4 left-4 z-20 text-white flex flex-col gap-0.5">
                <span className="text-[10px] font-bold text-accent tracking-widest uppercase">Hoàng Gia</span>
                <span className="text-xs font-semibold">Góc trưng bày sang trọng #{idx + 1}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SEO Blog / Latest Articles */}
      <section className="max-w-7xl mx-auto px-4 w-full flex flex-col gap-8">
        <div className="flex justify-between items-end border-b border-neutral-100 pb-4">
          <div className="flex flex-col gap-1">
            <span className="text-accent text-xs font-bold tracking-[0.2em] uppercase">Góc chia sẻ kinh nghiệm</span>
            <h2 className="text-xl md:text-2xl font-extrabold text-primary uppercase">Cẩm nang tư vấn phòng tắm</h2>
          </div>
          <Link href="/blog" className="text-xs text-accent hover:text-accent-dark font-bold flex items-center gap-1">
            Xem thêm bài viết <ArrowRight size={14} />
          </Link>
        </div>

        {posts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {posts.slice(0, 2).map((post) => (
              <div
                key={post.id}
                className="flex flex-col sm:flex-row bg-white rounded-xl overflow-hidden border border-neutral-100 shadow-2xs hover:shadow-md transition-all group"
              >
                <div className="sm:w-1/3 relative aspect-video sm:aspect-auto bg-neutral-50 overflow-hidden shrink-0">
                  <img
                    src={post.image_url}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-5 flex flex-col gap-2.5">
                  <span className="text-[9px] font-bold text-accent tracking-widest uppercase">
                    {new Date(post.created_at).toLocaleDateString('vi-VN')}
                  </span>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="text-sm font-bold text-primary group-hover:text-accent transition-colors leading-tight line-clamp-2"
                  >
                    {post.title}
                  </Link>
                  <p className="text-[11px] text-neutral-500 line-clamp-3 leading-relaxed">
                    {post.summary}
                  </p>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="text-[11px] text-primary hover:text-accent font-bold mt-auto flex items-center gap-1"
                  >
                    Đọc tiếp <ChevronRight size={12} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8 text-neutral-400 text-xs bg-showroom rounded-lg">
            Đang cập nhật bài viết cẩm nang...
          </div>
        )}
      </section>

      {/* CTA Showroom Visit booking */}
      <section className="bg-primary text-white py-14 px-4 w-full border-t border-neutral-800">
        <div className="max-w-4xl mx-auto text-center flex flex-col items-center gap-6">
          <span className="text-accent text-xs font-bold tracking-[0.3em] uppercase">Đăng ký tham quan</span>
          <h2 className="text-2xl md:text-3.5xl font-extrabold leading-tight uppercase">
            HÃY GHÉ THĂM SHOWROOM CỦA CHÚNG TÔI
          </h2>
          <p className="text-neutral-300 text-xs md:text-sm leading-relaxed max-w-xl">
            Để tận mắt cảm nhận và trải nghiệm thực tế các dòng sản phẩm bồn cầu thông minh cao cấp, sen tắm nhiệt độ mạ vàng, và mặt bàn đá nung kết độc đáo của showroom Hoàng Gia.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto mt-2">
            <Link
              href="/lien-he"
              className="px-8 py-3.5 bg-accent hover:bg-accent-dark text-white font-bold text-xs uppercase tracking-widest rounded-md transition-colors"
            >
              Liên hệ đặt lịch hẹn
            </Link>
            <a
              href={`tel:${pages?.settings?.hotline || '0987.654.321'}`}
              className="px-8 py-3.5 bg-neutral-800 hover:bg-neutral-700 text-neutral-200 hover:text-white font-bold text-xs uppercase tracking-widest rounded-md border border-neutral-700 transition-colors"
            >
              Gọi hotline ngay
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
