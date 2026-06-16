# Website Showroom Thiết Bị Vệ Sinh Cao Cấp Hoàng Gia

Website bán thiết bị vệ sinh, bồn cầu thông minh, tủ lavabo và gạch hoàn thiện nội thất. Phát triển bằng **Next.js 15 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS v4** và **Supabase Database + Auth + Storage**.

---

## 💎 Tính năng nổi bật

### 1. Phía Khách hàng (Client Website)
- **Trang chủ**: Hero banner slider động, trưng bày danh mục nổi bật, sản phẩm tiêu biểu, combo phòng tắm và các bài viết SEO.
- **Danh mục & Tìm kiếm nâng cao**: Bộ lọc sản phẩm trực quan theo thương hiệu, khoảng giá, chất liệu, màu sắc, phong cách và tình trạng kho.
- **Trang chi tiết**: Bộ sưu tập nhiều ảnh + zoom Lightbox, mô tả chi tiết bằng Markdown, bảng thông số kỹ thuật tự động cuộn ngang trên mobile, nút gọi nhanh, chat Zalo và yêu cầu báo giá.
- **Gói giải pháp Combo**: Hiển thị các combo thiết kế đồng bộ, tính toán mức tiết kiệm so với mua lẻ và gửi form báo giá nhanh.
- **Cẩm nang SEO**: Trang tin tức chuẩn cấu trúc Schema `Article` hiển thị nội dung soạn thảo từ Markdown.
- **SEO & Tối ưu hóa**: Động hóa meta title, meta description từ dữ liệu admin. Tích hợp JSON-LD cho sản phẩm, doanh nghiệp và bài viết. Tự động sinh `sitemap.xml` và `robots.txt` động.

### 2. CMS Quản trị (Admin Dashboard - `/admin`)
- **Route Guard & Đăng nhập**: Bảo vệ nghiêm ngặt bằng mật khẩu và phân quyền session. Hỗ trợ đăng nhập live (Supabase Auth) hoặc Đăng nhập nhanh Demo.
- **Quản lý Sản phẩm & Danh mục**: Thêm mới, chỉnh sửa, xóa vĩnh viễn, kéo thả ảnh, sinh slug tự động và soạn thông số dạng bảng động.
- **Quản lý Bài viết**: Trình soạn thảo văn bản Markdown có chế độ xem trước (Preview) HTML cực tiện lợi.
- **Quản lý Liên hệ & Báo giá**: Theo dõi danh sách khách hàng liên hệ và gửi yêu cầu, cập nhật trạng thái (Chờ xử lý, Đang tư vấn, Đã báo giá, Hoàn thành, Hủy), ghi chú nội bộ.
- **Cấu hình Website**: Đổi Logo, Hotline, Zalo, địa chỉ, mã nhúng bản đồ Google Maps, cấu hình Schema Organization & LocalBusiness trực tiếp trên giao diện.

---

## ⚙️ Kiến trúc Dual-Mode (Supabase & Demo Mode)

Hệ thống được thiết kế linh hoạt bằng **Data Service Layer** duy nhất:
1. **Demo Mode (LocalStorage)**: Hoạt động tự động nếu không phát hiện biến môi trường Supabase. Dữ liệu seed mẫu sang trọng sẽ được tự động khởi tạo vào `localStorage` của trình duyệt. Mọi hành động Thêm/Sửa/Xóa của Admin đều được đồng bộ và lưu trữ cục bộ, Client cập nhật tức thì.
2. **Supabase Mode (Production)**: Kích hoạt ngay khi bạn điền đầy đủ thông tin kết nối trong file `.env`. Dữ liệu sẽ chuyển sang lưu trữ đám mây an toàn, xác thực bằng Supabase Auth và lưu trữ tệp tin trên Supabase Storage.

---

## 🚀 Hướng dẫn thiết lập & Chạy dự án

### Bước 1: Khởi động dự án cục bộ
1. Cài đặt các thư viện cần thiết:
   ```bash
   npm install
   ```
2. Khởi chạy server phát triển:
   ```bash
   npm run dev
   ```
3. Mở trình duyệt truy cập:
   - Client: [http://localhost:3000](http://localhost:3000)
   - Admin CMS: [http://localhost:3000/admin](http://localhost:3000/admin) (Bấm **Đăng nhập Demo Mode** để sử dụng lập tức).

### Bước 2: Thiết lập Cơ sở dữ liệu Supabase
1. Tạo một dự án mới trên trang chủ [Supabase](https://supabase.com).
2. Vào phần **SQL Editor**, sao chép nội dung file `supabase-schema.sql` chạy để tạo cấu trúc bảng dữ liệu và thiết lập các chính sách bảo mật Row Level Security (RLS).
3. Tiếp tục sao chép nội dung file `seed-data.sql` chạy để nạp toàn bộ danh mục và sản phẩm mẫu cao cấp. (File an toàn chạy nhiều lần mà không bị lỗi trùng lặp key nhờ cấu trúc `ON CONFLICT`).
4. **Cấu hình Storage**: Vào mục **Storage** trên Supabase dashboard, tạo một bucket công khai (Public bucket) tên là `website`. Bucket này dùng để lưu trữ ảnh tải lên từ máy tính.
5. Sao chép các khóa kết nối điền vào file `.env`:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=đường_dẫn_dự_án_của_bạn
   NEXT_PUBLIC_SUPABASE_ANON_KEY=khóa_anon_key_của_bạn
   ```

---

## 📦 Hướng dẫn Deploy lên Vercel

1. Đẩy mã nguồn lên kho chứa GitHub.
2. Truy cập [Vercel](https://vercel.com) và chọn **Import Project** từ repo GitHub của bạn.
3. Ở phần **Environment Variables**, điền đầy đủ các biến môi trường kết nối Supabase:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
4. Bấm **Deploy**. Vercel sẽ tự động build và cấp phát URL công khai cho dự án của bạn.

---

## 🌿 Quy trình quản lý Git Branch (Nhánh Git)

Để đảm bảo mã nguồn an toàn khi phát triển nâng cấp tính năng, khuyến nghị duy trì cấu trúc 3 nhánh chính:

1. Nhánh `backup-source-goc`: Lưu trữ bản gốc sạch sẽ lúc bàn giao. Tuyệt đối không chỉnh sửa trực tiếp trên nhánh này.
2. Nhánh `dev`: Nhánh phát triển. Mọi tính năng mới, chỉnh sửa giao diện đều được thực hiện trên các nhánh con (feature) rồi gộp về đây để kiểm thử.
3. Nhánh `main`: Nhánh sản phẩm. Chỉ gộp từ `dev` sang khi mã nguồn đã build thành công và được kiểm duyệt không lỗi. Nhánh này kết nối trực tiếp với Vercel để tự động deploy dự án.

```mermaid
gitGraph
   commit id: "Khởi tạo bàn giao gốc"
   branch backup-source-goc
   commit id: "Lưu trữ bản bàn giao"
   checkout main
   branch dev
   commit id: "Sửa giao diện sản phẩm"
   commit id: "Tối ưu hóa SEO tags"
   checkout main
   merge dev id: "Gộp dev lên Production"
```
