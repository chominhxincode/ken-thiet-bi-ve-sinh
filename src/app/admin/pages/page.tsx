'use client';

import React, { useState, useEffect } from 'react';
import { useWebsite } from '@/context/WebsiteContext';
import { Files, Save, Plus, X, Sparkles, AlertCircle } from 'lucide-react';
import confetti from 'canvas-confetti';
import ImageUpload from '@/app/admin/components/ImageUpload';

export default function PagesCMSPage() {
  const { pages, refreshData, isLoading } = useWebsite();

  // Active page context: 'home' | 'about' | 'contact' | 'projects'
  const [activePage, setActivePage] = useState<'home' | 'about' | 'contact' | 'projects'>('home');

  // Home page form states
  const [heroTitle, setHeroTitle] = useState('');
  const [heroDescription, setHeroDescription] = useState('');
  const [heroCtaText, setHeroCtaText] = useState('');
  const [heroCtaLink, setHeroCtaLink] = useState('');
  const [commitments, setCommitments] = useState<{ title: string; description: string }[]>([]);

  // About page form states
  const [aboutTitle, setAboutTitle] = useState('');
  const [aboutBannerUrl, setAboutBannerUrl] = useState('');
  const [aboutIntroduction, setAboutIntroduction] = useState('');
  const [aboutMission, setAboutMission] = useState('');
  const [aboutVision, setAboutVision] = useState('');
  const [aboutValues, setAboutValues] = useState('');
  const [aboutShowroomImages, setAboutShowroomImages] = useState<string[]>([]);
  const [newShowroomImage, setNewShowroomImage] = useState('');

  // Contact page form states
  const [contactTitle, setContactTitle] = useState('');
  const [contactBannerUrl, setContactBannerUrl] = useState('');
  const [contactHours, setContactHours] = useState('');

  // Projects page form states
  const [projectsTitle, setProjectsTitle] = useState('');
  const [projectsBannerUrl, setProjectsBannerUrl] = useState('');
  const [projectsDescription, setProjectsDescription] = useState('');
  const [projectsGallery, setProjectsGallery] = useState<{ url: string; title: string; desc: string }[]>([]);

  // New project item state
  const [newProjImageUrl, setNewProjImageUrl] = useState('');
  const [newProjTitle, setNewProjTitle] = useState('');
  const [newProjDesc, setNewProjDesc] = useState('');

  // Toast
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const showToast = (message: string, type: 'success' | 'error' = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  // Populate form fields when context loads or tab changes
  useEffect(() => {
    if (pages) {
      if (activePage === 'home') {
        const home = pages.home || {};
        setHeroTitle(home.hero_title || '');
        setHeroDescription(home.hero_description || '');
        setHeroCtaText(home.hero_cta_text || '');
        setHeroCtaLink(home.hero_cta_link || '');
        setCommitments(home.commitments || [
          { title: 'Chính Hãng 100%', description: 'Cam kết bồi thường nếu phát hiện giả nhái' },
          { title: 'Bảo Hành Rõ Ràng', description: 'Chính sách bảo hành dài hạn' },
          { title: 'Tư Vấn Tận Tâm', description: 'Báo giá tối ưu theo ngân sách' },
          { title: 'Giao Hàng Nhanh', description: 'Miễn phí giao hàng nội thành' },
          { title: 'Hỗ Trợ Lắp Đặt', description: 'Đội ngũ thợ lắp đặt kỹ lưỡng' }
        ]);
      } else if (activePage === 'about') {
        const about = pages.about || {};
        setAboutTitle(about.title || 'Giới thiệu về chúng tôi');
        setAboutBannerUrl(about.banner_url || '');
        setAboutIntroduction(about.introduction || '');
        setAboutMission(about.mission || '');
        setAboutVision(about.vision || '');
        setAboutValues(about.values || '');
        setAboutShowroomImages(about.showroom_images || []);
      } else if (activePage === 'contact') {
        const contact = pages.contact || {};
        setContactTitle(contact.title || 'Liên Hệ Showroom');
        setContactBannerUrl(contact.banner_url || '');
        setContactHours(contact.hours || 'Thứ 2 - Chủ Nhật: 8:00 - 20:00');
      } else if (activePage === 'projects') {
        const projects = pages.projects || {};
        setProjectsTitle(projects.title || 'Dự án thực tế & Trưng bày');
        setProjectsBannerUrl(projects.banner_url || '');
        setProjectsDescription(projects.description || 'Chiêm ngưỡng các không gian phòng tắm mẫu sang trọng...');
        setProjectsGallery(projects.gallery_images || [
          { url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800', title: 'Không gian tắm Luxury Gold cổ điển', desc: 'Sự kết hợp hoàn hảo của vòi sen mạ vàng PVD và bồn cầu thông minh.' },
          { url: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80&w=800', title: 'Showroom trưng bày tủ chậu PVC', desc: 'Khu vực trưng bày các bộ tủ lavabo kháng nước tuyệt đối 100%.' },
          { url: 'https://images.unsplash.com/photo-1584622781564-1d987f7333c1?auto=format&fit=crop&q=80&w=800', title: 'Không gian tắm hiện đại Matte Black', desc: 'Vòi sen và phụ kiện sơn tĩnh điện đen nhám tối giản sang trọng.' },
          { url: 'https://images.unsplash.com/photo-1620626011761-996317b6979a?auto=format&fit=crop&q=80&w=800', title: 'Phòng tắm Penthouse diện tích lớn', desc: 'Bồn cầu thông minh tự động kết hợp với chậu lavabo đá tự nhiên.' },
          { url: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&q=80&w=800', title: 'Khu trưng bày bồn cầu thông minh', desc: 'Trực tiếp trải nghiệm thử nghiệm tính năng xả xoáy Tornado và tự xịt rửa.' },
          { url: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=800', title: 'Không gian gương LED cảm ứng', desc: 'Gương LED 3 màu sấy phá sương tự động cao cấp.' }
        ]);
      }
    }
  }, [pages, activePage]);

  // Home commitments helper
  const updateCommitment = (idx: number, field: 'title' | 'description', val: string) => {
    const updated = [...commitments];
    updated[idx][field] = val;
    setCommitments(updated);
  };

  // About gallery helper
  const addShowroomImage = () => {
    if (newShowroomImage.trim()) {
      setAboutShowroomImages([...aboutShowroomImages, newShowroomImage.trim()]);
      setNewShowroomImage('');
    }
  };
  const removeShowroomImage = (idx: number) => {
    setAboutShowroomImages(aboutShowroomImages.filter((_, i) => i !== idx));
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const { dataService } = await import('@/services/dataService');
      let payload = {};
      if (activePage === 'home') {
        payload = {
          hero_title: heroTitle,
          hero_description: heroDescription,
          hero_cta_text: heroCtaText,
          hero_cta_link: heroCtaLink,
          commitments,
          showroom_images: pages.home?.showroom_images || [],
        };
      } else if (activePage === 'about') {
        payload = {
          title: aboutTitle,
          banner_url: aboutBannerUrl,
          introduction: aboutIntroduction,
          mission: aboutMission,
          vision: aboutVision,
          values: aboutValues,
          showroom_images: aboutShowroomImages,
        };
      } else if (activePage === 'contact') {
        payload = {
          title: contactTitle,
          banner_url: contactBannerUrl,
          hours: contactHours,
        };
      } else if (activePage === 'projects') {
        payload = {
          title: projectsTitle,
          banner_url: projectsBannerUrl,
          description: projectsDescription,
          gallery_images: projectsGallery,
        };
      }

      await dataService.savePage(activePage, payload);
      confetti({ particleCount: 40, spread: 50, origin: { y: 0.8 } });
      showToast('Đã lưu ảnh vào database');
      await refreshData();
    } catch (err) {
      console.error(err);
      showToast('Có lỗi xảy ra khi lưu nội dung trang.', 'error');
    } finally {
      setSubmitting(false);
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

      {/* Selector Tabs */}
      <div className="flex bg-white border border-neutral-200 p-1.5 rounded-xl shadow-2xs select-none w-fit">
        <button
          onClick={() => setActivePage('home')}
          className={`px-5 py-2.5 text-xs font-semibold uppercase tracking-wider rounded-lg transition-colors cursor-pointer ${
            activePage === 'home' ? 'bg-accent text-white' : 'text-neutral-500 hover:text-neutral-800'
          }`}
        >
          Trang chủ showroom
        </button>
        <button
          onClick={() => setActivePage('about')}
          className={`px-5 py-2.5 text-xs font-semibold uppercase tracking-wider rounded-lg transition-colors cursor-pointer ${
            activePage === 'about' ? 'bg-accent text-white' : 'text-neutral-500 hover:text-neutral-800'
          }`}
        >
          Trang giới thiệu
        </button>
        <button
          onClick={() => setActivePage('contact')}
          className={`px-5 py-2.5 text-xs font-semibold uppercase tracking-wider rounded-lg transition-colors cursor-pointer ${
            activePage === 'contact' ? 'bg-accent text-white' : 'text-neutral-500 hover:text-neutral-800'
          }`}
        >
          Trang liên hệ
        </button>
        <button
          onClick={() => setActivePage('projects')}
          className={`px-5 py-2.5 text-xs font-semibold uppercase tracking-wider rounded-lg transition-colors cursor-pointer ${
            activePage === 'projects' ? 'bg-accent text-white' : 'text-neutral-500 hover:text-neutral-800'
          }`}
        >
          Trang dự án
        </button>
      </div>

      {/* Editor Box */}
      <div className="bg-white border border-neutral-200 rounded-xl p-6 md:p-8 shadow-2xs">
        <form onSubmit={handleSave} className="flex flex-col gap-6 text-xs text-neutral-600">
          <div className="flex items-center gap-2 border-b border-neutral-100 pb-3">
            <Sparkles size={16} className="text-accent" />
            <h2 className="text-sm font-bold text-primary uppercase tracking-wide">
              {activePage === 'home'
                ? 'Cấu hình Trang chủ'
                : activePage === 'about'
                ? 'Cấu hình Trang Giới thiệu'
                : activePage === 'contact'
                ? 'Cấu hình Trang Liên hệ'
                : 'Cấu hình Trang Dự án'}
            </h2>
          </div>

          {/* PAGE: HOME */}
          {activePage === 'home' && (
            <div className="flex flex-col gap-5">
              <span className="font-bold text-neutral-800 uppercase tracking-wide border-l-2 border-accent pl-2">Khối Hero Banner (dưới slider)</span>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-neutral-700 uppercase mb-1">Tiêu đề Hero phụ</label>
                  <input
                    type="text"
                    value={heroTitle}
                    onChange={(e) => setHeroTitle(e.target.value)}
                    placeholder="Thiết Bị Vệ Sinh Cao Cấp"
                    className="w-full border border-neutral-200 rounded p-2.5 text-xs focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-bold text-neutral-700 uppercase mb-1">Đoạn mô tả ngắn</label>
                  <input
                    type="text"
                    value={heroDescription}
                    onChange={(e) => setHeroDescription(e.target.value)}
                    placeholder="Nâng tầm thiết lập phòng tắm..."
                    className="w-full border border-neutral-200 rounded p-2.5 text-xs focus:outline-none"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-neutral-700 uppercase mb-1">Nhãn nút CTA</label>
                  <input
                    type="text"
                    value={heroCtaText}
                    onChange={(e) => setHeroCtaText(e.target.value)}
                    placeholder="Xem bộ sưu tập"
                    className="w-full border border-neutral-200 rounded p-2.5 text-xs focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-bold text-neutral-700 uppercase mb-1">Đường dẫn nút (CTA Link)</label>
                  <input
                    type="text"
                    value={heroCtaLink}
                    onChange={(e) => setHeroCtaLink(e.target.value)}
                    placeholder="/san-pham"
                    className="w-full border border-neutral-200 rounded p-2.5 text-xs focus:outline-none"
                  />
                </div>
              </div>

              {/* Commitments list */}
              <span className="font-bold text-neutral-800 uppercase tracking-wide border-l-2 border-accent pl-2 mt-2">Khối 5 Cam Kết Showroom</span>
              <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                {commitments.map((item, idx) => (
                  <div key={idx} className="border border-neutral-200 rounded-lg p-3.5 bg-neutral-50 flex flex-col gap-2.5">
                    <span className="font-extrabold text-[10px] text-accent uppercase tracking-wider">Cam kết #{idx + 1}</span>
                    <div>
                      <label className="block text-[9px] font-bold text-neutral-400 uppercase mb-0.5">Tiêu đề</label>
                      <input
                        type="text"
                        required
                        value={item.title}
                        onChange={(e) => updateCommitment(idx, 'title', e.target.value)}
                        className="w-full border border-neutral-200 rounded p-1 text-[11px] bg-white focus:outline-none font-bold text-neutral-700"
                      />
                    </div>
                    <div>
                      <label className="block text-[9px] font-bold text-neutral-400 uppercase mb-0.5">Mô tả ngắn</label>
                      <textarea
                        rows={3}
                        required
                        value={item.description}
                        onChange={(e) => updateCommitment(idx, 'description', e.target.value)}
                        className="w-full border border-neutral-200 rounded p-1 text-[10px] bg-white focus:outline-none resize-none leading-relaxed"
                      ></textarea>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* PAGE: ABOUT */}
          {activePage === 'about' && (
            <div className="flex flex-col gap-5">
              <span className="font-bold text-neutral-800 uppercase tracking-wide border-l-2 border-accent pl-2">Thông tin chung</span>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-neutral-700 uppercase mb-1">Tiêu đề trang</label>
                  <input
                    type="text"
                    required
                    value={aboutTitle}
                    onChange={(e) => setAboutTitle(e.target.value)}
                    className="w-full border border-neutral-200 rounded p-2.5 text-xs focus:outline-none font-semibold text-neutral-800"
                  />
                </div>
                <ImageUpload
                  value={aboutBannerUrl}
                  onChange={setAboutBannerUrl}
                  folder="pages"
                  label="Đường dẫn Banner ngang đầu trang"
                  maxSizeMB={3}
                  aspectRatio="video"
                />
              </div>

              <div>
                <label className="block font-bold text-neutral-700 uppercase mb-1">Văn bản giới thiệu showroom</label>
                <textarea
                  rows={4}
                  value={aboutIntroduction}
                  onChange={(e) => setAboutIntroduction(e.target.value)}
                  className="w-full border border-neutral-200 rounded p-2.5 text-xs focus:outline-none resize-none leading-relaxed"
                ></textarea>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block font-bold text-neutral-700 uppercase mb-1">Sứ mệnh công ty</label>
                  <textarea
                    rows={3}
                    value={aboutMission}
                    onChange={(e) => setAboutMission(e.target.value)}
                    className="w-full border border-neutral-200 rounded p-2.5 text-xs focus:outline-none resize-none"
                  ></textarea>
                </div>
                <div>
                  <label className="block font-bold text-neutral-700 uppercase mb-1">Tầm nhìn chiến lược</label>
                  <textarea
                    rows={3}
                    value={aboutVision}
                    onChange={(e) => setAboutVision(e.target.value)}
                    className="w-full border border-neutral-200 rounded p-2.5 text-xs focus:outline-none resize-none"
                  ></textarea>
                </div>
                <div>
                  <label className="block font-bold text-neutral-700 uppercase mb-1">Giá trị cốt lõi</label>
                  <textarea
                    rows={3}
                    value={aboutValues}
                    onChange={(e) => setAboutValues(e.target.value)}
                    className="w-full border border-neutral-200 rounded p-2.5 text-xs focus:outline-none resize-none"
                  ></textarea>
                </div>
              </div>

              {/* About Showroom Gallery manager */}
              <div className="flex flex-col gap-2.5 border-t border-neutral-100 pt-4">
                <ImageUpload
                  value=""
                  onChange={(url) => {
                    if (url) {
                      setAboutShowroomImages([...aboutShowroomImages, url]);
                    }
                  }}
                  folder="pages"
                  label="Tải lên hình ảnh thực tế showroom"
                  maxSizeMB={3}
                  aspectRatio="video"
                />

                {aboutShowroomImages.length > 0 ? (
                  <div className="flex gap-3 overflow-x-auto py-2 pr-2">
                    {aboutShowroomImages.map((url, idx) => (
                      <div key={idx} className="relative w-24 h-16 border border-neutral-200 rounded overflow-hidden shrink-0 group">
                        <img src={url} alt={`showroom ${idx}`} className="w-full h-full object-cover" />
                        <button
                          type="button"
                          onClick={() => removeShowroomImage(idx)}
                          className="absolute top-1 right-1 bg-red-600 hover:bg-red-700 text-white p-1 rounded-full shadow cursor-pointer group-hover:scale-105 transition-transform"
                        >
                          <X size={10} />
                        </button>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-[11px] text-neutral-400 italic">Chưa có ảnh showroom mẫu nào.</p>
                )}
              </div>
            </div>
          )}

          {/* PAGE: CONTACT */}
          {activePage === 'contact' && (
            <div className="flex flex-col gap-5">
              <span className="font-bold text-neutral-800 uppercase tracking-wide border-l-2 border-accent pl-2">Liên hệ</span>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-neutral-700 uppercase mb-1">Tiêu đề trang</label>
                  <input
                    type="text"
                    required
                    value={contactTitle}
                    onChange={(e) => setContactTitle(e.target.value)}
                    className="w-full border border-neutral-200 rounded p-2.5 text-xs focus:outline-none font-semibold text-neutral-800"
                  />
                </div>
                <ImageUpload
                  value={contactBannerUrl}
                  onChange={setContactBannerUrl}
                  folder="pages"
                  label="Đường dẫn Banner đầu trang"
                  maxSizeMB={3}
                  aspectRatio="video"
                />
              </div>
              <div>
                <label className="block font-bold text-neutral-700 uppercase mb-1">Khung giờ làm việc Showroom</label>
                <input
                  type="text"
                  required
                  value={contactHours}
                  onChange={(e) => setContactHours(e.target.value)}
                  placeholder="Thứ 2 - Chủ Nhật: 8:00 - 20:00"
                  className="w-full border border-neutral-200 rounded p-2.5 text-xs focus:outline-none font-semibold"
                />
              </div>
            </div>
          )}

          {/* PAGE: PROJECTS */}
          {activePage === 'projects' && (
            <div className="flex flex-col gap-5">
              <span className="font-bold text-neutral-800 uppercase tracking-wide border-l-2 border-accent pl-2">Thông tin trang dự án</span>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-neutral-700 uppercase mb-1">Tiêu đề trang</label>
                  <input
                    type="text"
                    required
                    value={projectsTitle}
                    onChange={(e) => setProjectsTitle(e.target.value)}
                    className="w-full border border-neutral-200 rounded p-2.5 text-xs focus:outline-none font-semibold text-neutral-800"
                  />
                </div>
                <ImageUpload
                  value={projectsBannerUrl}
                  onChange={setProjectsBannerUrl}
                  folder="pages"
                  label="Đường dẫn Banner đầu trang"
                  maxSizeMB={3}
                  aspectRatio="video"
                />
              </div>

              <div>
                <label className="block font-bold text-neutral-700 uppercase mb-1">Mô tả trang</label>
                <textarea
                  rows={2}
                  value={projectsDescription}
                  onChange={(e) => setProjectsDescription(e.target.value)}
                  className="w-full border border-neutral-200 rounded p-2.5 text-xs focus:outline-none resize-none leading-relaxed"
                ></textarea>
              </div>

              {/* Projects Gallery list builder */}
              <div className="flex flex-col gap-4 border-t border-neutral-100 pt-4">
                <span className="font-bold text-neutral-800 uppercase tracking-wide">Quản lý danh sách dự án thực tế</span>
                
                {/* Add new project item */}
                <div className="border border-neutral-200 rounded-xl p-4 bg-neutral-50 flex flex-col gap-3">
                  <span className="font-bold text-neutral-800 uppercase text-[10px]">Thêm không gian/dự án mới</span>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <ImageUpload
                      value={newProjImageUrl}
                      onChange={setNewProjImageUrl}
                      folder="projects"
                      label="Ảnh dự án *"
                      maxSizeMB={3}
                      aspectRatio="video"
                    />
                    <div className="flex flex-col gap-3">
                      <div>
                        <label className="block font-bold text-neutral-600 uppercase mb-1">Tên dự án *</label>
                        <input
                          type="text"
                          placeholder="Ví dụ: Phòng tắm Luxury biệt thự Sa Đéc"
                          value={newProjTitle}
                          onChange={(e) => setNewProjTitle(e.target.value)}
                          className="w-full border border-neutral-200 rounded p-2 text-xs bg-white focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block font-bold text-neutral-600 uppercase mb-1">Mô tả ngắn</label>
                        <input
                          type="text"
                          placeholder="Ví dụ: Lắp đặt bồn cầu trứng cao cấp và sen vòi Kohler..."
                          value={newProjDesc}
                          onChange={(e) => setNewProjDesc(e.target.value)}
                          className="w-full border border-neutral-200 rounded p-2 text-xs bg-white focus:outline-none"
                        />
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          if (!newProjImageUrl.trim() || !newProjTitle.trim()) {
                            showToast('Vui lòng chọn ảnh và nhập tên dự án!', 'error');
                            return;
                          }
                          setProjectsGallery([
                            ...projectsGallery,
                            { url: newProjImageUrl, title: newProjTitle, desc: newProjDesc }
                          ]);
                          setNewProjImageUrl('');
                          setNewProjTitle('');
                          setNewProjDesc('');
                          showToast('Đã thêm dự án tạm thời vào danh sách.');
                        }}
                        className="px-4 py-2 bg-neutral-900 hover:bg-accent text-white font-bold text-xs uppercase rounded transition-colors w-fit self-end cursor-pointer"
                      >
                        + Thêm vào danh sách
                      </button>
                    </div>
                  </div>
                </div>

                {/* Render list of project items */}
                {projectsGallery.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {projectsGallery.map((proj, idx) => (
                      <div key={idx} className="flex gap-3 border border-neutral-100 rounded-xl p-3 bg-white shadow-2xs relative group">
                        <div className="w-24 h-16 rounded overflow-hidden border border-neutral-200 shrink-0 bg-neutral-50 flex items-center justify-center">
                          <img src={proj.url} alt={proj.title} className="w-full h-full object-cover" />
                        </div>
                        <div className="flex flex-col gap-1 pr-6 justify-center">
                          <h4 className="font-bold text-neutral-800 text-[11px] leading-tight line-clamp-1">{proj.title}</h4>
                          <p className="text-[10px] text-neutral-500 line-clamp-2 leading-tight">{proj.desc || '---'}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            setProjectsGallery(projectsGallery.filter((_, i) => i !== idx));
                            showToast('Đã xóa dự án khỏi danh sách.');
                          }}
                          className="absolute top-2.5 right-2.5 bg-rose-50 text-rose-600 hover:bg-rose-600 hover:text-white p-1 rounded transition-colors cursor-pointer"
                          title="Xóa dự án"
                        >
                          <X size={10} />
                        </button>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-[11px] text-neutral-400 italic">Chưa có dự án nào trong danh sách. Hãy thêm dự án đầu tiên!</p>
                )}
              </div>
            </div>
          )}

          <div className="flex justify-end gap-2 border-t border-neutral-100 pt-4 mt-2">
            <button
              type="submit"
              disabled={submitting}
              className="px-6 py-3 bg-neutral-900 hover:bg-accent text-white font-bold uppercase tracking-wider rounded-md transition-colors flex items-center gap-1.5 cursor-pointer shadow-sm"
            >
              <Save size={14} />
              {submitting
                ? 'Đang lưu nội dung...'
                : `Lưu Trang ${
                    activePage === 'home'
                      ? 'Trang chủ'
                      : activePage === 'about'
                      ? 'Giới thiệu'
                      : activePage === 'contact'
                      ? 'Liên hệ'
                      : 'Dự án'
                  }`}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
