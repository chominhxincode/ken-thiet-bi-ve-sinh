-- reset-sanitary-seed.sql
-- Clean up all automotive tables and seed new sanitary ware data
-- Safe to run multiple times in Supabase SQL Editor

-- Enable UUID extension
-- create extension if not exists "uuid-ossp";

-- =========================================================
-- PART 0: INITIALIZE SCHEMA IF NOT EXISTS
-- =========================================================

-- 1. Categories
create table if not exists categories (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  slug text not null unique,
  image_url text,
  sort_order integer default 0,
  is_active boolean default true,
  created_at timestamptz default timezone('utc'::text, now()) not null
);

-- 2. Products
create table if not exists products (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  slug text not null unique,
  sku text not null unique,
  category_id uuid references categories(id) on delete set null,
  brand text,
  price numeric not null default 0,
  sale_price numeric,
  is_in_stock boolean default true,
  material text,
  color text,
  dimensions text,
  style text,
  technology text,
  origin text,
  warranty text,
  short_description text,
  description text,
  specifications jsonb default '{}'::jsonb,
  seo_title text,
  seo_description text,
  og_image text,
  is_active boolean default true,
  is_featured boolean default false,
  is_best_seller boolean default false,
  is_promotion boolean default false,
  created_at timestamptz default timezone('utc'::text, now()) not null
);

-- 3. Product Images
create table if not exists product_images (
  id uuid default gen_random_uuid() primary key,
  product_id uuid references products(id) on delete cascade not null,
  image_url text not null,
  sort_order integer default 0,
  created_at timestamptz default timezone('utc'::text, now()) not null
);

-- 4. Sliders (Hero sliders)
create table if not exists sliders (
  id uuid default gen_random_uuid() primary key,
  title text,
  description text,
  image_desktop text not null,
  image_mobile text,
  cta_text text,
  cta_link text,
  sort_order integer default 0,
  is_active boolean default true,
  created_at timestamptz default timezone('utc'::text, now()) not null
);

-- 5. Combos (Packages)
create table if not exists combos (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  slug text not null unique,
  description text,
  price numeric not null default 0,
  sale_price numeric,
  image_url text,
  is_active boolean default true,
  created_at timestamptz default timezone('utc'::text, now()) not null
);

-- 6. Combo Items
create table if not exists combo_items (
  id uuid default gen_random_uuid() primary key,
  combo_id uuid references combos(id) on delete cascade not null,
  product_id uuid references products(id) on delete cascade not null,
  quantity integer default 1,
  unique (combo_id, product_id)
);

-- 7. Posts (SEO Blog Articles)
create table if not exists posts (
  id uuid default gen_random_uuid() primary key,
  title text not null,
  slug text not null unique,
  summary text,
  content text not null,
  image_url text,
  seo_title text,
  seo_description text,
  seo_keywords text,
  og_image text,
  is_active boolean default true,
  is_featured boolean default false,
  created_at timestamptz default timezone('utc'::text, now()) not null
);

-- 8. Settings (Global configuration)
create table if not exists settings (
  key text primary key,
  value jsonb not null
);

-- 9. Page Contents (Static pages content)
create table if not exists page_contents (
  page text primary key,
  content jsonb not null
);

-- 10. Inquiries (Contact forms)
create table if not exists inquiries (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  phone text not null,
  email text,
  message text,
  status text default 'pending'::text not null,
  notes text,
  created_at timestamptz default timezone('utc'::text, now()) not null
);

-- 11. Quote Requests (Custom quotations)
create table if not exists quote_requests (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  phone text not null,
  email text,
  target_type text not null, -- 'product' or 'combo'
  target_id uuid not null,
  message text,
  status text default 'pending'::text not null,
  notes text,
  created_at timestamptz default timezone('utc'::text, now()) not null
);

-- 12. Projects
create table if not exists projects (
  id uuid default gen_random_uuid() primary key,
  title text not null,
  slug text not null unique,
  image_url text,
  description text,
  sort_order integer default 0,
  is_active boolean default true,
  created_at timestamptz default timezone('utc'::text, now()) not null
);


-- =========================================================
-- PART 1: CLEANUP AUTO TABLES & PREVIOUS RESIDUAL DATA
-- =========================================================

DO $$ 
BEGIN 
  -- Delete from old car tables if they exist using dynamic execution to prevent parse errors
  IF to_regclass('public.car_images') IS NOT NULL THEN EXECUTE 'DELETE FROM car_images'; END IF;
  IF to_regclass('public.cars') IS NOT NULL THEN EXECUTE 'DELETE FROM cars'; END IF;
  IF to_regclass('public.calculator_fees') IS NOT NULL THEN EXECUTE 'DELETE FROM calculator_fees'; END IF;
  IF to_regclass('public.calculator_versions') IS NOT NULL THEN EXECUTE 'DELETE FROM calculator_versions'; END IF;
  IF to_regclass('public.calculator_cars') IS NOT NULL THEN EXECUTE 'DELETE FROM calculator_cars'; END IF;
  IF to_regclass('public.homepage_sections') IS NOT NULL THEN EXECUTE 'DELETE FROM homepage_sections'; END IF;
  IF to_regclass('public.site_settings') IS NOT NULL THEN EXECUTE 'DELETE FROM site_settings'; END IF;

  -- Clean existing sanitary tables to ensure no residual old records
  IF to_regclass('public.combo_items') IS NOT NULL THEN EXECUTE 'DELETE FROM combo_items'; END IF;
  IF to_regclass('public.combos') IS NOT NULL THEN EXECUTE 'DELETE FROM combos'; END IF;
  IF to_regclass('public.product_images') IS NOT NULL THEN EXECUTE 'DELETE FROM product_images'; END IF;
  IF to_regclass('public.products') IS NOT NULL THEN EXECUTE 'DELETE FROM products'; END IF;
  IF to_regclass('public.categories') IS NOT NULL THEN EXECUTE 'DELETE FROM categories'; END IF;
  IF to_regclass('public.inquiries') IS NOT NULL THEN EXECUTE 'DELETE FROM inquiries'; END IF;
  IF to_regclass('public.quote_requests') IS NOT NULL THEN EXECUTE 'DELETE FROM quote_requests'; END IF;
  IF to_regclass('public.sliders') IS NOT NULL THEN EXECUTE 'DELETE FROM sliders'; END IF;
  IF to_regclass('public.posts') IS NOT NULL THEN EXECUTE 'DELETE FROM posts'; END IF;
  IF to_regclass('public.settings') IS NOT NULL THEN EXECUTE 'DELETE FROM settings'; END IF;
  IF to_regclass('public.page_contents') IS NOT NULL THEN EXECUTE 'DELETE FROM page_contents'; END IF;
  IF to_regclass('public.projects') IS NOT NULL THEN EXECUTE 'DELETE FROM projects'; END IF;
END $$;


-- =========================================================
-- PART 2: SEED NEW SANITARY WARE DATA WITH VALID UUIDS
-- =========================================================

-- 1. Insert Categories
insert into categories (id, name, slug, image_url, sort_order, is_active)
values
  ('c1000000-0000-0000-0000-000000000001', 'Bồn cầu', 'bon-cau', 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=800', 1, true),
  ('c2000000-0000-0000-0000-000000000002', 'Chậu lavabo', 'chau-lavabo', 'https://images.unsplash.com/photo-1521207418485-99c705420785?auto=format&fit=crop&q=80&w=800', 2, true),
  ('c3000000-0000-0000-0000-000000000003', 'Tủ lavabo', 'tu-lavabo', 'https://images.unsplash.com/photo-1620626011761-996317b6979a?auto=format&fit=crop&q=80&w=800', 3, true),
  ('c4000000-0000-0000-0000-000000000004', 'Gương LED', 'guong-led', 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&q=80&w=800', 4, true),
  ('c5000000-0000-0000-0000-000000000005', 'Sen cây', 'sen-cay', 'https://images.unsplash.com/photo-1585137687842-88f58b763ec8?auto=format&fit=crop&q=80&w=800', 5, true),
  ('c6000000-0000-0000-0000-000000000006', 'Vòi lavabo', 'voi-lavabo', 'https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&q=80&w=800', 6, true),
  ('c7000000-0000-0000-0000-000000000007', 'Phụ kiện phòng tắm', 'phu-kien-phong-tam', 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=800', 7, true),
  ('c8000000-0000-0000-0000-000000000008', 'Combo phòng tắm', 'combo-phong-tam', 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&q=80&w=800', 8, true),
  ('c9000000-0000-0000-0000-000000000009', 'Gạch ốp lát', 'gach-op-lat', 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800', 9, true)
on conflict (slug) do update set
  name = excluded.name,
  image_url = excluded.image_url,
  sort_order = excluded.sort_order,
  is_active = excluded.is_active;

-- 2. Insert Products (20 items)
insert into products (
  id, name, slug, sku, category_id, brand, price, sale_price, is_in_stock,
  material, color, dimensions, style, technology, origin, warranty,
  short_description, description, specifications, seo_title, seo_description,
  is_active, is_featured, is_best_seller, is_promotion
)
values
  -- Category 1: Bồn cầu (prod 1 to 3)
  (
    'd1000000-0000-0000-0000-000000000001',
    'Bồn cầu trứng cao cấp',
    'bon-cau-trung-cao-cap',
    'BC-TRUNG-01',
    'c1000000-0000-0000-0000-000000000001',
    'TOTO',
    8500000,
    6900000,
    true,
    'Men sứ nung Cefiontect chống bám bẩn',
    'Trắng sứ bóng',
    '680 x 470 x 520 mm',
    'Hiện đại, sang trọng hình quả trứng độc đáo',
    'Hệ thống xả xoáy Tornado siêu êm, tiết kiệm nước',
    'Nhật Bản',
    '10 năm phần sứ, 2 năm phụ kiện',
    'Bồn cầu một khối hình quả trứng độc đáo, thiết kế liền mạch dễ dàng vệ sinh, men sứ sáng bóng chống ố vàng vượt trội.',
    '## Bồn Cầu Trứng Cao Cấp TOTO - Đỉnh Cao Thiết Kế Phòng Tắm\nSản phẩm sở hữu kiểu dáng hình trứng tinh tế, mang lại điểm nhấn nghệ thuật độc đáo cho không gian phòng tắm của bạn:\n* **Thiết kế liền khối**: Không khe hở, giúp dễ dàng lau chùi và hạn chế tối đa vi khuẩn tích tụ.\n* **Men sứ Cefiontect độc quyền**: Bề mặt sứ siêu mịn ngăn ngừa chất bẩn bám dính, giữ bồn cầu luôn sạch bóng theo thời gian.\n* **Xả xoáy Tornado**: Dòng nước phun mạnh trực tiếp từ 2 cửa xả tạo lực hút xoáy mạnh mẽ cuốn trôi mọi cặn bẩn mà vẫn êm ái, tiết kiệm nước.',
    '{"Loại bồn cầu": "Bồn cầu 1 khối (Liền khối)", "Tâm xả": "300 mm", "Lượng nước xả": "4.5L / 3.0L", "Hệ thống xả": "Tornado Flushing", "Nắp bồn cầu": "Nắp đóng êm khít hạn chế tiếng ồn"}'::jsonb,
    'Bồn Cầu Trứng Cao Cấp TOTO Chính Hãng',
    'Mua bồn cầu trứng một khối cao cấp thương hiệu TOTO giá tốt nhất tại Đồng Tháp. Men sứ chống bám bẩn Cefiontect, bảo hành 10 năm.',
    true, true, true, true
  ),
  (
    'd1000000-0000-0000-0000-000000000002',
    'Bồn cầu thông minh cảm ứng',
    'bon-cau-thong-minh-cam-ung',
    'BC-SMART-02',
    'c1000000-0000-0000-0000-000000000001',
    'INAX',
    35000000,
    29900000,
    true,
    'Sứ Aqua Ceramic, nhựa kháng khuẩn ABS',
    'Trắng tinh khôi',
    '720 x 410 x 540 mm',
    'Tối giản công nghệ Nhật Bản',
    'Nắp rửa điện tử rửa đa chức năng, sấy khô, sưởi ấm bệ ngồi, tự động đóng mở nắp',
    'Nhật Bản',
    '10 năm phần sứ, 3 năm phần điện tử',
    'Bồn cầu thông minh tích hợp nắp rửa điện tử tự động đóng mở, tự động xả nước, sưởi ấm và sấy khô tiện nghi.',
    '## Bồn cầu thông minh INAX - Trải nghiệm vệ sinh chuẩn khách sạn 5 sao\nSản phẩm tích hợp các công nghệ thông minh tự động hoàn toàn, mang đến sự tiện lợi, an toàn và sạch sẽ tuyệt đối cho gia đình bạn:\n* **Tự động đóng mở nắp**: Cảm biến chuyển động tự mở nắp khi người dùng tiến lại gần và đóng nắp sau khi sử dụng.\n* **Vòi rửa kép kháng khuẩn**: Rửa trước và rửa sau bằng nước ấm có thể điều chỉnh áp lực, nhiệt độ và vị trí vòi phun.\n* **Sưởi ấm bệ ngồi & Sấy khô khí ấm**: Mang lại cảm giác thoải mái, ấm áp trong những ngày lạnh giá.\n* **Khử mùi tự động**: Màng lọc carbon hoạt tính tự động hoạt động giúp không khí phòng tắm luôn trong lành.',
    '{"Công suất tiêu thụ": "850W", "Nguồn điện": "220V / 50Hz", "Hệ thống xả": "Siphon mạnh mẽ", "Công nghệ men": "Aqua Ceramic 100 năm trắng sạch", "Bảng điều khiển": "Điều khiển cầm tay không dây sang trọng"}'::jsonb,
    'Bồn Cầu Thông Minh INAX Cảm Ứng Giá Tốt Nhất Đồng Tháp',
    'Đại lý phân phối bồn cầu thông minh INAX cảm ứng cao cấp, công nghệ Aqua Ceramic tự xả rửa sấy khô hiện đại.',
    true, true, false, true
  ),
  (
    'd1000000-0000-0000-0000-000000000003',
    'Bồn cầu treo tường hiện đại',
    'bon-cau-treo-tuong-hien-dai',
    'BC-TREO-03',
    'c1000000-0000-0000-0000-000000000001',
    'Viglacera',
    7200000,
    5900000,
    true,
    'Men nano kháng khuẩn phủ bóng',
    'Trắng tuyết',
    '560 x 360 x 340 mm',
    'Treo tường giấu két nước tối giản diện tích',
    'Xả xoáy hút đẩy mạnh mẽ, tiết kiệm nước tối đa',
    'Việt Nam',
    '10 năm phần sứ, 2 năm phụ kiện xả',
    'Bồn cầu treo tường với két nước âm hẳn trong tường, giúp giải phóng không gian mặt sàn dễ lau chùi gầm bệt.',
    '## Bồn Cầu Treo Tường Viglacera - Giải Pháp Cho Không Gian Tối Giản\nSự lựa chọn tối ưu cho các căn hộ chung cư hoặc phòng tắm nhỏ hẹp nhờ thiết kế giấu két nước tinh tế:\n* **Giải phóng mặt sàn**: Thân cầu được nâng cao hẳn lên cách mặt đất, tạo lối đi thông thoáng và cực kỳ dễ vệ sinh phần gầm.\n* **Két nước âm tường**: Tiết kiệm diện tích lắp đặt đáng kể, chống ồn tốt khi xả nước do được tường gạch tiêu âm.\n* **Công nghệ men Nano nung**: Chống bám bẩn, ngăn nấm mốc và bảo vệ sức khỏe người sử dụng.',
    '{"Kiểu két nước": "Két nước âm tường sắt định vị", "Tải trọng kiểm định": "400 kg lực nâng", "Nút nhấn xả": "2 chế độ xả cơ hoặc cảm ứng trên mặt tường"}'::jsonb,
    'Bồn Cầu Treo Tường Viglacera Giá Tốt',
    'Báo giá bồn cầu treo tường âm két nước Viglacera chính hãng. Tối giản diện tích phòng tắm, men chống bám bẩn siêu bền.',
    true, false, true, false
  ),

  -- Category 2: Chậu lavabo (prod 4 to 6)
  (
    'd2000000-0000-0000-0000-000000000004',
    'Chậu lavabo đặt bàn đá vân mây',
    'chau-lavabo-dat-ban-da-van-may',
    'LV-DATBAN-04',
    'c2000000-0000-0000-0000-000000000002',
    'TOTO',
    4200000,
    3600000,
    true,
    'Sứ tráng men Cefiontect nghệ thuật',
    'Vân mây xám tinh tế',
    '500 x 400 x 150 mm',
    'Lavabo đặt nổi bàn đá sang trọng',
    'Công nghệ men siêu mịn chống bám bẩn',
    'Việt Nam',
    '2 năm chính hãng',
    'Chậu rửa mặt đặt nổi trên bàn đá họa tiết vân mây tự nhiên, mang đậm phong cách sang trọng đương đại.',
    '## Chậu Lavabo Đặt Bàn TOTO Vân Mây Nghệ Thuật\nKiểu dáng oval bo góc mềm mại kết hợp hoa văn vân mây mộc mạc tinh xảo:\n* **Đặt nổi trên bàn đá**: Tôn vinh vẻ sang trọng cao cấp cho không gian nội thất phòng tắm.\n* **Chiều sâu lòng chậu rộng**: Chống bắn nước hiệu quả khi rửa mặt.\n* **Men sứ kháng khuẩn**: Vệ sinh dễ dàng không cần dùng hóa chất mạnh.',
    '{"Kiểu lắp đặt": "Đặt nổi trên bàn đá", "Đường kính lỗ xả": "45 mm", "Trọng lượng": "12 kg"}'::jsonb,
    'Chậu Lavabo Đặt Bàn Đá Vân Mây TOTO Cao Cấp',
    'Mua chậu lavabo đặt bàn đá vân mây nghệ thuật chính hãng TOTO tại Đồng Tháp. Mặt sứ bóng đẹp, chống ố màu.',
    true, true, true, false
  ),
  (
    'd2000000-0000-0000-0000-000000000005',
    'Chậu lavabo âm bàn cao cấp',
    'chau-lavabo-am-ban-cao-cap',
    'LV-AMBAN-05',
    'c2000000-0000-0000-0000-000000000002',
    'INAX',
    2800000,
    2200000,
    true,
    'Sứ nung công nghệ Aqua Ceramic',
    'Trắng bóng',
    '530 x 440 x 170 mm',
    'Lắp âm toàn phần dưới mặt đá',
    'Men siêu chống bám bẩn 100 năm Aqua Ceramic',
    'Việt Nam',
    '2 năm',
    'Chậu rửa lavabo lắp chìm dưới bề mặt đá giúp không gian bàn đá thoáng đãng, dễ lau chùi vệ sinh nước tràn.',
    '## Chậu Lavabo Âm Bàn INAX Aqua Ceramic\nThiết kế giấu vành tinh tế giúp mặt bàn đá phẳng hoàn toàn:\n* **Dễ dàng lau chùi**: Gạt thẳng nước tràn từ mặt bàn xuống lòng chậu mà không bị vướng gờ mép chậu.\n* **Tiết kiệm diện tích**: Giúp phòng tắm trông gọn gàng, thoáng rộng hơn hẳn.\n* **Chất men Aqua Ceramic**: Ngăn ngừa cặn nước hình thành vệt ố vàng.',
    '{"Lắp đặt": "Bắt giá treo âm bàn đá", "Lỗ thoát tràn": "Tích hợp lỗ thoát tràn chống tràn nước", "Đường kính xả": "44 mm"}'::jsonb,
    'Chậu Lavabo Âm Bàn INAX Aqua Ceramic Chính Hãng',
    'Showroom thiết bị vệ sinh cung cấp chậu lavabo âm bàn INAX chất men Aqua Ceramic siêu bền bỉ tại Đồng Tháp.',
    true, false, true, false
  ),
  (
    'd2000000-0000-0000-0000-000000000006',
    'Chậu lavabo tròn ceramic',
    'chau-lavabo-tron-ceramic',
    'LV-TRON-06',
    'c2000000-0000-0000-0000-000000000002',
    'Ceasar',
    1800000,
    1400000,
    true,
    'Sứ nung phủ men chống bám bẩn',
    'Trắng tuyết',
    '400 x 400 x 140 mm',
    'Đặt bàn tròn hiện đại',
    'Men tráng nano phủ bóng',
    'Đài Loan',
    '2 năm',
    'Chậu rửa mặt dáng tròn đặt nổi tinh tế, vành chậu mỏng hiện đại phù hợp cho phòng tắm xu hướng tối giản.',
    '## Chậu Rửa Lavabo Tròn Ceasar\nThiết kế hình tròn đều mềm mại, mang lại cảm giác thư thái thư giãn:\n* **Vành chậu mỏng mảnh**: Phong cách nghệ thuật tối giản châu Âu.\n* **Chất liệu sứ ceramic cao cấp**: Khả năng chịu nhiệt tốt, chống va đập rạn nứt hiệu quả.\n* **Dễ phối vòi cổ cao**: Đi kèm lý tưởng cùng các dòng vòi thân cao đặt bàn.',
    '{"Kiểu dáng": "Hình tròn", "Kích thước": "Đường kính 400mm, cao 140mm", "Phụ kiện đi kèm": "Chưa bao gồm vòi và siphong xả"}'::jsonb,
    'Chậu Lavabo Tròn Ceramic Ceasar Đặt Nổi Bàn Đá',
    'Bán chậu lavabo tròn Ceasar đặt nổi vành mỏng tinh tế giá rẻ tại Đồng Tháp. Chất liệu sứ nung bền bỉ sáng đẹp.',
    true, false, false, true
  ),

  -- Category 3: Tủ lavabo (prod 7 to 8)
  (
    'd3000000-0000-0000-0000-000000000007',
    'Tủ lavabo PVC chống nước',
    'tu-lavabo-pvc-chong-nuoc',
    'TL-PVC-07',
    'c3000000-0000-0000-0000-000000000003',
    'Hoàng Gia',
    9500000,
    7900000,
    true,
    'Tấm nhựa PVC Foam đặc dày 18mm',
    'Xám xi măng nhám hiện đại',
    '800 x 480 x 550 mm',
    'Tủ treo tường tích hợp chậu lavabo',
    'Bản lề inox 304 giảm chấn chống rỉ sét',
    'Việt Nam',
    '3 năm khung tủ, 1 năm phụ kiện',
    'Bộ tủ chậu lavabo chất liệu nhựa PVC đặc cao cấp chống cong vênh mối mọt, chống thấm nước tuyệt đối 100% trong môi trường ẩm ướt.',
    '## Bộ Tủ Chậu Lavabo Nhựa PVC Chống Nước Hoàng Gia\nGiải pháp hoàn hảo tích hợp ngăn tủ tủ đựng sữa tắm, khăn tắm bên dưới và lavabo bên trên, giữ phòng tắm sạch sẽ ngăn nắp:\n* **Kháng nước tuyệt đối**: Làm từ nhựa PVC Foam đặc không lo ẩm mốc, bong tróc hay cong vênh như gỗ công nghiệp.\n* **Phụ kiện inox 304 cao cấp**: Bản lề giảm chấn mở đóng êm nhẹ, không lo rỉ sét do hơi ẩm cao.\n* **Bề mặt sơn PU phủ bóng**: Chống bám bụi bẩn, lau chùi dầu mỡ cặn xà phòng dễ dàng.',
    '{"Khung tủ": "Nhựa PVC đặc dày 18mm", "Bản lề": "Inox 304 giảm chấn êm ái", "Kiểu dáng": "Treo tường treo chịu lực"}'::jsonb,
    'Bộ Tủ Chậu Lavabo PVC Chống Nước Giá Tốt Đồng Tháp',
    'Showroom chuyên bán bộ tủ lavabo chất liệu nhựa PVC đặc treo tường phòng tắm chống ẩm mốc cong vênh. Thiết kế đẳng cấp.',
    true, true, true, true
  ),
  (
    'd3000000-0000-0000-0000-000000000008',
    'Tủ lavabo treo tường hiện đại',
    'tu-lavabo-treo-tuong-hien-dai',
    'TL-TREO-08',
    'c3000000-0000-0000-0000-000000000003',
    'Hoàng Gia',
    8000000,
    6500000,
    true,
    'Nhựa PVC đặc sơn men bóng cao cấp',
    'Trắng tuyết vân đá',
    '700 x 460 x 500 mm',
    'Tủ chậu tân cổ điển nhẹ nhàng',
    'Ray trượt hộc kéo giảm chấn êm ái',
    'Việt Nam',
    '3 năm',
    'Hộc tủ kéo chứa đồ tiện lợi, mặt bàn bằng đá chống thấm trầy xước tích hợp chậu rửa đặt bàn.',
    '## Tủ Lavabo Treo Tường Hiện Đại Vân Đá\nMang lại điểm nhấn sang trọng nhẹ nhàng cho phòng tắm với tông màu trắng sứ vân đá bóng gương:\n* **Hộc tủ kéo tiện dụng**: Ray trượt giảm chấn kéo đẩy nhẹ nhàng giúp chứa đựng gọn gàng mỹ phẩm, dầu gội.\n* **Mặt bàn đá chống trầy**: Đá nhân tạo chịu lực cao, không ố mốc do tiếp xúc nước thường xuyên.\n* **Khung PVC đặc chịu lực**: Treo chắc chắn lên tường gạch bằng bộ nở sắt bắt chuyên dụng.',
    '{"Ray trượt": "Ray hộp giảm chấn kép", "Mặt đá": "Đá marble trắng vân mây chịu lực", "Chất liệu tủ": "PVC Foam đặc 100% chống nước"}'::jsonb,
    'Tủ Lavabo Treo Tường Hiện Đại Vân Đá Trắng',
    'Bán bộ tủ lavabo gỗ nhựa PVC treo tường có hộc kéo ray giảm chấn, mặt bàn đá vân mây trắng sứ cao cấp tại showroom Đồng Tháp.',
    true, false, false, true
  ),

  -- Category 4: Gương LED (prod 9 to 10)
  (
    'd4000000-0000-0000-0000-000000000009',
    'Gương LED cảm ứng',
    'guong-led-cam-ung',
    'G-LED-09',
    'c4000000-0000-0000-0000-000000000004',
    'Hoàng Gia',
    3200000,
    2490000,
    true,
    'Phôi gương Bỉ AGC tráng bạc 8 lớp dầy 5mm',
    'LED ánh sáng ấm/sáng trắng',
    'Đường kính 600 mm',
    'Gương tròn treo tường tích hợp LED',
    'Cảm ứng một chạm sấy gương phá sương mờ dải LED rọi viền',
    'Việt Nam',
    '2 năm thiết bị điện, 5 năm mặt gương',
    'Gương soi phòng tắm có đèn LED rọi hắt lưng sang trọng, tích hợp cảm ứng bật tắt và tính năng sấy gương tự động.',
    '## Gương LED Cảm Ứng Thông Minh - Đẳng Cấp Khách Sạn 5 Sao\nTrải nghiệm hình ảnh soi sắc nét chân thực nhờ phôi gương Bỉ cao cấp kết hợp dải LED hắt sáng nghệ thuật:\n* **Cảm ứng một chạm tiện lợi**: Chạm nhẹ nút nguồn phát sáng trực tiếp trên bề mặt gương để bật tắt LED.\n* **Chức năng phá sương (Sấy gương)**: Tự động sấy nhẹ làm ấm mặt gương giúp làm tan hơi nước bám sau khi tắm nước nóng.\n* **Chống ố mốc vượt trội**: Phôi gương AGC nhập khẩu tráng bạc không đồng chống oxy hóa ăn mòn bởi hơi ẩm ẩm nhà tắm.',
    '{"Nguồn điện": "Adapter chuyển đổi 12V an toàn", "Bảo vệ chống nước": "Đạt chuẩn IP67 an toàn điện", "Dây LED": "LED dây siêu sáng 2835 tuổi thọ 50.000 giờ"}'::jsonb,
    'Gương LED Cảm Úng Thông Minh Phòng Tắm Hoàng Gia',
    'Cung cấp gương soi đèn LED cảm ứng tích hợp sấy phá sương chống bám hơi ẩm, phôi gương Bỉ tráng bạc 8 lớp.',
    true, true, true, false
  ),
  (
    'd4000000-0000-0000-0000-000000000010',
    'Gương LED bo góc sang trọng',
    'guong-led-bo-goc-sang-trong',
    'G-LED-10',
    'c4000000-0000-0000-0000-000000000004',
    'Hoàng Gia',
    2900000,
    2190000,
    true,
    'Phôi gương Bỉ AGC dầy 5mm',
    'LED rọi hắt viền',
    '500 x 700 mm',
    'Gương chữ nhật đứng bo góc tròn',
    'Cảm ứng một chạm đèn led phát sáng',
    'Việt Nam',
    '2 năm chính hãng',
    'Gương phòng tắm hình chữ nhật bo bốn góc mềm mại, đèn LED sáng trắng rọi hắt lưng tạo độ sâu cho bức tường phòng tắm.',
    '## Gương LED Bo Góc Sang Trọng Hoàng Gia\nSự kết hợp hoàn hảo giữa thiết kế đứng thanh lịch và công nghệ ánh sáng hiện đại:\n* **Thiết kế bo góc**: Các góc được mài bo tròn mềm mại nghệ thuật, giảm bớt sự thô cứng của góc vuông.\n* **Đèn LED rọi ngược viền**: Tạo dải hào quang sáng dịu hắt tường, không gây chói mắt khi sử dụng vào ban đêm.\n* **Khung treo nhôm**: Khung nhôm chịu lực lắp sẵn phía sau giúp treo gương dễ dàng, chắc chắn lên tường.',
    '{"Kích thước": "Rộng 50cm, cao 70cm, dày 5mm", "Kiểu bật": "Cảm ứng hồng ngoại chạm nhẹ", "Màu LED": "Trung tính 4000K ấm áp"}'::jsonb,
    'Gương LED Bo Góc Phòng Tắm Showroom Hoàng Gia',
    'Mua gương đèn LED chữ nhật đứng bo góc treo lavabo rửa mặt giá ưu đãi tại Đồng Tháp. Chống ẩm mốc ố mép gương.',
    true, false, false, true
  ),

  -- Category 5: Sen cây (prod 11 to 12)
  (
    'd5000000-0000-0000-0000-000000000011',
    'Sen cây nóng lạnh mạ PVD',
    'sen-cay-nong-lanh-ma-pvd',
    'SC-PVD-11',
    'c5000000-0000-0000-0000-000000000005',
    'Kohler',
    15500000,
    12900000,
    true,
    'Đồng thau đúc nguyên khối mạ PVD Gold',
    'Vàng Gold sang trọng',
    'Thân cây điều chỉnh 850 - 1200 mm',
    'Thiết kế tân cổ điển luxury',
    'Van trộn nước đĩa sứ chịu lực trộn khí Air-injection bát sen',
    'Đức',
    '5 năm củ trộn, 2 năm phụ kiện dây sen',
    'Củ sen đồng đúc đầm tay mạ PVD vàng gold champagne hoàng gia bát sen trần ngập khí massage thư giãn.',
    '## Sen Cây Tắm Nóng Lạnh Kohler Mạ PVD Vàng Gold\nTrải nghiệm tắm xả đẳng cấp Spa resort ngay tại nhà với sen cây tắm đứng đúc từ đồng thau nguyên chất mạ PVD bền bỉ:\n* **Công nghệ mạ PVD Gold**: Cho lớp phủ bề mặt vàng champagne sáng bóng như gương, chống trầy xước mài mòn ăn mòn vượt trội gấp 3 lần.\n* **Đồng thau nguyên khối**: Hàm lượng chì cực thấp dưới mức tiêu chuẩn quốc tế an toàn tuyệt đối cho sức khỏe nguồn nước.\n* **Trộn khí vào nước (Air-injection)**: Hòa lẫn không khí vào hạt nước rơi giúp hạt nước to mềm mại, tạo áp lực xả massage êm ái mà tiết kiệm nước.',
    '{"Chế độ xả": "3 chế độ bát sen trần, sen tay, vòi xả chậu thấp", "Van lõi trộn": "Đĩa sứ Ceramic bền bỉ chịu áp suất cao", "Dây sen": "Dây sen nhựa mịn màng chống xoắn rối dây"}'::jsonb,
    'Sen Cây Nóng Lạnh Kohler Mạ Vàng PVD Chính Hãng',
    'Đại lý phân phối sen cây tắm nóng lạnh Kohler mạ vàng PVD cao cấp tại Đồng Tháp. Đồng thau đúc bền bỉ bảo hành 5 năm.',
    true, true, true, true
  ),
  (
    'd5000000-0000-0000-0000-000000000012',
    'Sen cây nhiệt độ thông minh',
    'sen-cay-nhiet-do-thong-minh',
    'SC-SMART-12',
    'c5000000-0000-0000-0000-000000000005',
    'Grohe',
    24000000,
    19900000,
    true,
    'Đồng đúc, mạ Crom-Niken bóng',
    'Chrome bạc gương',
    'Bát sen vuông lớn 310 mm',
    'Tối giản công nghệ hiện đại',
    'Khóa nhiệt độ an toàn 38 độ C, nút bấm chọn chế độ SmartControl',
    'Đức',
    '5 năm',
    'Sen tắm đứng thông minh khóa nhiệt độ nước ổn định tự động, nút nhấn phím đàn chọn chế độ tắm SmartControl vô cùng độc đáo.',
    '## Sen Cây Nhiệt Độ Thông Minh Grohe SmartControl\nĐỉnh cao công nghệ tắm sen đứng thông minh tự động khóa an toàn nhiệt độ:\n* **Khóa nhiệt độ 38°C**: Tự động cân bằng áp lực nóng lạnh để giữ nhiệt độ nước luôn ổn định, tránh bị bỏng khi mở vòi.\n* **Nút bấm SmartControl**: Nhấn nút bật tắt dòng nước và xoay nút để điều chỉnh lưu lượng nước mạnh nhẹ của bát sen hoặc tay sen tiện lợi.\n* **Bát sen vuông siêu lớn**: Diện tích xả nước rộng bao phủ trọn vẹn cơ thể, tạo cảm giác tắm mưa rào thiên nhiên.',
    '{"Công nghệ củ sen": "Grohe TurboStat khóa nhiệt trong 0.3 giây", "Lớp mạ bề mặt": "Grohe StarLight sáng bóng như gương", "Bát sen": "Grohe Rainshower 310mm bát sen kim loại"}'::jsonb,
    'Sen Cây Khóa Nhiệt Độ Grohe SmartControl Nhập Khẩu Đức',
    'Báo giá sen cây tắm khóa nhiệt độ thông minh Grohe nút nhấn SmartControl chính hãng tại Đồng Tháp. Công nghệ cao cấp châu Âu.',
    true, true, false, false
  ),

  -- Category 6: Vòi lavabo (prod 13 to 14)
  (
    'd6000000-0000-0000-0000-000000000013',
    'Vòi lavabo mạ PVD',
    'voi-lavabo-ma-pvd',
    'V-PVD-13',
    'c6000000-0000-0000-0000-000000000006',
    'Kohler',
    3800000,
    2900000,
    true,
    'Đồng thau, mạ PVD Gold champagne',
    'Vàng Gold bóng',
    'Chiều cao vòi 150 mm',
    'Tối giản sang trọng',
    'Lõi van sứ gật gù bền bỉ đầu tạo bọt Neoperl',
    'Đức',
    '5 năm',
    'Vòi chậu rửa lavabo nóng lạnh thân lùn đặt trên chậu sứ hoặc bàn đá, mạ màu vàng sang trọng đồng màu sen cây.',
    '## Vòi Lavabo Nóng Lạnh Kohler Mạ Vàng PVD\nKiểu dáng thanh lịch thiết kế dòng nước êm ái chống bắn tóe hiệu quả:\n* **Mạ PVD vàng Gold**: Công nghệ phủ chân không chống mài mòn trầy xước, dễ lau chùi sạch vết bám cặn nước.\n* **Van đĩa sứ chịu lực**: Đảm bảo tuổi thọ đóng mở đóng 500.000 lần không lo rò rỉ rỉ nước.\n* **Đầu vòi tạo bọt Thụy Sĩ**: Hòa trộn không khí tạo dòng nước sủi bọt êm ái xốp mịn, giảm tiếng ồn.',
    '{"Hệ thống vòi": "Nóng lạnh 2 đường nước cấp", "Chiều cao đầu vòi xả": "110 mm", "Áp lực nước": "0.05 MPa ~ 0.75 MPa"}'::jsonb,
    'Vòi Lavabo Nóng Lạnh Kohler Mạ PVD Vàng Gold',
    'Mua vòi chậu rửa mặt lavabo nóng lạnh Kohler mạ vàng PVD Gold chính hãng giá ưu đãi tại Đồng Tháp. Chất liệu đồng thau bền chắc.',
    true, false, true, false
  ),
  (
    'd6000000-0000-0000-0000-000000000014',
    'Vòi lavabo cổ cao',
    'voi-lavabo-co-cao',
    'V-COCAO-14',
    'c6000000-0000-0000-0000-000000000006',
    'INAX',
    2500000,
    1990000,
    true,
    'Đồng thau mạ Chrome-Niken',
    'Bạc sáng gương',
    'Chiều cao vòi 300 mm',
    'Cổ ngỗng cao lắp lavabo đặt nổi',
    'Đầu vòi sủi bọt xoay hướng dòng xả',
    'Việt Nam',
    '2 năm',
    'Vòi lavabo thân cao chuyên dụng đi kèm cho các dòng chậu lavabo đặt nổi bàn đá, thiết kế thanh lịch mảnh dẻ.',
    '## Vòi Lavabo Cổ Cao INAX Nóng Lạnh\nThiết kế thân vòi cao thanh thoát chuyên dùng cho chậu rửa lavabo đặt nổi trên bàn đá:\n* **Chiều cao thân 300mm**: Cho tầm nước xả xa rơi gọn gàng vào lòng chậu lavabo đặt nổi cao vành chậu.\n* **Đồng thau đúc dầy dặn**: Thân vòi nặng đầm tay, chịu áp lực nước cao chống rạn nứt nứt vỡ đường ống.\n* **Bề mặt mạ sáng bóng**: Lớp mạ Chrome và Niken dầy sáng đẹp lấp lánh dễ cọ rửa bụi bẩn.',
    '{"Chiều cao thân vòi": "300 mm", "Độ với vòi xả": "165 mm", "Cơ cấu điều chỉnh": "Tay gật gù đóng mở gốm sứ Ceramic"}'::jsonb,
    'Vòi Lavabo Cổ Cao INAX Lắp Chậu Đặt Nổi Bàn Đá',
    'Đại lý bán vòi lavabo cổ cao INAX nóng lạnh chính hãng giá tốt tại Đồng Tháp. Vòi thân cao đặt bàn đá vân mây sang trọng.',
    true, false, false, true
  ),

  -- Category 7: Phụ kiện phòng tắm (prod 15 to 16)
  (
    'd7000000-0000-0000-0000-000000000015',
    'Kệ phụ kiện phòng tắm inox',
    'ke-phu-kien-phong-tam-inox',
    'PK-INOX-15',
    'c7000000-0000-0000-0000-000000000007',
    'TOTO',
    1500000,
    1200000,
    true,
    'Inox 304 không rỉ siêu chịu lực',
    'Bạc sáng bóng',
    '600 x 120 x 150 mm',
    'Giàn vắt khăn đa năng gắn tường',
    'Hàn CNC công nghệ cao, vít lở giấu chân tường',
    'Việt Nam',
    '5 năm hoen rỉ',
    'Kệ giàn treo vắt khăn đa năng kết hợp giá để đồ dùng gấp gọn inox SUS 304 chống rỉ sét bền đẹp vĩnh viễn.',
    '## Kệ Giàn Khăn Đa Năng Inox 304 TOTO\nPhụ kiện thiết thực cho phòng tắm gọn gàng tối ưu hóa diện tích bức tường trống:\n* **Inox 304 đúc đặc**: Chịu tải trọng cao lên tới 25kg thoải mái xếp dầu gội, khăn tắm quần áo sạch.\n* **Thiết kế 2 tầng thông minh**: Tầng trên để đồ gấp khô ráo, tầng dưới tích hợp các móc treo và thanh treo khăn ẩm nhanh khô.\n* **Chống chịu nước cực tốt**: Không ẩm mốc bong tróc lớp mạ bề mặt trong môi trường ẩm ướt hơi nước nóng nhà tắm.',
    '{"Chất liệu": "Thép không gỉ SUS 304", "Kích thước thanh inox": "Bản dày 1.2mm chắc chắn", "Thiết bị kèm": "Ốc nở inox bắt tường gạch"}'::jsonb,
    'Kệ Giàn Treo Khăn Nhà Tắm Inox 304 TOTO',
    'Bán kệ giàn khăn tắm đa năng inox 304 cao cấp thương hiệu TOTO tại showroom Đồng Tháp. Không rỉ sét, chịu lực tốt.',
    true, false, false, false
  ),
  (
    'd7000000-0000-0000-0000-000000000016',
    'Bộ phụ kiện phòng tắm 6 món',
    'bo-phu-kien-phong-tam-6-mon',
    'PK-BO6-16',
    'c7000000-0000-0000-0000-000000000007',
    'Viglacera',
    2200000,
    1790000,
    true,
    'Đồng thau đúc kết hợp Inox 304 mạ Chrome',
    'Bạc Chrome bóng',
    'Kích thước đồng bộ tissue',
    'Đồng bộ chi tiết phòng tắm hiện đại',
    'Lớp mạ chrome chống ố mốc ăn mòn bắt tường chắc chắn',
    'Việt Nam',
    '3 năm chính hãng',
    'Bộ phụ kiện trọn gói 6 món bao gồm thanh vắt khăn, lô giấy vệ sinh, kệ kính cốc đánh răng và kệ xà phòng tiện nghi.',
    '## Bộ Phụ Kiện Phòng Tắm 6 Món Đồng Bộ Viglacera\nĐầy đủ các món thiết yếu giúp hoàn thiện lắp đặt công năng cho phòng vệ sinh một cách nhanh chóng và thẩm mỹ nhất:\n1. **Thanh vắt khăn đơn**: Vắt khăn mặt, khăn tắm tiện lợi.\n2. **Hộp đựng lô giấy**: Có nắp che chắn chống ướt giấy vệ sinh khi tắm.\n3. **Kệ kính lavabo**: Đặt dưới gương soi chứa sữa rửa mặt mỹ phẩm.\n4. **Kệ xà phòng bánh**: Có lỗ thoát nước chống chảy xà phòng.\n5. **Kệ đựng cốc đánh răng**: Tặng kèm cốc thủy tinh cao cấp.\n6. **Móc treo quần áo**: Tiện lợi vắt đồ treo sau cánh cửa.',
    '{"Số chi tiết": "6 món phụ kiện", "Chất liệu lõi": "Đồng và Inox chịu lực", "Bề mặt phủ": "Chrome-Niken chống bám bẩn vân tay"}'::jsonb,
    'Bộ Phụ Kiện Phòng Tắm 6 Món Viglacera Đồng Bộ',
    'Báo giá bộ phụ kiện thiết bị phòng tắm 6 món chính hãng Viglacera tại Đồng Tháp. Lắp đặt đầy đủ tiện nghi, giá rẻ bền đẹp.',
    true, false, true, false
  ),

  -- Category 9: Gạch ốp lát (prod 17 to 18)
  (
    'd9000000-0000-0000-0000-000000000017',
    'Gạch ốp lát vân marble',
    'gach-op-lat-van-marble',
    'G-MARBLE-17',
    'c9000000-0000-0000-0000-000000000009',
    'Hoàng Gia',
    380000,
    320000,
    true,
    'Xương gạch bán sứ Porcelain chịu lực',
    'Trắng vân mây xám nhẹ',
    '600 x 1200 mm',
    'Gạch khổ lớn ốp tường lát sàn hiện đại',
    'Bề mặt phủ men vi tinh siêu bóng chống thấm hút nước',
    'Việt Nam',
    '10 năm độ bền màu',
    'Gạch ốp lát Porcelain khổ lớn 60x120cm vân đá cẩm thạch trắng sang trọng mang lại cảm giác rộng rãi như showroom khách sạn.',
    '## Gạch Porcelain 60x120cm Vân Đá Cẩm Thạch Marble\nĐem đến diện mạo lộng lẫy tráng lệ cho không gian phòng tắm của gia đình:\n* **Khổ lớn 600x1200mm**: Giảm thiểu tối đa các đường chỉ mạch gạch nối, tạo bề mặt sàn tường liền khối mở rộng diện tích.\n* **Xương gạch Porcelain đặc**: Độ hút nước cực thấp dưới 0.1%, chịu áp lực va đập lớn chống nứt vỡ rêu mốc bám bẩn.\n* **Men bóng chống xước**: Phủ men bóng gương tạo độ tương phản ánh sáng đèn LED gương lung linh đẹp mắt.',
    '{"Quy cách đóng thùng": "Thùng 2 viên = 1.44 m2", "Trọng lượng thùng": "32 kg", "Độ hút nước": "E < 0.1% chống thấm tuyệt đối"}'::jsonb,
    'Gạch Ốp Lát Vân Marble Trắng Khổ Lớn 60x120cm',
    'Cung cấp gạch Porcelain vân đá marble cẩm thạch trắng ốp tường lát nền nhà vệ sinh tại Đồng Tháp. Chất lượng xương đá chịu lực tốt.',
    true, false, true, true
  ),
  (
    'd9000000-0000-0000-0000-000000000018',
    'Gạch phòng tắm chống trơn',
    'gach-phong-tam-chong-tron',
    'G-CHONGTRON-18',
    'c9000000-0000-0000-0000-000000000009',
    'Hoàng Gia',
    290000,
    240000,
    true,
    'Xương gạch Ceramic mài cạnh',
    'Xám xi măng Matt mịn',
    '600 x 600 mm',
    'Gạch lát nền chống trơn trượt tối giản',
    'Bề mặt phủ men Matt hạt cát Sugar tạo độ ma sát cao',
    'Việt Nam',
    '10 năm',
    'Gạch lát nền nhà vệ sinh kích thước 60x60cm bề mặt nhám mờ màu xám bê tông, chống trơn trượt an toàn tối đa cho trẻ em và người già.',
    '## Gạch Lát Nền Chống Trơn Sugar Xám Bê Tông\nLựa chọn an toàn hàng đầu cho khu vực phòng tắm ẩm ướt thường xuyên tiếp xúc xà phòng:\n* **Men Matt nhám hạt Sugar**: Công nghệ phủ men cát hạt sần nhẹ tạo ma sát lớn khi chân tiếp xúc ướt, ngăn ngừa trượt ngã.\n* **Màu sắc xám bê tông**: Xu hướng thiết kế tối giản châu Âu, giấu vết cặn nước bẩn hiệu quả giúp phòng tắm trông luôn sạch sẽ.\n* **Mài cạnh chuẩn chỉ**: Cho đường ron siêu mảnh đều tăm tắp dễ lau chùi.',
    '{"Kích thước": "600 x 600 mm", "Diện tích đóng": "Hộp 4 viên = 1.44 m2", "Bề mặt": "Nhám mờ men Matt chống xước"}'::jsonb,
    'Gạch Lát Nền Nhà Tắm Chống Trơn Xám Bê Tông',
    'Báo giá gạch lát nền nhà tắm chống trượt bề mặt nhám xám bê tông sang trọng tại Đồng Tháp. Giao hàng tận công trình.',
    true, false, false, false
  ),

  -- Category 8: Combo phòng tắm (prod 19 to 20 as catalog products)
  (
    'd8000000-0000-0000-0000-000000000019',
    'Combo phòng tắm hiện đại',
    'combo-phong-tam-hien-dai-prod',
    'CB-HIENDAI-19',
    'c8000000-0000-0000-0000-000000000008',
    'Hoàng Gia',
    41500000,
    34900000,
    true,
    'Men sứ Aqua Ceramic, đồng thau mạ PVD, nhựa PVC chống nước',
    'Trắng / Xám ghi / Vàng Gold phối hợp',
    'Phù hợp phòng tắm diện tích 4 - 8m2',
    'Hiện đại sang trọng đẳng cấp',
    'Nắp bồn cầu đóng êm xả xoáy, sấy gương cảm ứng, van sen trộn bọt ngậm khí chống ồn',
    'Việt Nam & Đức liên doanh',
    'Đồng bộ chính hãng theo từng cấu phần thiết bị',
    'Giải pháp phòng tắm cao cấp phối sẵn đồng bộ bao gồm: Bồn cầu trứng, tủ lavabo PVC chống nước, gương LED tròn, sen cây mạ vàng và vòi nóng lạnh đen.',
    '## Combo Thiết Bị Vệ Sinh Phòng Tắm Luxury Gold Hoàng Gia\nGói thiết kế tối ưu hóa sự phối hợp màu sắc, chất liệu và kích thước giúp bạn sở hữu phòng tắm đẹp lộng lẫy như khách sạn 5 sao mà không tốn công lựa chọn rời rạc:\n1. **Bồn cầu trứng cao cấp TOTO**: (Bảo hành 10 năm sứ)\n2. **Bộ tủ lavabo PVC chống nước**: (Xám bê tông chống ẩm mốc)\n3. **Gương LED cảm ứng thông minh**: (Có sưởi gương phá sương)\n4. **Sen cây nóng lạnh Kohler mạ vàng PVD**: (Sang trọng, xả tắm êm ái)\n5. **Vòi lavabo nóng lạnh Kohler Matte Black**: (Cá tính chống trầy xước)\n\n*Khách hàng mua trọn bộ combo này được giảm giá đặc biệt tới 15% so với mua đơn lẻ.*',
    '{"Số lượng thiết bị": "5 thiết bị chính kèm đai ốc lắp đặt", "Độ tương thích phong cách": "Tuyệt đối (Modern Luxury)", "Giao hàng": "Miễn phí vận chuyển nội tỉnh Đồng Tháp"}'::jsonb,
    'Trọn Bộ Combo Thiết Bị Vệ Sinh Phòng Tắm Đẹp',
    'Báo giá combo thiết bị vệ sinh phòng tắm hiện đại trọn gói bao gồm bồn cầu, chậu tủ chậu rửa mặt gương đèn led và sen cây tắm đứng tại Đồng Tháp.',
    true, true, true, true
  ),
  (
    'd8000000-0000-0000-0000-000000000020',
    'Combo phòng tắm luxury',
    'combo-phong-tam-luxury-prod',
    'CB-LUXURY-20',
    'c8000000-0000-0000-0000-000000000008',
    'Hoàng Gia',
    65000000,
    54900000,
    true,
    'Sứ vệ sinh Aqua Ceramic, sen đồng thau đúc mạ PVD Gold, nhựa PVC chống nước dày 18mm',
    'Vàng Gold / Trắng sứ vân mây',
    'Diện tích lắp đặt lớn từ 6 - 12m2',
    'Tân cổ điển hoàng gia luxury',
    'Nắp bồn cầu tự rửa sấy ấm điện tử, phôi gương Bỉ sấy tự động sương mờ',
    'Đức & Nhật Bản nhập khẩu linh kiện',
    '10 năm phần sứ bồn cầu, 5 năm sen vòi khóa van',
    'Gói phòng tắm cao cấp hoàng gia hội tụ đầy đủ tinh hoa công nghệ: Bồn cầu cảm ứng thông minh INAX, tủ lavabo lớn, gương led sấy, sen cây khóa nhiệt Grohe và vòi mạ vàng Kohler.',
    '## Combo Phòng Tắm Hoàng Gia Luxury Gold\nKhông gian thư giãn đẳng cấp đỉnh cao tích hợp đầy đủ công nghệ tự động hóa nâng niu trải nghiệm soi gương, xả tắm rửa mặt hằng ngày:\n1. **Bồn cầu thông minh INAX**: Nắp tự mở đóng rửa sấy khí ấm sưởi bệ ngồi.\n2. **Tủ chậu lớn vân đá trắng**: Khung nhựa PVC đặc không mối mọt ẩm mốc hộc ray kéo giảm chấn.\n3. **Gương LED cảm ứng bo góc lớn**: Có sấy phá sương mờ.\n4. **Sen tắm nhiệt độ Grohe**: Tự động cân bằng và khóa nhiệt 38 độ C an toàn tuyệt đối.\n5. **Vòi lavabo nóng lạnh Kohler mạ vàng PVD Gold**: Thân đồng thau đầm tay chống rỉ ăn mòn.',
    '{"Tiêu chuẩn thiết bị": "Hàng nhập khẩu chính hãng 100% châu Âu Nhật Bản", "Dịch vụ lắp đặt": "Khảo sát mặt bằng kỹ thuật trước thi công miễn phí", "Thời gian hoàn thiện": "Giao hàng và lắp đặt trong 24 giờ trên địa bàn Đồng Tháp"}'::jsonb,
    'Combo Phòng Tắm Luxury Cảm Ứng Grohe Kohler INAX',
    'Mua trọn bộ combo thiết bị phòng vệ sinh cao cấp chính hãng nhập khẩu Đức Nhật tại Đồng Tháp. Thiết kế luxury gold sang trọng tinh tế.',
    true, true, true, true
  )
on conflict (slug) do update set
  name = excluded.name,
  sku = excluded.sku,
  category_id = excluded.category_id,
  brand = excluded.brand,
  price = excluded.price,
  sale_price = excluded.sale_price,
  is_in_stock = excluded.is_in_stock,
  material = excluded.material,
  color = excluded.color,
  dimensions = excluded.dimensions,
  style = excluded.style,
  technology = excluded.technology,
  origin = excluded.origin,
  warranty = excluded.warranty,
  short_description = excluded.short_description,
  description = excluded.description,
  specifications = excluded.specifications,
  seo_title = excluded.seo_title,
  seo_description = excluded.seo_description,
  is_active = excluded.is_active,
  is_featured = excluded.is_featured,
  is_best_seller = excluded.is_best_seller,
  is_promotion = excluded.is_promotion;

-- 3. Insert Product Images (At least 1 per product)
insert into product_images (product_id, image_url, sort_order)
values
  -- Prod 1: Bồn cầu trứng
  ('d1000000-0000-0000-0000-000000000001', 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=800&auto=format&fit=crop&q=80', 0),
  ('d1000000-0000-0000-0000-000000000001', 'https://images.unsplash.com/photo-1521207418485-99c705420785?w=800&auto=format&fit=crop&q=80', 1),
  ('d1000000-0000-0000-0000-000000000001', 'https://images.unsplash.com/photo-1620626011761-996317b6979a?w=800&auto=format&fit=crop&q=80', 2),
  
  -- Prod 2: Bồn cầu thông minh
  ('d1000000-0000-0000-0000-000000000002', 'https://images.unsplash.com/photo-1521207418485-99c705420785?w=800&auto=format&fit=crop&q=80', 0),
  ('d1000000-0000-0000-0000-000000000002', 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=800&auto=format&fit=crop&q=80', 1),
  ('d1000000-0000-0000-0000-000000000002', 'https://images.unsplash.com/photo-1620626011761-996317b6979a?w=800&auto=format&fit=crop&q=80', 2),

  -- Prod 3: Bồn cầu treo tường
  ('d1000000-0000-0000-0000-000000000003', 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=800&auto=format&fit=crop&q=80', 0),
  ('d1000000-0000-0000-0000-000000000003', 'https://images.unsplash.com/photo-1521207418485-99c705420785?w=800&auto=format&fit=crop&q=80', 1),
  ('d1000000-0000-0000-0000-000000000003', 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800&auto=format&fit=crop&q=80', 2),

  -- Prod 4: Lavabo đặt bàn đá
  ('d2000000-0000-0000-0000-000000000004', 'https://images.unsplash.com/photo-1521207418485-99c705420785?w=800&auto=format&fit=crop&q=80', 0),
  ('d2000000-0000-0000-0000-000000000004', 'https://images.unsplash.com/photo-1620626011761-996317b6979a?w=800&auto=format&fit=crop&q=80', 1),
  ('d2000000-0000-0000-0000-000000000004', 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800&auto=format&fit=crop&q=80', 2),

  -- Prod 5: Lavabo âm bàn
  ('d2000000-0000-0000-0000-000000000005', 'https://images.unsplash.com/photo-1521207418485-99c705420785?w=800&auto=format&fit=crop&q=80', 0),
  ('d2000000-0000-0000-0000-000000000005', 'https://images.unsplash.com/photo-1620626011761-996317b6979a?w=800&auto=format&fit=crop&q=80', 1),
  ('d2000000-0000-0000-0000-000000000005', 'https://images.unsplash.com/photo-1507652313519-d4e9174996dd?w=800&auto=format&fit=crop&q=80', 2),

  -- Prod 6: Lavabo tròn
  ('d2000000-0000-0000-0000-000000000006', 'https://images.unsplash.com/photo-1507652313519-d4e9174996dd?w=800&auto=format&fit=crop&q=80', 0),
  ('d2000000-0000-0000-0000-000000000006', 'https://images.unsplash.com/photo-1521207418485-99c705420785?w=800&auto=format&fit=crop&q=80', 1),
  ('d2000000-0000-0000-0000-000000000006', 'https://images.unsplash.com/photo-1620626011761-996317b6979a?w=800&auto=format&fit=crop&q=80', 2),

  -- Prod 7: Tủ chậu PVC
  ('d3000000-0000-0000-0000-000000000007', 'https://images.unsplash.com/photo-1620626011761-996317b6979a?w=800&auto=format&fit=crop&q=80', 0),
  ('d3000000-0000-0000-0000-000000000007', 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=800&auto=format&fit=crop&q=80', 1),
  ('d3000000-0000-0000-0000-000000000007', 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800&auto=format&fit=crop&q=80', 2),

  -- Prod 8: Tủ chậu treo tường
  ('d3000000-0000-0000-0000-000000000008', 'https://images.unsplash.com/photo-1620626011761-996317b6979a?w=800&auto=format&fit=crop&q=80', 0),
  ('d3000000-0000-0000-0000-000000000008', 'https://images.unsplash.com/photo-1521207418485-99c705420785?w=800&auto=format&fit=crop&q=80', 1),
  ('d3000000-0000-0000-0000-000000000008', 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800&auto=format&fit=crop&q=80', 2),

  -- Prod 9: Gương LED cảm ứng
  ('d4000000-0000-0000-0000-000000000009', 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800&auto=format&fit=crop&q=80', 0),
  ('d4000000-0000-0000-0000-000000000009', 'https://images.unsplash.com/photo-1620626011761-996317b6979a?w=800&auto=format&fit=crop&q=80', 1),
  ('d4000000-0000-0000-0000-000000000009', 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=800&auto=format&fit=crop&q=80', 2),

  -- Prod 10: Gương LED bo góc
  ('d4000000-0000-0000-0000-000000000010', 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800&auto=format&fit=crop&q=80', 0),
  ('d4000000-0000-0000-0000-000000000010', 'https://images.unsplash.com/photo-1521207418485-99c705420785?w=800&auto=format&fit=crop&q=80', 1),
  ('d4000000-0000-0000-0000-000000000010', 'https://images.unsplash.com/photo-1620626011761-996317b6979a?w=800&auto=format&fit=crop&q=80', 2),

  -- Prod 11: Sen cây nóng lạnh
  ('d5000000-0000-0000-0000-000000000011', 'https://images.unsplash.com/photo-1585137687842-88f58b763ec8?w=800&auto=format&fit=crop&q=80', 0),
  ('d5000000-0000-0000-0000-000000000011', 'https://images.unsplash.com/photo-1521207418485-99c705420785?w=800&auto=format&fit=crop&q=80', 1),
  ('d5000000-0000-0000-0000-000000000011', 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=800&auto=format&fit=crop&q=80', 2),

  -- Prod 12: Sen cây nhiệt độ
  ('d5000000-0000-0000-0000-000000000012', 'https://images.unsplash.com/photo-1585137687842-88f58b763ec8?w=800&auto=format&fit=crop&q=80', 0),
  ('d5000000-0000-0000-0000-000000000012', 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800&auto=format&fit=crop&q=80', 1),
  ('d5000000-0000-0000-0000-000000000012', 'https://images.unsplash.com/photo-1620626011761-996317b6979a?w=800&auto=format&fit=crop&q=80', 2),

  -- Prod 13: Vòi lavabo lùn
  ('d6000000-0000-0000-0000-000000000013', 'https://images.unsplash.com/photo-1507652313519-d4e9174996dd?w=800&auto=format&fit=crop&q=80', 0),
  ('d6000000-0000-0000-0000-000000000013', 'https://images.unsplash.com/photo-1521207418485-99c705420785?w=800&auto=format&fit=crop&q=80', 1),
  ('d6000000-0000-0000-0000-000000000013', 'https://images.unsplash.com/photo-1585137687842-88f58b763ec8?w=800&auto=format&fit=crop&q=80', 2),

  -- Prod 14: Vòi lavabo cao
  ('d6000000-0000-0000-0000-000000000014', 'https://images.unsplash.com/photo-1507652313519-d4e9174996dd?w=800&auto=format&fit=crop&q=80', 0),
  ('d6000000-0000-0000-0000-000000000014', 'https://images.unsplash.com/photo-1620626011761-996317b6979a?w=800&auto=format&fit=crop&q=80', 1),
  ('d6000000-0000-0000-0000-000000000014', 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800&auto=format&fit=crop&q=80', 2),

  -- Prod 15: Kệ inox
  ('d7000000-0000-0000-0000-000000000015', 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=800&auto=format&fit=crop&q=80', 0),
  ('d7000000-0000-0000-0000-000000000015', 'https://images.unsplash.com/photo-1620626011761-996317b6979a?w=800&auto=format&fit=crop&q=80', 1),
  ('d7000000-0000-0000-0000-000000000015', 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=800&auto=format&fit=crop&q=80', 2),

  -- Prod 16: Bộ phụ kiện 6 món
  ('d7000000-0000-0000-0000-000000000016', 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=800&auto=format&fit=crop&q=80', 0),
  ('d7000000-0000-0000-0000-000000000016', 'https://images.unsplash.com/photo-1521207418485-99c705420785?w=800&auto=format&fit=crop&q=80', 1),
  ('d7000000-0000-0000-0000-000000000016', 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800&auto=format&fit=crop&q=80', 2),

  -- Prod 17: Gạch marble
  ('d9000000-0000-0000-0000-000000000017', 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&auto=format&fit=crop&q=80', 0),
  ('d9000000-0000-0000-0000-000000000017', 'https://images.unsplash.com/photo-1521207418485-99c705420785?w=800&auto=format&fit=crop&q=80', 1),
  ('d9000000-0000-0000-0000-000000000017', 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=800&auto=format&fit=crop&q=80', 2),

  -- Prod 18: Gạch nhám
  ('d9000000-0000-0000-0000-000000000018', 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&auto=format&fit=crop&q=80', 0),
  ('d9000000-0000-0000-0000-000000000018', 'https://images.unsplash.com/photo-1620626011761-996317b6979a?w=800&auto=format&fit=crop&q=80', 1),
  ('d9000000-0000-0000-0000-000000000018', 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800&auto=format&fit=crop&q=80', 2),

  -- Prod 19: Combo hiện đại
  ('d8000000-0000-0000-0000-000000000019', 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=800&auto=format&fit=crop&q=80', 0),
  ('d8000000-0000-0000-0000-000000000019', 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=800&auto=format&fit=crop&q=80', 1),
  ('d8000000-0000-0000-0000-000000000019', 'https://images.unsplash.com/photo-1620626011761-996317b6979a?w=800&auto=format&fit=crop&q=80', 2),

  -- Prod 20: Combo luxury
  ('d8000000-0000-0000-0000-000000000020', 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=800&auto=format&fit=crop&q=80', 0),
  ('d8000000-0000-0000-0000-000000000020', 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&auto=format&fit=crop&q=80', 1),
  ('d8000000-0000-0000-0000-000000000020', 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800&auto=format&fit=crop&q=80', 2)
on conflict do nothing;

-- 4. Insert Sliders (5 items)
insert into sliders (id, title, description, image_desktop, image_mobile, cta_text, cta_link, sort_order, is_active)
values
  (
    'f1000000-0000-0000-0000-000000000001',
    'Thiết bị vệ sinh cao cấp',
    'Ken Thiết Bị Vệ Sinh chuyên phân phối bồn cầu, lavabo, tủ chậu, sen vòi và phụ kiện phòng tắm chính hãng TOTO, INAX, Kohler hàng đầu tại Đồng Tháp.',
    'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1600',
    'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800',
    'Xem sản phẩm',
    '/san-pham',
    1,
    true
  ),
  (
    'f1000000-0000-0000-0000-000000000002',
    'Combo phòng tắm sang trọng',
    'Trọn bộ combo thiết bị vệ sinh cao cấp được phối sẵn đồng bộ thẩm mỹ, tiết kiệm chi phí lắp đặt và bảo hành đồng bộ lên đến 15%.',
    'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=1600',
    'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=800',
    'Xem gói combo',
    '/combo',
    2,
    true
  ),
  (
    'f1000000-0000-0000-0000-000000000003',
    'Bồn cầu thông minh hiện đại',
    'Trải nghiệm công nghệ vệ sinh cảm ứng xịt rửa sấy sưởi tự động hóa hoàn toàn mang phong cách sống chuẩn khách sạn resort 5 sao.',
    'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1600',
    'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800',
    'Khám phá ngay',
    '/san-pham?category=bon-cau',
    3,
    true
  ),
  (
    'f1000000-0000-0000-0000-000000000004',
    'Tủ lavabo PVC chống nước',
    'Bộ tủ lavabo chất liệu tấm nhựa PVC Foam đặc dày 18mm chống ẩm mốc mối mọt, kháng nước tuyệt đối 100% bảo hành tủ 3 năm.',
    'https://images.unsplash.com/photo-1620626011761-996317b6979a?auto=format&fit=crop&q=80&w=1600',
    'https://images.unsplash.com/photo-1620626011761-996317b6979a?auto=format&fit=crop&q=80&w=800',
    'Tìm hiểu thêm',
    '/san-pham?category=tu-lavabo',
    4,
    true
  ),
  (
    'f1000000-0000-0000-0000-000000000005',
    'Gương LED và sen cây mạ PVD',
    'Trang hoàng không gian phòng vệ sinh với dải ánh sáng gương cảm ứng thông minh và sen tắm đứng mạ vàng Gold champagne hoàng gia đẳng cấp.',
    'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&q=80&w=1600',
    'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&q=80&w=800',
    'Xem ngay',
    '/combo-builder',
    5,
    true
  )
on conflict (id) do update set
  title = excluded.title,
  description = excluded.description,
  image_desktop = excluded.image_desktop,
  image_mobile = excluded.image_mobile,
  cta_text = excluded.cta_text,
  cta_link = excluded.cta_link,
  sort_order = excluded.sort_order,
  is_active = excluded.is_active;

-- 5. Insert Combos (5 items)
insert into combos (id, name, slug, description, price, sale_price, image_url, is_active)
values
  (
    'e1000000-0000-0000-0000-000000000001',
    'Combo phòng tắm cơ bản',
    'combo-phong-tam-co-ban',
    'Giải pháp kinh tế trọn gói bao gồm bồn cầu trứng một khối, chậu lavabo đặt nổi và vòi lavabo mạ vàng cổ thấp kèm kệ phụ kiện vắt khăn.',
    15500000,
    12900000,
    'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=800&auto=format&fit=crop&q=80',
    true
  ),
  (
    'e1000000-0000-0000-0000-000000000002',
    'Combo phòng tắm hiện đại',
    'combo-phong-tam-hien-dai',
    'Gói thiết bị vệ sinh trẻ trung tiện nghi: Bồn cầu trứng TOTO, bộ tủ lavabo PVC chống ẩm mốc xám bê tông, gương LED cảm ứng tròn và sen cây nóng lạnh.',
    41500000,
    34900000,
    'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=800&auto=format&fit=crop&q=80',
    true
  ),
  (
    'e1000000-0000-0000-0000-000000000003',
    'Combo phòng tắm cao cấp',
    'combo-phong-tam-cao-cap',
    'Không gian phòng vệ sinh thông minh trọn gói: Bồn cầu cảm ứng tự xả sấy INAX, bộ tủ chậu lớn tủ gương, gương led tròn, sen cây nhiệt độ Grohe Đức khóa 38 độ.',
    65000000,
    54900000,
    'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&auto=format&fit=crop&q=80',
    true
  ),
  (
    'e1000000-0000-0000-0000-000000000004',
    'Combo phòng tắm căn hộ',
    'combo-phong-tam-can-ho',
    'Tối ưu hóa công năng cho căn hộ chung cư gia đình: Bồn cầu treo tường âm tường, tủ lavabo đứng, gương led chữ nhật bo góc đứng và sen tắm nóng lạnh củ đồng.',
    32000000,
    27500000,
    'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=800&auto=format&fit=crop&q=80',
    true
  ),
  (
    'e1000000-0000-0000-0000-000000000005',
    'Combo phòng tắm khách sạn',
    'combo-phong-tam-khach-san',
    'Đáp ứng tiêu chí vận hành bền bỉ sang trọng cho nhà nghỉ homestay khách sạn: bồn cầu thông minh INAX, lavabo âm bàn đá, sen cây nhiệt Grohe, vòi chậu và gương cảm ứng.',
    52000000,
    43900000,
    'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800&auto=format&fit=crop&q=80',
    true
  )
on conflict (slug) do update set
  name = excluded.name,
  description = excluded.description,
  price = excluded.price,
  sale_price = excluded.sale_price,
  image_url = excluded.image_url,
  is_active = excluded.is_active;

-- 6. Insert Combo Items
insert into combo_items (combo_id, product_id, quantity)
values
  -- Combo 1 (Cơ bản)
  ('e1000000-0000-0000-0000-000000000001', 'd1000000-0000-0000-0000-000000000001', 1), -- Bồn cầu trứng
  ('e1000000-0000-0000-0000-000000000001', 'd2000000-0000-0000-0000-000000000004', 1), -- Lavabo đặt nổi
  ('e1000000-0000-0000-0000-000000000001', 'd6000000-0000-0000-0000-000000000013', 1), -- Vòi lavabo mạ PVD
  ('e1000000-0000-0000-0000-000000000001', 'd7000000-0000-0000-0000-000000000015', 1), -- Kệ phụ kiện inox
  
  -- Combo 2 (Hiện đại)
  ('e1000000-0000-0000-0000-000000000002', 'd1000000-0000-0000-0000-000000000001', 1), -- Bồn cầu trứng
  ('e1000000-0000-0000-0000-000000000002', 'd3000000-0000-0000-0000-000000000007', 1), -- Tủ lavabo PVC
  ('e1000000-0000-0000-0000-000000000002', 'd4000000-0000-0000-0000-000000000009', 1), -- Gương LED cảm ứng
  ('e1000000-0000-0000-0000-000000000002', 'd5000000-0000-0000-0000-000000000011', 1), -- Sen cây nóng lạnh
  ('e1000000-0000-0000-0000-000000000002', 'd6000000-0000-0000-0000-000000000013', 1), -- Vòi lavabo mạ PVD

  -- Combo 3 (Cao cấp)
  ('e1000000-0000-0000-0000-000000000003', 'd1000000-0000-0000-0000-000000000002', 1), -- Bồn cầu thông minh
  ('e1000000-0000-0000-0000-000000000003', 'd3000000-0000-0000-0000-000000000007', 1), -- Tủ lavabo PVC
  ('e1000000-0000-0000-0000-000000000003', 'd4000000-0000-0000-0000-000000000009', 1), -- Gương LED cảm ứng
  ('e1000000-0000-0000-0000-000000000003', 'd5000000-0000-0000-0000-000000000012', 1), -- Sen cây nhiệt độ
  ('e1000000-0000-0000-0000-000000000003', 'd6000000-0000-0000-0000-000000000013', 1), -- Vòi lavabo mạ PVD
  ('e1000000-0000-0000-0000-000000000003', 'd7000000-0000-0000-0000-000000000016', 1), -- Bộ phụ kiện 6 món

  -- Combo 4 (Căn hộ)
  ('e1000000-0000-0000-0000-000000000004', 'd1000000-0000-0000-0000-000000000003', 1), -- Bồn cầu treo tường
  ('e1000000-0000-0000-0000-000000000004', 'd3000000-0000-0000-0000-000000000008', 1), -- Tủ lavabo treo tường
  ('e1000000-0000-0000-0000-000000000004', 'd4000000-0000-0000-0000-000000000010', 1), -- Gương LED bo góc
  ('e1000000-0000-0000-0000-000000000004', 'd5000000-0000-0000-0000-000000000011', 1), -- Sen cây nóng lạnh
  ('e1000000-0000-0000-0000-000000000004', 'd6000000-0000-0000-0000-000000000014', 1), -- Vòi lavabo cổ cao

  -- Combo 5 (Khách sạn)
  ('e1000000-0000-0000-0000-000000000005', 'd1000000-0000-0000-0000-000000000002', 1), -- Bồn cầu thông minh
  ('e1000000-0000-0000-0000-000000000005', 'd2000000-0000-0000-0000-000000000005', 1), -- Lavabo âm bàn
  ('e1000000-0000-0000-0000-000000000005', 'd4000000-0000-0000-0000-000000000009', 1), -- Gương LED cảm ứng
  ('e1000000-0000-0000-0000-000000000005', 'd5000000-0000-0000-0000-000000000012', 1), -- Sen cây nhiệt độ
  ('e1000000-0000-0000-0000-000000000005', 'd6000000-0000-0000-0000-000000000013', 1)  -- Vòi lavabo mạ PVD
on conflict (combo_id, product_id) do nothing;

-- 7. Insert Posts (10 items)
insert into posts (id, title, slug, summary, content, image_url, seo_title, seo_description, seo_keywords, is_active, is_featured)
values
  (
    'b1000000-0000-0000-0000-000000000001',
    'Cách chọn bồn cầu phù hợp cho phòng tắm hiện đại',
    'cach-cho-bon-cau-phu-hop-cho-phong-tam-hien-dai',
    'Kinh nghiệm vàng để chọn mua bồn cầu một khối, bồn cầu treo tường hay bồn cầu thông minh phù hợp diện tích và phong cách phòng tắm.',
    '# Cách chọn bồn cầu phù hợp cho phòng tắm hiện đại\n\nChọn mua một chiếc bồn cầu vệ sinh phù hợp là rất quan trọng vì nó quyết định tính tiện nghi lâu dài của gia đình.\n\n## 1. Dựa trên diện tích\n\n* **Phòng tắm nhỏ**: Ưu tiên bồn cầu treo tường hoặc 1 khối dáng nhỏ gọn để tối ưu hóa không gian.\n* **Phòng tắm rộng**: Bạn có thể thoải mái chọn bồn cầu trứng hoặc bồn cầu thông minh cảm ứng.\n\n## 2. Công nghệ men sứ chống bám bẩn\n\nMen sứ nung như Cefiontect hay Aqua Ceramic giúp ngăn ngừa chất bẩn bám dính, chống ố vàng và dễ dàng vệ sinh cọ rửa.\n\n## 3. Hệ thống xả hiệu quả\n\nHệ thống xả xoáy Tornado siêu êm tạo lực hút xoáy mạnh mẽ cuốn trôi chất bẩn mà cực kỳ tiết kiệm nước.',
    'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=800&auto=format&fit=crop&q=80',
    'Kinh Nghiệm Chọn Bồn Cầu Cho Phòng Tắm Hiện Đại',
    'Hướng dẫn các tiêu chuẩn cốt lõi chọn mua bồn cầu vệ sinh: Kích thước, công nghệ men sứ và hệ thống xả êm ái.',
    'chọn bồn cầu, bệt vệ sinh, bồn cầu toto, bồn cầu inax',
    true, true
  ),
  (
    'b1000000-0000-0000-0000-000000000002',
    'Kinh nghiệm chọn chậu lavabo',
    'kinh-nghiem-chon-chau-lavabo',
    'Tư vấn cách chọn lavabo đặt bàn đá vân mây nghệ thuật hay âm bàn để phù hợp với bộ tủ chậu và vòi nóng lạnh trong nhà vệ sinh.',
    '# Kinh nghiệm chọn chậu lavabo\n\nLavabo chậu rửa mặt là điểm nhấn chính của khu vực bàn đá phòng tắm. Hãy lưu ý các tiêu chuẩn chọn lựa sau:\n\n* **Chậu lavabo đặt bàn**: Thích hợp cho phòng tắm rộng rãi phong cách nghệ thuật đương đại.\n* **Chậu lavabo âm bàn**: Thiết kế chìm giúp phẳng bề mặt bàn đá, dễ lau chùi gạt nước và tiết kiệm diện tích bề mặt.\n* **Kích thước hài hòa**: Cần tương thích với kích thước tủ chậu lavabo bên dưới và vòi xả nóng lạnh đi kèm.',
    'https://images.unsplash.com/photo-1521207418485-99c705420785?w=800&auto=format&fit=crop&q=80',
    'Kinh Nghiệm Chọn Chậu Rửa Lavabo Phòng Tắm',
    'Cách chọn chậu rửa mặt lavabo đặt nổi dương bàn đá vân mây hoặc âm bàn đá phẳng mịn bền đẹp chống ố vàng.',
    'lavabo đặt bàn, lavabo âm bàn, chậu rửa mặt, thiết bị vệ sinh',
    true, false
  ),
  (
    'b1000000-0000-0000-0000-000000000003',
    'Sen cây loại nào tốt',
    'sen-cay-loai-nao-tot',
    'Tìm hiểu các tiêu chí đánh giá sen cây tắm đứng nóng lạnh mạ PVD hay khóa nhiệt độ thông minh giúp thư giãn tuyệt đối.',
    '# Sen cây loại nào tốt - Cẩm nang tư vấn chọn mua\n\nSen tắm đứng đem lại trải nghiệm xả nước ngập tràn thư giãn cơ thể. Để chọn mua sen cây bền bỉ, bạn cần quan tâm:\n\n* **Chất liệu củ sen**: Nên chọn đồng thau đúc nguyên khối dày dặn chắc chắn để đảm bảo an toàn nguồn nước và tuổi thọ khóa van.\n* **Lớp mạ bề mặt**: Công nghệ mạ PVD Gold cho màu vàng gold lấp lánh sang trọng, chống bám bụi và cặn nước tốt.\n* **Tính năng khóa nhiệt độ**: Sen cây Grohe tự động giữ nhiệt 38°C giúp tránh nóng lạnh đột ngột đột ngột bảo vệ trẻ nhỏ.',
    'https://images.unsplash.com/photo-1585137687842-88f58b763ec8?w=800&auto=format&fit=crop&q=80',
    'Tư Vấn Chọn Mua Sen Cây Tắm Đứng Nóng Lạnh Cao Cấp',
    'Kinh nghiệm chọn sen cây tắm đứng bằng đồng mạ PVD vàng gold champagne hoặc sen khóa nhiệt độ thông minh Grohe Kohler.',
    'sen cây nóng lạnh, sen cây tắm đứng, thiết bị tắm, sen tắm khóa nhiệt',
    true, true
  ),
  (
    'b1000000-0000-0000-0000-000000000004',
    'Xu hướng phòng tắm sang trọng',
    'xu-huong-phong-tam-sang-trong',
    'Cập nhật phong cách thiết kế phòng vệ sinh tối giản cao cấp, sự lên ngôi của thiết bị mạ màu vàng gold và tủ nhựa PVC.',
    '# Xu Xu hướng phòng tắm sang trọng năm nay\n\nKhông gian tắm hiện đại hướng đến sự thư thái tiện nghi như các showroom cao cấp hay phòng tắm khách sạn 5 sao:\n\n* **Tông màu tối giản**: Trắng, xám xi măng, be sáng kết hợp gạch lát nền marble vân đá cẩm thạch khổ rộng.\n* **Chi tiết kim loại nổi bật**: Sử dụng sen tắm đứng và vòi nóng lạnh mạ màu PVD Gold hoặc Matte Black cá tính.\n* **Vật liệu PVC Foam đặc**: Tủ chậu lavabo làm bằng tấm PVC chống thấm nước tuyệt đối chống ẩm mốc.',
    'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800&auto=format&fit=crop&q=80',
    'Xu Hướng Thiết Kế Phòng Tắm Đẹp Sang Trọng',
    'Khám phá xu hướng phối màu phòng tắm tối giản, lắp gương led sấy tự động và sen vòi mạ màu PVD nghệ thuật.',
    'thiết kế phòng tắm, phòng tắm sang trọng, thiết bị phòng tắm',
    true, false
  ),
  (
    'b1000000-0000-0000-0000-000000000005',
    'Cách phối combo thiết bị vệ sinh',
    'cach-phoi-combo-thiet-bi-ve-sinh',
    'Hướng dẫn lập cấu hình phối hợp các thiết bị bồn cầu, tủ chậu lavabo, sen vòi đồng màu đồng phong cách thẩm mỹ cao.',
    '# Hướng dẫn cách tự phối combo thiết bị vệ sinh đồng bộ\n\nĐể phòng tắm không bị rời rạc rối mắt, việc phối đồ cần tuân thủ các nguyên tắc thiết kế:\n\n* **Đồng màu kim loại**: Sen cây và vòi lavabo rửa mặt nên cùng lớp mạ Chrome bóng hoặc cùng màu PVD Gold.\n* **Kích thước cân đối**: Tủ chậu rửa và gương LED treo tường cần cân xứng kích thước chiều rộng tường.\n* **Phân bổ công năng**: Tận dụng trang phối thiết bị online (/combo-builder) để nhận thêm chiết khấu trọn bộ tối ưu.',
    'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=800&auto=format&fit=crop&q=80',
    'Hướng Dẫn Tự Phối Combo Thiết Bị Vệ Sinh Hài Hòa',
    'Cách phối hợp bồn cầu, chậu lavabo tủ chậu gương soi và sen cây mạ màu đồng bộ đẹp mắt sang trọng như showroom.',
    'combo phòng tắm, phối thiết bị vệ sinh, trọn bộ thiết bị phòng tắm',
    true, false
  ),
  (
    'b1000000-0000-0000-0000-000000000006',
    'Có nên dùng gương LED trong phòng tắm',
    'co-nen-dung-guong-led-trong-phong-tieu',
    'Phân tích ưu nhược điểm của gương soi đèn LED cảm ứng có chức năng sấy gương phá sương mờ chống nước hơi ẩm.',
    '# Có nên lắp đặt gương LED cảm ứng phòng tắm?\n\nGương đèn LED là phụ kiện thông minh rất được ưa chuộng. Hãy cùng điểm qua các lợi ích vượt trội:\n\n* **Ánh sáng rọi viền hỗ trợ soi chi tiết**: Dải LED hắt sáng viền dịu mắt giúp soi gương trang điểm cạo râu rõ ràng chân thực.\n* **Tự động sấy chống hơi nước**: Chức năng phá sương mờ sấy khô mặt gương tự động sau khi tắm nước nóng.\n* **Cảm biến một chạm sang trọng**: Nút nguồn sáng cảm ứng trên mặt gương an toàn tuyệt đối chống giật điện.',
    'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800&auto=format&fit=crop&q=80',
    'Có Nên Dùng Gương Đèn LED Cảm Ứng Nhà Tắm?',
    'Đánh giá tính năng gương LED cảm ứng thông minh: Tích hợp sấy phá sương chống bám hơi ẩm, phôi gương Bỉ tráng bạc 8 lớp.',
    'gương led cảm ứng, gương soi phòng tắm, phụ kiện gương soi',
    true, false
  ),
  (
    'b1000000-0000-0000-0000-000000000007',
    'Tủ lavabo PVC có bền không',
    'tu-lavabo-pvc-co-ben-khong',
    'Tìm hiểu chất liệu tấm nhựa PVC đặc dày 18mm làm tủ lavabo treo tường phòng tắm chống mối mọt cong vênh 100%.',
    '# Bộ tủ lavabo chất liệu nhựa PVC đặc có thực sự bền?\n\nNhà tắm là môi trường ẩm ướt thường xuyên. Gỗ công nghiệp MDF hay HDF rất dễ bị ẩm mốc bong nở sau 1-2 năm sử dụng. Giải pháp khắc phục triệt để chính là tủ nhựa PVC:\n\n* **100% Kháng nước**: Nhựa PVC Foam đặc không thấm hút nước, không trương nở cong vênh mối mọt.\n* **Chịu lực chắc chắn**: Khung xương bắt tủ dày dặn 18mm chịu được trọng lượng chậu sứ lavabo đặt bàn đá.\n* **Bề mặt hoàn thiện đẹp**: Được sơn phủ PU mờ bê tông hoặc phủ Acrylic bóng gương vô cùng đa dạng thẩm mỹ.',
    'https://images.unsplash.com/photo-1620626011761-996317b6979a?w=800&auto=format&fit=crop&q=80',
    'Tủ Chậu Lavabo Nhựa PVC Chống Nước Có Bền Không?',
    'Giải đáp chi tiết chất lượng tủ chậu lavabo làm bằng tấm nhựa PVC Foam đặc chống thấm mối mọt mối mọt cong vênh.',
    'tủ lavabo pvc, tủ chậu rửa mặt, thiết bị nhà tắm, tủ chậu nhựa',
    true, true
  ),
  (
    'b1000000-0000-0000-0000-000000000008',
    'Cách chọn vòi lavabo mạ PVD',
    'cach-chon-voi-lavabo-ma-pvd',
    'Hướng dẫn chọn mua vòi nóng lạnh thân lùn hoặc thân cao mạ chân không PVD Gold chống trầy xước ăn mòn rỉ sét.',
    '# Cách chọn vòi lavabo nóng lạnh mạ PVD cao cấp\n\nVòi rửa lavabo nóng lạnh tiếp xúc nước thường xuyên nên rất dễ bị xỉn màu hoen ố cặn canxi. Công nghệ mạ PVD chân không giúp giải quyết bài toán này:\n\n* **Màu sắc bền bỉ**: Lớp mạ PVD bám dính siêu chắc, giữ vòi luôn vàng gương sáng bóng lộng lẫy.\n* **Chiều cao vòi tương thích**: Vòi thân thấp 150mm dùng cho chậu rửa âm bàn đá; vòi cổ ngỗng cao 300mm dùng cho chậu đặt bàn đá.\n* **Lõi van đóng mở**: Chọn van bằng đĩa gốm Ceramic chịu mài mòn cao để chống rò rỉ rỉ nước ròng rã.',
    'https://images.unsplash.com/photo-1507652313519-d4e9174996dd?w=800&auto=format&fit=crop&q=80',
    'Cách Chọn Vòi Lavabo Nóng Lạnh Mạ PVD Bền Đẹp',
    'Tư vấn vòi chậu rửa lavabo bằng đồng thau mạ vàng PVD Gold champagne hoặc màu đen nhám. Lõi van gốm sứ chịu áp lực.',
    'vòi lavabo mạ pvd, vòi nóng lạnh lavabo, vòi chậu rửa mặt',
    true, false
  ),
  (
    'b1000000-0000-0000-0000-000000000009',
    'Gạch phòng tắm chống trơn nên chọn loại nào',
    'gach-phong-tam-chong-tron-nen-chon-loai-nao',
    'Các tiêu chuẩn xương gạch và công nghệ men Matt nhám bề mặt hạt cát Sugar giúp chống trơn trượt ngã nhà tắm.',
    '# Gạch lát nền phòng tắm chống trơn trượt an toàn\n\nNền nhà tắm trơn trượt chứa đựng rủi ro ngã té rất nguy hiểm cho trẻ nhỏ và người già. Khi chọn gạch lát nền, cần tuân thủ các quy tắc:\n\n* **Men Matt mờ hạt Sugar**: Có lớp phủ sần cát nhẹ tạo ma sát lớn cho lòng bàn chân kể cả khi mặt gạch dính bọt xà phòng.\n* **Tông màu tối hiện đại**: Màu xám bê tông, xám xi măng nhạt giúp giấu cặn bẩn bám và tóc rụng hiệu quả.\n* **Xương đá Porcelain**: Chịu lực ép cao chống rạn nứt nứt vỡ dưới áp lực nước hoặc vật nặng rơi.',
    'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&auto=format&fit=crop&q=80',
    'Cách Chọn Gạch Lát Nền Nhà Tắm Chống Trơn Trượt',
    'Kinh nghiệm chọn gạch lát sàn nhà vệ sinh nhám mờ men Matt Sugar xám xi măng sang trọng chống trơn trượt ngã ngã.',
    'gạch chống trơn, gạch lát nền nhà tắm, gạch porcelain nhám',
    true, false
  ),
  (
    'b1000000-0000-0000-0000-000000000010',
    'Checklist thiết bị vệ sinh khi xây nhà mới',
    'checklist-thiet-bi-ve-sinh-khi-xay-nha-moi',
    'Bảng danh sách kiểm tra đầy đủ bồn cầu, sen tắm, tủ lavabo gương đèn và phụ kiện 6 món giúp chủ nhà mua sắm tiết kiệm.',
    '# Checklist thiết bị vệ sinh đầy đủ khi hoàn thiện nhà mới\n\nĐể không bị sót chi tiết hay mua thừa thiếu phụ kiện khi thi công hoàn thiện nhà vệ sinh, hãy lưu lại checklist sau:\n\n1. **Khu vực xả**: Bồn cầu (1 khối/treo tường/thông minh) kèm dây xịt vòi xịt và van khóa nước.\n2. **Khu vực rửa**: Tủ chậu lavabo, chậu sứ rửa mặt mặt bàn đá, vòi lavabo nóng lạnh, bộ xi phông xả nhấn.\n3. **Khu vực tắm**: Sen cây tắm đứng bát sen trần, vòi sen tắm cầm tay.\n4. **Phụ kiện vệ sinh**: Bộ phụ kiện 6 món (thanh vắt khăn, lô giấy, kệ kính soi gương...). \n5. **Gương soi**: Gương cảm ứng LED thông minh sấy phá sương.\n6. **Hệ thống thoát**: Ga thoát sàn ngăn mùi hôi chống côn trùng.',
    'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=800&auto=format&fit=crop&q=80',
    'Checklist Danh Sách Thiết Bị Vệ Sinh Cho Nhà Mới',
    'Bảng kê mua sắm trọn bộ thiết bị phòng tắm nhà vệ sinh đầy đủ công năng, giúp tiết kiệm chi phí xây dựng.',
    'checklist thiết bị vệ sinh, xây nhà mới, mua thiết bị phòng tắm',
    true, true
  )
on conflict (slug) do update set
  title = excluded.title,
  summary = excluded.summary,
  content = excluded.content,
  image_url = excluded.image_url,
  seo_title = excluded.seo_title,
  seo_description = excluded.seo_description,
  is_active = excluded.is_active,
  is_featured = excluded.is_featured;

-- 8. Insert Settings
insert into settings (key, value)
values
  ('website_name', '"Ken Thiết Bị Vệ Sinh"'::jsonb),
  ('logo_url', '"/logo.png"'::jsonb),
  ('favicon_url', '"/favicon.ico"'::jsonb),
  ('hotline', '"0787990047"'::jsonb),
  ('zalo', '"https://zalo.me/0787990047"'::jsonb),
  ('email', '"mk.d.kaka@gmail.com"'::jsonb),
  ('address', '"Long Hưng, Đồng Tháp"'::jsonb),
  ('google_maps', '"<iframe src=''https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d59663.090626388484!2d105.7078342417743!3d10.315715873998782!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x310a30026e632bcf%3A0x3344e99f471e98d!2zTG9uZyBIxrbuY6AgQSwgTOG6pXAgVsOyLCDEkOG7k25nIFRow6Fw'' width=''100%'' height=''450'' style=''border:0;'' allowfullscreen='''' loading=''lazy''></iframe>"'::jsonb),
  ('social_facebook', '"https://facebook.com/"'::jsonb),
  ('social_youtube', '"https://youtube.com/"'::jsonb),
  ('social_tiktok', '"https://tiktok.com/"'::jsonb),
  ('seo_title', '"Ken Thiết Bị Vệ Sinh | Thiết Bị Vệ Sinh Cao Cấp"'::jsonb),
  ('seo_description', '"Ken Thiết Bị Vệ Sinh chuyên cung cấp bồn cầu, lavabo, sen cây, vòi lavabo, tủ lavabo, gương LED, phụ kiện phòng tắm và combo thiết bị vệ sinh cao cấp tại Đồng Tháp."'::jsonb),
  ('schema_org', '"{\"@context\": \"https://schema.org\", \"@type\": \"Organization\", \"name\": \"Ken Thiết Bị Vệ Sinh\", \"url\": \"http://localhost:3000\"}"'::jsonb),
  ('schema_local', '"{\"@context\": \"https://schema.org\", \"@type\": \"LocalBusiness\", \"name\": \"Ken Thiết Bị Vệ Sinh\", \"address\": \"Long Hưng, Đồng Tháp\", \"telephone\": \"0787990047\"}"'::jsonb)
on conflict (key) do update set value = excluded.value;

-- 9. Insert Page Contents (home, about, contact)
insert into page_contents (page, content)
values
  (
    'home',
    '{
      "hero_title": "Ken Thiết Bị Vệ Sinh Cao Cấp",
      "hero_description": "Chuyên cung cấp bồn cầu, lavabo, sen tắm đứng, tủ chậu tủ gương và gạch ốp lát chất lượng hàng đầu. Cam kết chính hãng 100%, bảo hành dài hạn.",
      "hero_cta_text": "Khám Phá Sản Phẩm",
      "hero_cta_link": "/san-pham",
      "commitments": [
        { "title": "Chính Hãng 100%", "description": "Mọi thiết bị bán ra đều cam kết nguồn gốc xuất xứ chính hãng TOTO, INAX, Kohler rõ ràng, đền bù 200% nếu phát hiện hàng giả mạo." },
        { "title": "Bảo Hành Dài Hạn", "description": "Chế độ bảo hành chính hãng từ 2 đến 10 năm kèm dịch vụ hỗ trợ kỹ thuật bảo trì lâu dài tại nhà." },
        { "title": "Thiết Kế Đồng Bộ", "description": "Đa dạng thiết kế để phối hợp hài hòa phong cách thẩm mỹ, tạo không gian sang trọng thư giãn cho phòng tắm." },
        { "title": "Hỗ Trợ Khảo Sát", "description": "Kỹ thuật viên showroom đến khảo sát thực tế công trình, tư vấn vị trí đường nước chờ và lắp đặt miễn phí." },
        { "title": "Giao Hàng Tận Nơi", "description": "Dịch vụ vận chuyển chuyên nghiệp giao thiết bị trực tiếp đến tận chân công trình an toàn trên toàn khu vực Đồng Tháp." }
      ],
      "showroom_images": [
        "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&auto=format&fit=crop&q=80",
        "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=800&auto=format&fit=crop&q=80"
      ]
    }'::jsonb
  ),
  (
    'about',
    '{
      "title": "Giới thiệu về Ken Thiết Bị Vệ Sinh",
      "banner_url": "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&auto=format&fit=crop&q=80",
      "introduction": "Ken Thiết Bị Vệ Sinh tự hại là showroom uy tín chất lượng hàng đầu tại Đồng Tháp chuyên cung cấp các giải pháp toàn diện cho không gian nhà vệ sinh và phòng tắm cao cấp. Với mục tiêu nâng tầm chất lượng cuộc sống cho khách hàng, chúng tôi đem đến các sản phẩm bồn cầu thông minh, lavabo nghệ thuật, sen cây mạ màu công nghệ PVD bền bỉ và phụ kiện sang trọng từ các thương hiệu hàng đầu thế giới.",
      "mission": "Cung cấp những thiết bị vệ sinh chính hãng chất lượng cao cùng giải pháp thiết kế tối ưu, giúp gia chủ kiến tạo không gian sống tiện nghi, sạch sẽ và thư giãn nhất.",
      "vision": "Trở thành điểm đến mua sắm thiết bị vệ sinh, gạch ốp lát tin cậy, quy mô và dịch vụ chu đáo nhất khu vực Đồng Tháp.",
      "values": "Chất lượng hàng đầu - Uy tín trung thực - Tư vấn tận tâm - Bảo hành dài hạn.",
      "showroom_images": [
        "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&auto=format&fit=crop&q=80",
        "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=800&auto=format&fit=crop&q=80",
        "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800&auto=format&fit=crop&q=80"
      ],
      "seo_title": "Giới Thiệu Showroom Ken Thiết Bị Vệ Sinh Đồng Tháp",
      "seo_description": "Tìm hiểu về sứ mệnh, tầm nhìn và các cam kết vàng của showroom Ken Thiết Bị Vệ Sinh tại Đồng Tháp. Đối tác tin cậy của mọi ngôi nhà."
    }'::jsonb
  ),
  (
    'contact',
    '{
      "title": "Liên Hệ Đặt Lịch Tư Vấn Xem Mẫu",
      "banner_url": "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=1200&auto=format&fit=crop&q=80",
      "hours": "Thứ 2 - Chủ Nhật: 7:30 - 19:30",
      "seo_title": "Liên Hệ Ken Thiết Bị Vệ Sinh Đồng Tháp - Nhận Báo Giá",
      "seo_description": "Địa chỉ, số điện thoại Hotline và link Zalo hỗ trợ chính thức của showroom thiết bị vệ sinh cao cấp Ken tại Long Hưng, Đồng Tháp."
    }'::jsonb
  )
on conflict (page) do update set content = excluded.content;

-- 10. Insert Inquiries (Sample Leads)
insert into inquiries (id, name, phone, email, message, status, notes)
values
  (
    '11111111-1111-1111-1111-111111111111', 
    'Nguyễn Văn Hùng', 
    '0912345678', 
    'hungnv@gmail.com', 
    'Tôi muốn tư vấn và nhận báo giá lắp đặt trọn gói combo phòng tắm hiện đại xám xi măng.', 
    'pending', 
    'Cần tư vấn trọn gói thiết bị cho nhà mới xây. Sẽ ghé showroom xem trực tiếp mẫu tủ chậu.'
  ),
  (
    '22222222-2222-2222-2222-222222222222', 
    'Trần Minh Tâm', 
    '0776543210', 
    'tamtram@gmail.com', 
    'Cần báo giá 3 bộ bồn cầu thông minh cảm ứng INAX và sen cây nhiệt độ Grohe cho biệt thự.', 
    'pending', 
    'Khách hàng muốn xem mức chiết khấu cho đơn hàng số lượng nhiều.'
  ),
  (
    '33333333-3333-3333-3333-333333333333', 
    'Lê Thị Hoa', 
    '0987654321', 
    '', 
    'Báo giá tủ lavabo PVC treo tường chống nước và gương cảm ứng led tròn đường kính 60cm.', 
    'pending', 
    'Liên hệ tư vấn kích thước xem tủ chậu 700mm hay 800mm phù hợp.'
  )
on conflict (id) do nothing;

-- 11. Insert Quote Requests (Sample Quotations)
insert into quote_requests (id, name, phone, email, target_type, target_id, message, status, notes)
values
  (
    '44444444-4444-4444-4444-444444444444', 
    'Trần Thị Mai', 
    '0988777666', 
    'maitran@hotmail.com', 
    'combo', 
    'e1000000-0000-0000-0000-000000000002', -- Combo hiện đại
    'Tôi muốn yêu cầu báo giá chi tiết và ưu đãi chiết khấu cho gói Combo phòng tắm hiện đại.', 
    'pending', 
    ''
  ),
  (
    '55555555-5555-5555-5555-555555555555', 
    'Phạm Văn Bình', 
    '0909112233', 
    'binhpham@yahoo.com', 
    'product', 
    'd1000000-0000-0000-0000-000000000002', -- Bồn cầu thông minh
    'Cần tư vấn thông số nguồn điện chờ và áp lực nước yêu cầu khi lắp đặt bồn cầu thông minh INAX.', 
    'pending', 
    'Đã tư vấn sơ bộ đường dây điện cấp.'
  ),
  (
    '66666666-6666-6666-6666-666666666666', 
    'Vũ Thị Hồng', 
    '0933221100', 
    '', 
    'product', 
    'd3000000-0000-0000-0000-000000000007', -- Tủ lavabo PVC
    'Cần tư vấn màu sắc bên ngoài của bộ tủ lavabo PVC chống nước xám xi măng có hợp với gạch lát xám mờ không.', 
    'pending', 
    ''
  )
on conflict (id) do nothing;
