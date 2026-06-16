'use client';

import React, { useState, useEffect } from 'react';
import { useWebsite } from '@/context/WebsiteContext';
import { Settings, Save, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';
import ImageUpload from '@/app/admin/components/ImageUpload';

export default function SettingsCMSPage() {
  const { settings, refreshData, isLoading } = useWebsite();

  // Active form section tab
  const [activeTab, setActiveTab] = useState<'general' | 'social' | 'seo'>('general');

  // General configuration state
  const [websiteName, setWebsiteName] = useState('');
  const [logoUrl, setLogoUrl] = useState('');
  const [faviconUrl, setFaviconUrl] = useState('');
  const [hotline, setHotline] = useState('');
  const [zalo, setZalo] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [googleMaps, setGoogleMaps] = useState('');

  // Social configuration state
  const [socialFacebook, setSocialFacebook] = useState('');
  const [socialYoutube, setSocialYoutube] = useState('');
  const [socialTiktok, setSocialTiktok] = useState('');

  // SEO configuration state
  const [seoTitle, setSeoTitle] = useState('');
  const [seoDescription, setSeoDescription] = useState('');
  const [ogImage, setOgImage] = useState('');
  const [schemaOrg, setSchemaOrg] = useState('');
  const [schemaLocal, setSchemaLocal] = useState('');

  // Toast
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const showToast = (message: string, type: 'success' | 'error' = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  // Hydrate states when settings loads
  useEffect(() => {
    if (settings) {
      setWebsiteName(settings.website_name || '');
      setLogoUrl(settings.logo_url === '/logo.png' ? '' : settings.logo_url || '');
      setFaviconUrl(settings.favicon_url === '/favicon.ico' ? '' : settings.favicon_url || '');
      setHotline(settings.hotline || '');
      setZalo(settings.zalo || '');
      setEmail(settings.email || '');
      setAddress(settings.address || '');
      setGoogleMaps(settings.google_maps || '');

      setSocialFacebook(settings.social_facebook || '');
      setSocialYoutube(settings.social_youtube || '');
      setSocialTiktok(settings.social_tiktok || '');

      setSeoTitle(settings.seo_title || '');
      setSeoDescription(settings.seo_description || '');
      setOgImage(settings.og_image_url || settings.og_image || '');
      setSchemaOrg(
        typeof settings.schema_org === 'object'
          ? JSON.stringify(settings.schema_org, null, 2)
          : settings.schema_org || ''
      );
      setSchemaLocal(
        typeof settings.schema_local === 'object'
          ? JSON.stringify(settings.schema_local, null, 2)
          : settings.schema_local || ''
      );
    }
  }, [settings]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    // Validate schema JSON syntax
    let parsedSchemaOrg = schemaOrg;
    let parsedSchemaLocal = schemaLocal;

    try {
      if (schemaOrg.trim()) parsedSchemaOrg = JSON.parse(schemaOrg);
    } catch (err) {
      showToast('Schema Organization JSON không hợp lệ!', 'error');
      setSubmitting(false);
      return;
    }

    try {
      if (schemaLocal.trim()) parsedSchemaLocal = JSON.parse(schemaLocal);
    } catch (err) {
      showToast('Schema LocalBusiness JSON không hợp lệ!', 'error');
      setSubmitting(false);
      return;
    }

    try {
      const { dataService } = await import('@/services/dataService');
      let logoToSave = logoUrl;
      if (logoToSave === '/logo.png') logoToSave = '';
      let faviconToSave = faviconUrl;
      if (faviconToSave === '/favicon.ico') faviconToSave = '';

      await dataService.saveSettings({
        website_name: websiteName,
        logo_url: logoToSave,
        favicon_url: faviconToSave,
        hotline,
        zalo,
        email,
        address,
        google_maps: googleMaps,
        social_facebook: socialFacebook,
        social_youtube: socialYoutube,
        social_tiktok: socialTiktok,
        seo_title: seoTitle,
        seo_description: seoDescription,
        og_image: ogImage,
        og_image_url: ogImage,
        schema_org: parsedSchemaOrg,
        schema_local: parsedSchemaLocal,
      });

      confetti({ particleCount: 50, spread: 60, origin: { y: 0.8 } });
      showToast('Đã lưu ảnh vào database');
      await refreshData();
    } catch (err) {
      console.error(err);
      showToast('Đã có lỗi xảy ra khi lưu cấu hình.', 'error');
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

      {/* Tabs */}
      <div className="flex bg-white border border-neutral-200 p-1.5 rounded-xl shadow-2xs select-none w-fit shrink-0">
        <button
          onClick={() => setActiveTab('general')}
          className={`px-5 py-2.5 text-xs font-semibold uppercase tracking-wider rounded-lg transition-colors cursor-pointer ${
            activeTab === 'general' ? 'bg-accent text-white' : 'text-neutral-500 hover:text-neutral-800'
          }`}
        >
          Thông tin chung
        </button>
        <button
          onClick={() => setActiveTab('social')}
          className={`px-5 py-2.5 text-xs font-semibold uppercase tracking-wider rounded-lg transition-colors cursor-pointer ${
            activeTab === 'social' ? 'bg-accent text-white' : 'text-neutral-500 hover:text-neutral-800'
          }`}
        >
          Mạng xã hội
        </button>
        <button
          onClick={() => setActiveTab('seo')}
          className={`px-5 py-2.5 text-xs font-semibold uppercase tracking-wider rounded-lg transition-colors cursor-pointer ${
            activeTab === 'seo' ? 'bg-accent text-white' : 'text-neutral-500 hover:text-neutral-800'
          }`}
        >
          SEO & Schema
        </button>
      </div>

      {/* Main Form Box */}
      <div className="bg-white border border-neutral-200 rounded-xl p-6 md:p-8 shadow-2xs">
        <form onSubmit={handleSave} className="flex flex-col gap-6 text-xs text-neutral-600">
          <div className="flex items-center gap-2 border-b border-neutral-100 pb-3">
            <Sparkles size={16} className="text-accent" />
            <h2 className="text-sm font-bold text-primary uppercase tracking-wide">
              {activeTab === 'general' ? 'Cấu hình thông tin liên hệ' : activeTab === 'social' ? 'Mạng xã hội liên kết' : 'Thẻ SEO & Cấu trúc Google Schema'}
            </h2>
          </div>

          {/* TAB: GENERAL */}
          {activeTab === 'general' && (
            <div className="flex flex-col gap-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-neutral-700 uppercase mb-1">Tên website chính *</label>
                  <input
                    type="text"
                    required
                    value={websiteName}
                    onChange={(e) => setWebsiteName(e.target.value)}
                    placeholder="Ken Thiết Bị Vệ Sinh"
                    className="w-full border border-neutral-200 rounded p-2.5 text-xs font-semibold text-neutral-800 focus:outline-none focus:border-accent"
                  />
                </div>
                <ImageUpload
                  value={logoUrl}
                  onChange={setLogoUrl}
                  folder="logo"
                  label="Hình ảnh Logo"
                  maxSizeMB={3}
                  aspectRatio="any"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <ImageUpload
                  value={faviconUrl}
                  onChange={setFaviconUrl}
                  folder="favicon"
                  label="Hình ảnh Favicon (Icon trình duyệt)"
                  maxSizeMB={2}
                  aspectRatio="square"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block font-bold text-neutral-700 uppercase mb-1">Hotline tư vấn showroom *</label>
                  <input
                    type="text"
                    required
                    value={hotline}
                    onChange={(e) => setHotline(e.target.value)}
                    placeholder="0987.654.321"
                    className="w-full border border-neutral-200 rounded p-2.5 text-xs font-bold text-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-bold text-neutral-700 uppercase mb-1">Số điện thoại Zalo *</label>
                  <input
                    type="text"
                    required
                    value={zalo}
                    onChange={(e) => setZalo(e.target.value)}
                    placeholder="0987654321"
                    className="w-full border border-neutral-200 rounded p-2.5 text-xs focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-bold text-neutral-700 uppercase mb-1">Địa chỉ Email liên hệ</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="contact@showroom.com"
                    className="w-full border border-neutral-200 rounded p-2.5 text-xs focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-neutral-700 uppercase mb-1">Địa chỉ Showroom trưng bày *</label>
                <input
                  type="text"
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Số 123 Đường Láng, Đống Đa, Hà Nội"
                  className="w-full border border-neutral-200 rounded p-2.5 text-xs font-semibold text-neutral-800 focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-bold text-neutral-700 uppercase mb-1">Mã nhúng bản đồ Google Maps (Iframe HTML)</label>
                <textarea
                  rows={4}
                  value={googleMaps}
                  onChange={(e) => setGoogleMaps(e.target.value)}
                  placeholder="<iframe src='https://www.google.com/maps/embed?...' width='100%' height='450' style='border:0;' allowfullscreen='' loading='lazy'></iframe>"
                  className="w-full border border-neutral-200 rounded p-2.5 text-[11px] font-mono focus:outline-none resize-none"
                ></textarea>
              </div>
            </div>
          )}

          {/* TAB: SOCIAL */}
          {activeTab === 'social' && (
            <div className="flex flex-col gap-4">
              <div>
                <label className="block font-bold text-neutral-700 uppercase mb-1">Trang Fanpage Facebook</label>
                <input
                  type="url"
                  value={socialFacebook}
                  onChange={(e) => setSocialFacebook(e.target.value)}
                  placeholder="https://facebook.com/hoanggiabathroom"
                  className="w-full border border-neutral-200 rounded p-2.5 text-xs focus:outline-none"
                />
              </div>
              <div>
                <label className="block font-bold text-neutral-700 uppercase mb-1">Kênh YouTube chính thức</label>
                <input
                  type="url"
                  value={socialYoutube}
                  onChange={(e) => setSocialYoutube(e.target.value)}
                  placeholder="https://youtube.com/c/hoanggiabathroom"
                  className="w-full border border-neutral-200 rounded p-2.5 text-xs focus:outline-none"
                />
              </div>
              <div>
                <label className="block font-bold text-neutral-700 uppercase mb-1">Kênh TikTok Showroom</label>
                <input
                  type="url"
                  value={socialTiktok}
                  onChange={(e) => setSocialTiktok(e.target.value)}
                  placeholder="https://tiktok.com/@hoanggiabathroom"
                  className="w-full border border-neutral-200 rounded p-2.5 text-xs focus:outline-none"
                />
              </div>
            </div>
          )}

          {/* TAB: SEO & SCHEMA */}
          {activeTab === 'seo' && (
            <div className="flex flex-col gap-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-neutral-700 uppercase mb-1">SEO Title mặc định</label>
                  <input
                    type="text"
                    value={seoTitle}
                    onChange={(e) => setSeoTitle(e.target.value)}
                    placeholder="Tiêu đề hiển thị Google mặc định..."
                    className="w-full border border-neutral-200 rounded p-2.5 text-xs focus:outline-none focus:border-accent"
                  />
                </div>
                <div>
                  <label className="block font-bold text-neutral-700 uppercase mb-1">SEO Description mặc định</label>
                  <input
                    type="text"
                    value={seoDescription}
                    onChange={(e) => setSeoDescription(e.target.value)}
                    placeholder="Mô tả tóm tắt tìm kiếm Google mặc định..."
                    className="w-full border border-neutral-200 rounded p-2.5 text-xs focus:outline-none focus:border-accent"
                  />
                </div>
              </div>

              <ImageUpload
                value={ogImage}
                onChange={setOgImage}
                folder="logo"
                label="OG Image (Hình ảnh chia sẻ mạng xã hội)"
                maxSizeMB={3}
                aspectRatio="video"
              />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-neutral-700 uppercase mb-1">Schema Organization JSON-LD</label>
                  <textarea
                    rows={8}
                    value={schemaOrg}
                    onChange={(e) => setSchemaOrg(e.target.value)}
                    placeholder="{\n  '@context': 'https://schema.org',\n  '@type': 'Organization',\n  ...\n}"
                    className="w-full border border-neutral-200 rounded p-2.5 text-[11px] font-mono focus:outline-none resize-none leading-relaxed"
                  ></textarea>
                </div>
                <div>
                  <label className="block font-bold text-neutral-700 uppercase mb-1">Schema LocalBusiness JSON-LD</label>
                  <textarea
                    rows={8}
                    value={schemaLocal}
                    onChange={(e) => setSchemaLocal(e.target.value)}
                    placeholder="{\n  '@context': 'https://schema.org',\n  '@type': 'LocalBusiness',\n  ...\n}"
                    className="w-full border border-neutral-200 rounded p-2.5 text-[11px] font-mono focus:outline-none resize-none leading-relaxed"
                  ></textarea>
                </div>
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
              {submitting ? 'Đang lưu cấu hình...' : 'Lưu lại toàn bộ'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
