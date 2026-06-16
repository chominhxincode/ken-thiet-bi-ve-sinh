'use client';

import React, { useState, useRef } from 'react';
import { Upload, X, Image as ImageIcon, Loader2, Link as LinkIcon, AlertCircle, CheckCircle2 } from 'lucide-react';
import { dataService, isLiveMode } from '@/services/dataService';

interface ImageUploadProps {
  value: string;
  onChange: (url: string) => void;
  folder: string;
  label?: string;
  maxSizeMB?: number;
  className?: string;
  aspectRatio?: 'video' | 'square' | 'any';
}

const compressImage = (file: File): Promise<File> => {
  return new Promise((resolve) => {
    if (file.type === 'image/svg+xml' || file.size < 150 * 1024) {
      return resolve(file); // Don't compress small images or SVG
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new window.Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const MAX_WIDTH = 1200;
        const MAX_HEIGHT = 1200;
        let width = img.width;
        let height = img.height;

        if (width > height) {
          if (width > MAX_WIDTH) {
            height = Math.round((height * MAX_WIDTH) / width);
            width = MAX_WIDTH;
          }
        } else {
          if (height > MAX_HEIGHT) {
            width = Math.round((width * MAX_HEIGHT) / height);
            height = MAX_HEIGHT;
          }
        }

        canvas.width = width;
        canvas.height = height;

        const ctx = canvas.getContext('2d');
        if (!ctx) return resolve(file);

        ctx.drawImage(img, 0, 0, width, height);

        const outputType = file.type === 'image/png' ? 'image/png' : 'image/jpeg';
        canvas.toBlob(
          (blob) => {
            if (blob) {
              const compressedFile = new File([blob], file.name.replace(/\.[^/.]+$/, "") + (outputType === 'image/jpeg' ? '.jpg' : '.png'), {
                type: outputType,
                lastModified: Date.now(),
              });
              resolve(compressedFile.size < file.size ? compressedFile : file);
            } else {
              resolve(file);
            }
          },
          outputType,
          0.8
        );
      };
      img.src = e.target?.result as string;
    };
    reader.readAsDataURL(file);
  });
};

export default function ImageUpload({
  value,
  onChange,
  folder,
  label,
  maxSizeMB = 3,
  className = '',
  aspectRatio = 'any',
}: ImageUploadProps) {
  const [loading, setLoading] = useState(false);
  const [showManual, setShowManual] = useState(false);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const triggerToast = (message: string, type: 'success' | 'error') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    await processFile(file);
  };

  const processFile = async (file: File) => {
    // Validate file type
    const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp', 'image/svg+xml'];
    if (!validTypes.includes(file.type)) {
      triggerToast('Định dạng ảnh không hợp lệ! Chỉ chấp nhận JPG, JPEG, PNG, WEBP, SVG.', 'error');
      return;
    }

    setLoading(true);
    let finalFile = file;
    try {
      if (file.type !== 'image/svg+xml') {
        finalFile = await compressImage(file);
      }
    } catch (compressErr) {
      console.warn('Image compression failed, using original file:', compressErr);
    }

    // Validate size after compression
    const limitBytes = maxSizeMB * 1024 * 1024;
    if (finalFile.size > limitBytes) {
      triggerToast(`Dung lượng ảnh vượt quá giới hạn cho phép (${maxSizeMB}MB)!`, 'error');
      setLoading(false);
      return;
    }

    try {
      const url = await dataService.uploadFile(finalFile, folder);
      onChange(url);
      triggerToast('Tải ảnh lên thành công!', 'success');
    } catch (err: any) {
      console.error('Upload error:', err);
      
      const isSupabaseConfigured = isLiveMode();
      if (isSupabaseConfigured) {
        triggerToast('Tải ảnh lên thất bại! Vui lòng kiểm tra cấu hình Supabase.', 'error');
      } else {
        try {
          const fallbackUrl = await new Promise<string>((resolve, reject) => {
            const reader = new FileReader();
            reader.onloadend = () => resolve(reader.result as string);
            reader.onerror = () => reject(new Error('FileReader failed'));
            reader.readAsDataURL(finalFile);
          });
          onChange(fallbackUrl);
          triggerToast('Upload thất bại. Đã chuyển sang chế độ Demo Mode (Base64).', 'success');
        } catch (fallbackErr) {
          triggerToast('Có lỗi xảy ra khi tải ảnh lên!', 'error');
        }
      }
    } finally {
      setLoading(false);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = async (e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file) {
      await processFile(file);
    }
  };

  const handleRemove = (e: React.MouseEvent) => {
    e.stopPropagation();
    onChange('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const getAspectClass = () => {
    if (aspectRatio === 'video') return 'aspect-video';
    if (aspectRatio === 'square') return 'aspect-square';
    return 'min-h-[140px]';
  };

  return (
    <div className={`flex flex-col gap-2 font-sans w-full ${className}`}>
      {/* Toast Alert */}
      {toast && (
        <div className={`fixed top-6 right-6 z-[9999] px-4 py-3 rounded-lg shadow-xl text-white font-bold text-xs uppercase tracking-wider flex items-center gap-2 animate-in slide-in-from-right duration-250 ${
          toast.type === 'success' ? 'bg-emerald-600' : 'bg-rose-600'
        }`}>
          {toast.type === 'success' ? <CheckCircle2 size={14} /> : <AlertCircle size={14} />}
          <span>{toast.message}</span>
        </div>
      )}

      {label && (
        <div className="flex justify-between items-center">
          <label className="block font-bold text-neutral-700 uppercase text-[11px] tracking-wide">{label}</label>
          <button
            type="button"
            onClick={() => setShowManual(!showManual)}
            className="text-[10px] text-neutral-400 hover:text-accent font-semibold flex items-center gap-1 cursor-pointer transition-colors"
          >
            <LinkIcon size={10} />
            <span>{showManual ? 'Ẩn nhập URL' : 'Nhập URL nâng cao'}</span>
          </button>
        </div>
      )}

      {showManual && (
        <div className="flex flex-col gap-1.5 animate-in slide-in-from-top-2 duration-200">
          <input
            type="text"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="Nhập đường dẫn ảnh thủ công (https://...)"
            className="w-full border border-neutral-200 rounded p-2.5 text-xs focus:outline-none focus:border-accent"
          />
        </div>
      )}

      <div
        onClick={() => !loading && fileInputRef.current?.click()}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
        className={`relative group border-2 border-dashed border-neutral-200 hover:border-accent rounded-xl bg-neutral-50/50 hover:bg-neutral-50/80 transition-all cursor-pointer flex flex-col items-center justify-center p-4 overflow-hidden select-none ${getAspectClass()}`}
      >
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          accept="image/jpeg,image/jpg,image/png,image/webp,image/svg+xml"
          className="hidden"
        />

        {value ? (
          <>
            {/* Image Preview */}
            <img
              src={value}
              alt="Uploaded Preview"
              className="w-full h-full object-contain max-h-[200px]"
            />
            {/* Delete button */}
            <button
              type="button"
              onClick={handleRemove}
              className="absolute top-2.5 right-2.5 bg-neutral-900/80 hover:bg-rose-600 text-white p-1.5 rounded-full shadow-md backdrop-blur-xs transition-colors hover:scale-105"
              title="Xóa hình ảnh"
            >
              <X size={12} />
            </button>
          </>
        ) : (
          /* Empty placeholder area */
          <div className="flex flex-col items-center gap-2.5 py-4 text-center">
            <div className="p-3 bg-white border border-neutral-100 rounded-full text-neutral-400 group-hover:text-accent group-hover:scale-105 transition-all shadow-xs">
              <Upload size={18} />
            </div>
            <div className="flex flex-col gap-0.5">
              <span className="text-xs font-bold text-neutral-600 group-hover:text-accent transition-colors">
                Kéo thả hoặc Click chọn ảnh
              </span>
              <span className="text-[10px] text-neutral-400">
                Hỗ trợ JPG, PNG, WEBP, SVG tối đa {maxSizeMB}MB
              </span>
            </div>
          </div>
        )}

        {/* Loading Overlay */}
        {loading && (
          <div className="absolute inset-0 bg-neutral-900/40 backdrop-blur-3xs flex flex-col items-center justify-center gap-2 text-white">
            <Loader2 size={24} className="animate-spin text-white" />
            <span className="text-[10px] font-bold uppercase tracking-wider">Đang tải lên...</span>
          </div>
        )}
      </div>
    </div>
  );
}
