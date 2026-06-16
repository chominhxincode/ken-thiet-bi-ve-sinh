'use client';

import React, { useState, useMemo } from 'react';
import { useWebsite } from '@/context/WebsiteContext';
import { Mail, FileText, Search, Trash2, Edit, X, Save, CheckCircle, HelpCircle } from 'lucide-react';

export default function InquiriesCMSPage() {
  const { inquiries, quoteRequests, products, combos, refreshData, isLoading } = useWebsite();

  // Active tab: 'contact' (inquiries) vs 'quote' (quote_requests)
  const [activeTab, setActiveTab] = useState<'contact' | 'quote'>('contact');

  // Filter Search
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');

  // Dialog State for editing notes/status
  const [isOpen, setIsOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [deleteTargetId, setDeleteTargetId] = useState('');
  const [deleteTargetType, setDeleteTargetType] = useState<'contact' | 'quote'>('contact');

  // Form Editing State
  const [editId, setEditId] = useState('');
  const [editStatus, setEditStatus] = useState<'pending' | 'consulting' | 'quoted' | 'completed' | 'cancelled'>('pending');
  const [editNotes, setEditNotes] = useState('');
  const [editItemDetails, setEditItemDetails] = useState<any>(null);

  // Toast
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const showToast = (message: string, type: 'success' | 'error' = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const openEditDialog = (item: any) => {
    setEditId(item.id);
    setEditStatus(item.status);
    setEditNotes(item.notes || '');
    setEditItemDetails(item);
    setIsOpen(true);
  };

  const handleSaveEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const { dataService } = await import('@/services/dataService');
      if (activeTab === 'contact') {
        await dataService.saveInquiry({
          id: editId,
          name: editItemDetails.name,
          phone: editItemDetails.phone,
          status: editStatus,
          notes: editNotes,
        });
      } else {
        await dataService.saveQuoteRequest({
          id: editId,
          name: editItemDetails.name,
          phone: editItemDetails.phone,
          target_type: editItemDetails.target_type,
          target_id: editItemDetails.target_id,
          status: editStatus,
          notes: editNotes,
        });
      }
      showToast('Cập nhật trạng thái và ghi chú thành công!');
      setIsOpen(false);
      await refreshData();
    } catch (err) {
      console.error(err);
      showToast('Có lỗi xảy ra khi cập nhật.', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  const triggerDelete = (id: string, type: 'contact' | 'quote') => {
    setDeleteTargetId(id);
    setDeleteTargetType(type);
    setIsDeleteOpen(true);
  };

  const handleDelete = async () => {
    if (!deleteTargetId) return;
    try {
      const { dataService } = await import('@/services/dataService');
      let res = false;
      if (deleteTargetType === 'contact') {
        res = await dataService.deleteInquiry(deleteTargetId);
      } else {
        res = await dataService.deleteQuoteRequest(deleteTargetId);
      }

      if (res) {
        showToast('Xóa yêu cầu thành công!');
        await refreshData();
      } else {
        showToast('Không thể xóa.', 'error');
      }
    } catch (err) {
      console.error(err);
      showToast('Có lỗi xảy ra khi xóa.', 'error');
    } finally {
      setIsDeleteOpen(false);
      setDeleteTargetId('');
    }
  };

  // Lookups helper for quote targets
  const getTargetName = (type: 'product' | 'combo', id: string) => {
    if (type === 'product') {
      const p = products.find((prod) => prod.id === id);
      return p ? `Sản phẩm: ${p.name} (${p.brand})` : 'Sản phẩm đã bị xóa';
    } else {
      const c = combos.find((comb) => comb.id === id);
      return c ? `Gói Combo: ${c.name}` : 'Combo đã bị xóa';
    }
  };

  // Filter lists
  const filteredInquiries = useMemo(() => {
    const list = activeTab === 'contact' ? inquiries : quoteRequests;
    return list.filter((item) => {
      // 1. Search filter
      if (search.trim()) {
        const q = search.toLowerCase();
        const mName = item.name.toLowerCase().includes(q);
        const mPhone = item.phone.toLowerCase().includes(q);
        const mEmail = item.email?.toLowerCase().includes(q) || false;
        const mNotes = item.notes?.toLowerCase().includes(q) || false;
        if (!mName && !mPhone && !mEmail && !mNotes) return false;
      }
      // 2. Status filter
      if (statusFilter && item.status !== statusFilter) return false;
      return true;
    });
  }, [activeTab, inquiries, quoteRequests, search, statusFilter]);

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'pending':
        return <span className="bg-amber-100 text-amber-800 text-[10px] font-bold px-2 py-0.5 rounded uppercase">Chờ xử lý</span>;
      case 'consulting':
        return <span className="bg-blue-100 text-blue-800 text-[10px] font-bold px-2 py-0.5 rounded uppercase">Đang tư vấn</span>;
      case 'quoted':
        return <span className="bg-purple-100 text-purple-800 text-[10px] font-bold px-2 py-0.5 rounded uppercase">Đã báo giá</span>;
      case 'completed':
        return <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2 py-0.5 rounded uppercase">Hoàn thành</span>;
      case 'cancelled':
        return <span className="bg-rose-100 text-rose-800 text-[10px] font-bold px-2 py-0.5 rounded uppercase">Hủy bỏ</span>;
      default:
        return <span className="bg-neutral-100 text-neutral-800 text-[10px] font-bold px-2 py-0.5 rounded uppercase">{status}</span>;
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

      {/* Tabs selectors */}
      <div className="flex bg-white border border-neutral-200 p-1.5 rounded-xl shadow-2xs select-none shrink-0 w-fit">
        <button
          onClick={() => {
            setActiveTab('contact');
            setSearch('');
            setStatusFilter('');
          }}
          className={`flex items-center gap-2 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider rounded-lg transition-colors cursor-pointer ${
            activeTab === 'contact' ? 'bg-accent text-white' : 'text-neutral-500 hover:text-neutral-800'
          }`}
        >
          <Mail size={16} /> Liên hệ tư vấn
        </button>
        <button
          onClick={() => {
            setActiveTab('quote');
            setSearch('');
            setStatusFilter('');
          }}
          className={`flex items-center gap-2 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider rounded-lg transition-colors cursor-pointer ${
            activeTab === 'quote' ? 'bg-accent text-white' : 'text-neutral-500 hover:text-neutral-800'
          }`}
        >
          <FileText size={16} /> Yêu cầu báo giá
        </button>
      </div>

      {/* Filters search */}
      <div className="bg-white border border-neutral-200 rounded-xl p-4 flex flex-col sm:flex-row gap-4 shadow-2xs">
        <div className="relative flex-grow">
          <input
            type="text"
            placeholder="Tìm theo tên khách hàng, số điện thoại, ghi chú..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 border border-neutral-200 rounded-md text-xs focus:outline-none focus:border-accent"
          />
          <Search size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400" />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="border border-neutral-200 rounded-md px-3 py-2 text-xs bg-white focus:outline-none w-full sm:w-56 text-neutral-600"
        >
          <option value="">Tất cả trạng thái</option>
          <option value="pending">Chờ xử lý</option>
          <option value="consulting">Đang tư vấn</option>
          <option value="quoted">Đã báo giá</option>
          <option value="completed">Hoàn thành</option>
          <option value="cancelled">Hủy bỏ</option>
        </select>
      </div>

      {/* Main List Grid */}
      <div className="bg-white border border-neutral-200 rounded-xl overflow-hidden shadow-2xs">
        {filteredInquiries.length > 0 ? (
          <div className="overflow-x-auto no-scrollbar">
            <table className="w-full text-xs text-left border-collapse">
              <thead>
                <tr className="border-b border-neutral-200 bg-neutral-50/50 text-neutral-400 font-extrabold uppercase">
                  <th className="py-3 px-6">Họ tên khách</th>
                  <th className="py-3 px-6">Số điện thoại</th>
                  <th className="py-3 px-6">Email</th>
                  {activeTab === 'quote' && <th className="py-3 px-6">Nội dung báo giá</th>}
                  <th className="py-3 px-6">Nội dung lời nhắn</th>
                  <th className="py-3 px-6 w-32">Ghi chú Admin</th>
                  <th className="py-3 px-6 w-28">Trạng thái</th>
                  <th className="py-3 px-6 w-28 text-right">Thao tác</th>
                </tr>
              </thead>
              <tbody>
                {filteredInquiries.map((item) => (
                  <tr key={item.id} className="border-b border-neutral-100 hover:bg-neutral-50/30">
                    <td className="py-3 px-6 font-bold text-neutral-800">{item.name}</td>
                    <td className="py-3 px-6 text-neutral-600 font-medium">{item.phone}</td>
                    <td className="py-3 px-6 text-neutral-500 font-mono text-[11px]">{item.email || '---'}</td>
                    {activeTab === 'quote' && (
                      <td className="py-3 px-6 text-neutral-700 font-semibold max-w-xs truncate">
                        {getTargetName((item as any).target_type, (item as any).target_id)}
                      </td>
                    )}
                    <td className="py-3 px-6 text-neutral-600 max-w-xs truncate leading-relaxed">
                      {item.message || '---'}
                    </td>
                    <td className="py-3 px-6 text-neutral-500 italic max-w-xs truncate font-medium">
                      {item.notes || '---'}
                    </td>
                    <td className="py-3 px-6">{getStatusLabel(item.status)}</td>
                    <td className="py-3 px-6 text-right">
                      <div className="flex justify-end gap-1.5">
                        <button
                          onClick={() => openEditDialog(item)}
                          className="p-1.5 text-neutral-500 hover:text-accent rounded-md hover:bg-neutral-50 min-h-[36px] min-w-[36px] flex items-center justify-center cursor-pointer"
                          title="Cập nhật trạng thái"
                        >
                          <Edit size={14} />
                        </button>
                        <button
                          onClick={() => triggerDelete(item.id, activeTab)}
                          className="p-1.5 text-neutral-400 hover:text-rose-600 rounded-md hover:bg-rose-50 min-h-[36px] min-w-[36px] flex items-center justify-center cursor-pointer"
                          title="Xóa yêu cầu"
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
            {activeTab === 'contact' ? (
              <Mail size={36} className="text-neutral-300 animate-pulse" />
            ) : (
              <FileText size={36} className="text-neutral-300 animate-pulse" />
            )}
            <p className="text-xs text-neutral-400">Không tìm thấy yêu cầu nào phù hợp bộ lọc.</p>
          </div>
        )}
      </div>

      {/* Edit Status/Notes Dialog */}
      {isOpen && editItemDetails && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/60 backdrop-blur-xs" onClick={() => setIsOpen(false)}></div>
          <div className="relative w-full max-w-md bg-white rounded-xl shadow-2xl p-6 md:p-8 z-10 animate-in zoom-in-95 duration-200">
            <button onClick={() => setIsOpen(false)} className="absolute top-4 right-4 text-neutral-400 hover:text-accent p-1 cursor-pointer">
              <X size={18} />
            </button>
            <h3 className="text-sm font-bold text-primary uppercase border-b border-neutral-100 pb-3 tracking-wide">
              Xử lý yêu cầu tư vấn
            </h3>

            <div className="my-4 bg-neutral-50 border border-neutral-150 p-4 rounded-lg flex flex-col gap-1.5 text-xs text-neutral-600">
              <p>Khách hàng: <strong className="text-neutral-800">{editItemDetails.name}</strong></p>
              <p>Số điện thoại: <strong className="text-neutral-800">{editItemDetails.phone}</strong></p>
              {activeTab === 'quote' && (
                <p>Nội dung cần báo giá: <strong className="text-neutral-800">{getTargetName(editItemDetails.target_type, editItemDetails.target_id)}</strong></p>
              )}
              <p className="leading-relaxed">Lời nhắn: <span className="italic">"{editItemDetails.message || 'Không có'}"</span></p>
            </div>

            <form onSubmit={handleSaveEdit} className="flex flex-col gap-4 text-xs text-neutral-600">
              <div>
                <label className="block font-bold text-neutral-700 uppercase mb-1.5">Trạng thái xử lý</label>
                <select
                  value={editStatus}
                  onChange={(e: any) => setEditStatus(e.target.value)}
                  className="w-full border border-neutral-200 rounded p-2.5 text-xs bg-white focus:outline-none"
                >
                  <option value="pending">Chờ xử lý</option>
                  <option value="consulting">Đang tư vấn</option>
                  <option value="quoted">Đã báo giá</option>
                  <option value="completed">Hoàn thành bàn giao</option>
                  <option value="cancelled">Hủy bỏ yêu cầu</option>
                </select>
              </div>

              <div>
                <label className="block font-bold text-neutral-700 uppercase mb-1.5">Ghi chú nội bộ Admin</label>
                <textarea
                  rows={4}
                  value={editNotes}
                  onChange={(e) => setEditNotes(e.target.value)}
                  placeholder="Nhập ghi chú chăm sóc khách hàng, thông tin hẹn gọi lại..."
                  className="w-full border border-neutral-200 rounded p-2.5 text-xs focus:outline-none resize-none"
                ></textarea>
              </div>

              <div className="flex gap-3 mt-4">
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="flex-1 py-3 border border-neutral-200 hover:bg-neutral-50 text-neutral-600 font-bold uppercase rounded cursor-pointer"
                >
                  Đóng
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

      {/* Delete confirmation dialog */}
      {isDeleteOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/60 backdrop-blur-xs" onClick={() => setIsDeleteOpen(false)}></div>
          <div className="relative w-full max-w-sm bg-white rounded-xl shadow-2xl p-6 text-center z-10 animate-in zoom-in-95 duration-200">
            <h3 className="text-sm font-bold text-neutral-800 uppercase tracking-wide mb-2">Xác nhận xóa yêu cầu</h3>
            <p className="text-[11px] text-neutral-500 leading-relaxed mb-6">
              Bạn có chắc chắn muốn xóa vĩnh viễn yêu cầu này khỏi hệ thống quản lý?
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
