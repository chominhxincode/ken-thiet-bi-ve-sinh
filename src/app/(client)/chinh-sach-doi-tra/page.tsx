import React from 'react';
import Link from 'next/link';
import { RefreshCw } from 'lucide-react';

export default function ReturnPolicyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12 flex flex-col gap-8">
      {/* Breadcrumbs */}
      <nav className="text-xs text-neutral-400 flex items-center gap-1.5">
        <Link href="/" className="hover:text-accent">Trang chủ</Link>
        <span>/</span>
        <span className="text-neutral-600 font-medium">Chính sách đổi trả</span>
      </nav>

      <div className="bg-white border border-neutral-100 rounded-2xl p-6 md:p-10 shadow-2xs flex flex-col gap-6">
        <div className="border-b border-neutral-100 pb-4 flex flex-col gap-2">
          <span className="text-accent text-[10px] font-bold tracking-widest uppercase flex items-center gap-1">
            <RefreshCw size={12} className="text-accent" /> Linh hoạt & Minh bạch
          </span>
          <h1 className="text-xl md:text-2xl.5 font-extrabold text-primary uppercase">Chính Sách Đổi Trả Sản Phẩm</h1>
        </div>

        <div className="text-xs text-neutral-600 leading-relaxed flex flex-col gap-4">
          <p>
            Nhằm đảm bảo sản phẩm giao đến công trình của quý khách là chuẩn mẫu mã, không sứt mẻ nứt vỡ trong quá trình vận chuyển, Showroom Hoàng Gia áp dụng chính sách đổi trả hàng hóa rõ ràng như sau:
          </p>

          <h3 className="text-sm font-bold text-primary uppercase mt-2">1. Thời gian đổi trả</h3>
          <ul className="list-disc pl-5 flex flex-col gap-2">
            <li>Đổi hàng trong vòng <strong>7 ngày</strong> kể từ thời điểm nhận hàng (áp dụng cho hàng có sẵn).</li>
            <li>Đối với hàng đặt nhập khẩu riêng (các dòng bồn cầu thông minh bản đặc biệt, sen mạ vàng cao cấp): Đổi trả lỗi sản xuất ngay khi đồng kiểm nhận hàng tại công trình.</li>
          </ul>

          <h3 className="text-sm font-bold text-primary uppercase mt-2">2. Trường hợp được đổi trả miễn phí</h3>
          <ul className="list-disc pl-5 flex flex-col gap-2">
            <li>Sản phẩm giao không đúng chủng loại, mã số, kích thước hoặc màu sắc như đã ký kết hợp đồng đặt mua.</li>
            <li>Sản phẩm bị nứt, vỡ phần sứ hoặc móp méo phần kim loại do quá trình vận chuyển của Showroom.</li>
            <li>Lỗi kỹ thuật tự phát sinh từ nhà sản xuất ngay khi cắm điện kiểm nghiệm tính năng nắp rửa tự động.</li>
          </ul>

          <h3 className="text-sm font-bold text-primary uppercase mt-2">3. Điều kiện sản phẩm đổi trả</h3>
          <ul className="list-disc pl-5 flex flex-col gap-2">
            <li>Sản phẩm chưa qua lắp đặt sử dụng, không dính xi măng, silicon hay trầy xước bề mặt.</li>
            <li>Còn nguyên vẹn hộp đựng Carton bọc xốp chống sốc ban đầu, đầy đủ sách hướng dẫn lắp đặt và bộ phụ kiện đai ốc, co nối chính hãng đi kèm.</li>
            <li>Có hóa đơn mua hàng hoặc biên bản bàn giao phiếu giao nhận của Showroom.</li>
          </ul>

          <p className="mt-4 font-semibold text-neutral-800">
            Mọi thắc mắc và yêu cầu đổi trả, vui lòng liên hệ bộ phận hỗ trợ dự án: 0987.654.321.
          </p>
        </div>
      </div>
    </div>
  );
}
