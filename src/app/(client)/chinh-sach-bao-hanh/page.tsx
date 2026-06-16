import React from 'react';
import Link from 'next/link';
import { Shield, Sparkles } from 'lucide-react';

export default function WarrantyPolicyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12 flex flex-col gap-8">
      {/* Breadcrumbs */}
      <nav className="text-xs text-neutral-400 flex items-center gap-1.5">
        <Link href="/" className="hover:text-accent">Trang chủ</Link>
        <span>/</span>
        <span className="text-neutral-600 font-medium">Chính sách bảo hành</span>
      </nav>

      <div className="bg-white border border-neutral-100 rounded-2xl p-6 md:p-10 shadow-2xs flex flex-col gap-6">
        <div className="border-b border-neutral-100 pb-4 flex flex-col gap-2">
          <span className="text-accent text-[10px] font-bold tracking-widest uppercase flex items-center gap-1">
            <Shield size={12} className="text-accent" /> Cam kết chất lượng
          </span>
          <h1 className="text-xl md:text-2xl.5 font-extrabold text-primary uppercase">Chính Sách Bảo Hành Thiết Bị</h1>
        </div>

        <div className="text-xs text-neutral-600 leading-relaxed flex flex-col gap-4">
          <p>
            Nhằm đảm bảo quyền lợi tối đa cho quý khách hàng khi mua sắm tại Showroom Hoàng Gia, toàn bộ sản phẩm thiết bị vệ sinh cao cấp (TOTO, Inax, Kohler, Grohe, Hansgrohe...) đều được hưởng chính sách bảo hành chính hãng chuẩn quốc tế tại công trình.
          </p>

          <h3 className="text-sm font-bold text-primary uppercase mt-2">1. Thời gian bảo hành theo nhóm sản phẩm</h3>
          <ul className="list-disc pl-5 flex flex-col gap-2">
            <li><strong>Phần sứ vệ sinh (bồn cầu, lavabo):</strong> Bảo hành 10 năm đối với lớp men sứ chống bám bẩn Aqua Ceramic / CeFiONtect, bảo hành ố vàng vĩnh viễn trong điều kiện làm sạch tiêu chuẩn.</li>
            <li><strong>Thiết bị điện tử (nắp rửa thông minh, gương LED):</strong> Bảo hành 2 - 3 năm đối với linh kiện điện tử, sấy sương, mắt cảm biến và hệ thống sưởi.</li>
            <li><strong>Sen cây, vòi lavabo mạ PVD Gold / sơn tĩnh điện Black:</strong> Bảo hành 5 năm đối với thân đúc đồng thau và lớp mạ chống rỉ sét bong tróc.</li>
            <li><strong>Tủ lavabo nhựa PVC đặc:</strong> Bảo hành 5 năm chống nước, cong vênh, mối mọt.</li>
            <li><strong>Phụ kiện inox 304, phụ kiện nhựa mềm:</strong> Bảo hành 2 năm.</li>
          </ul>

          <h3 className="text-sm font-bold text-primary uppercase mt-2">2. Điều kiện được bảo hành</h3>
          <ul className="list-disc pl-5 flex flex-col gap-2">
            <li>Sản phẩm còn trong thời hạn bảo hành ghi nhận trên hệ thống điện tử hoặc phiếu bảo hành giấy đi kèm.</li>
            <li>Lỗi hỏng hóc được xác định do nhà sản xuất hoặc do kỹ thuật lắp đặt của showroom.</li>
            <li>Sản phẩm chưa bị tháo dỡ, thay đổi kết cấu bởi đơn vị sửa chữa không được ủy quyền.</li>
          </ul>

          <h3 className="text-sm font-bold text-primary uppercase mt-2">3. Trường hợp từ chối bảo hành</h3>
          <ul className="list-disc pl-5 flex flex-col gap-2">
            <li>Hỏng hóc do va đập, thiên tai, hỏa hoạn trong quá trình sử dụng của gia chủ.</li>
            <li>Sử dụng các chất tẩy rửa axit cực mạnh chà sát trực tiếp làm phá hủy lớp men sứ hoặc lớp mạ PVD vàng gold.</li>
            <li>Lắp đặt sai nguồn điện thế ghi trên hướng dẫn hoặc áp lực nước vượt quá định mức cho phép.</li>
          </ul>

          <p className="mt-4 font-semibold text-neutral-800">
            Mọi thắc mắc hoặc yêu cầu kỹ thuật bảo hành tận công trình, xin vui lòng gọi ngay hotline CSKH: 0987.654.321.
          </p>
        </div>
      </div>
    </div>
  );
}
