import React from 'react';
import Link from 'next/link';
import { Truck } from 'lucide-react';

export default function ShippingPolicyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12 flex flex-col gap-8">
      {/* Breadcrumbs */}
      <nav className="text-xs text-neutral-400 flex items-center gap-1.5">
        <Link href="/" className="hover:text-accent">Trang chủ</Link>
        <span>/</span>
        <span className="text-neutral-600 font-medium">Chính sách vận chuyển</span>
      </nav>

      <div className="bg-white border border-neutral-100 rounded-2xl p-6 md:p-10 shadow-2xs flex flex-col gap-6">
        <div className="border-b border-neutral-100 pb-4 flex flex-col gap-2">
          <span className="text-accent text-[10px] font-bold tracking-widest uppercase flex items-center gap-1">
            <Truck size={12} className="text-accent" /> An toàn & Chuyên nghiệp
          </span>
          <h1 className="text-xl md:text-2xl.5 font-extrabold text-primary uppercase">Chính Sách Giao Nhận & Vận Chuyển</h1>
        </div>

        <div className="text-xs text-neutral-600 leading-relaxed flex flex-col gap-4">
          <p>
            Do đặc thù các sản phẩm bồn cầu sứ, lavabo đá, gương LED cảm ứng dễ vỡ và cồng kềnh, Showroom Hoàng Gia cung cấp quy trình đóng gói gỗ chống va đập chuyên dụng và đội ngũ xe tải vận chuyển riêng đến chân công trình:
          </p>

          <h3 className="text-sm font-bold text-primary uppercase mt-2">1. Phạm vi & Chi phí giao hàng</h3>
          <ul className="list-disc pl-5 flex flex-col gap-2">
            <li><strong>Khu vực Nội thành (Hà Nội & TP. HCM):</strong> Miễn phí vận chuyển hoàn toàn cho toàn bộ đơn hàng giá trị từ <strong>10.000.000 đ</strong> trở lên. Đơn hàng dưới mức này phí ship đồng giá 150.000đ.</li>
            <li><strong>Khu vực Ngoại thành & Tỉnh lân cận:</strong> Phí vận chuyển được tính dựa trên số km thực tế di chuyển (tính từ Showroom gần nhất), hoặc thỏa thuận trực tiếp trong hợp đồng mua hàng với mức hỗ trợ lên tới 50% chi phí.</li>
          </ul>

          <h3 className="text-sm font-bold text-primary uppercase mt-2">2. Thời gian bàn giao</h3>
          <ul className="list-disc pl-5 flex flex-col gap-2">
            <li><strong>Đơn hàng thiết bị có sẵn:</strong> Bàn giao trong vòng 24 giờ đến chân công trình kể từ khi nhận đủ tiền đặt cọc. Quý khách có thể tùy ý ấn định giờ nhận hàng cụ thể thuận tiện nhất.</li>
            <li><strong>Đơn hàng nhập khẩu / thiết kế theo yêu cầu:</strong> Thời gian dao động từ 15 đến 30 ngày (sẽ được thống nhất rõ bằng văn bản hợp đồng kinh tế).</li>
          </ul>

          <h3 className="text-sm font-bold text-primary uppercase mt-2">3. Quy trình đồng kiểm nhận hàng</h3>
          <ul className="list-disc pl-5 flex flex-col gap-2">
            <li>Khi nhân viên vận chuyển giao hàng tới công trình, quý khách hoặc người giám sát công trình bắt buộc phải tiến hành khui hộp, đồng kiểm tra bề mặt sứ (bồn cầu, lavabo) xem có bị nứt mẻ, rạn nứt hay xước xát hay không.</li>
            <li>Sau khi đồng kiểm không có lỗi trầy xước hay vỡ mẻ, hai bên tiến hành ký biên bản xác nhận giao nhận hàng hóa.</li>
            <li>Mọi khiếu nại về nứt vỡ, trầy xước sau khi ký biên bản giao nhận và nhân viên vận chuyển đã rời đi sẽ không được giải quyết miễn phí.</li>
          </ul>

          <p className="mt-4 font-semibold text-neutral-800">
            Nếu cần điều phối lịch giao nhận khẩn cấp hoặc đổi tuyến đường xe tải, vui lòng thông báo trước 4 tiếng: 0987.654.321.
          </p>
        </div>
      </div>
    </div>
  );
}
