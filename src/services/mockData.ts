export interface Category {
  id: string;
  name: string;
  slug: string;
  image_url: string;
  sort_order: number;
  is_active: boolean;
  created_at: string;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  sku: string;
  category_id: string;
  brand: string;
  price: number;
  sale_price: number | null;
  is_in_stock: boolean;
  material: string;
  color: string;
  dimensions: string;
  style: string;
  technology: string;
  origin: string;
  warranty: string;
  short_description: string;
  description: string;
  specifications: Record<string, string>;
  seo_title: string;
  seo_description: string;
  og_image: string;
  is_active: boolean;
  is_featured: boolean;
  is_best_seller: boolean;
  is_promotion: boolean;
  created_at: string;
  images: string[];
}

export interface Combo {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  sale_price: number | null;
  image_url: string;
  is_active: boolean;
  created_at: string;
  product_ids: string[];
}

export interface Post {
  id: string;
  title: string;
  slug: string;
  summary: string;
  content: string;
  image_url: string;
  seo_title: string;
  seo_description: string;
  seo_keywords: string;
  og_image: string;
  is_active: boolean;
  is_featured: boolean;
  created_at: string;
}

export interface Slider {
  id: string;
  title: string;
  description: string;
  image_desktop: string;
  image_mobile: string;
  cta_text: string;
  cta_link: string;
  sort_order: number;
  is_active: boolean;
  created_at: string;
}

export interface Inquiry {
  id: string;
  name: string;
  phone: string;
  email: string;
  message: string;
  status: 'pending' | 'consulting' | 'quoted' | 'completed' | 'cancelled';
  notes: string;
  created_at: string;
}

export interface QuoteRequest {
  id: string;
  name: string;
  phone: string;
  email: string;
  target_type: 'product' | 'combo';
  target_id: string;
  message: string;
  status: 'pending' | 'consulting' | 'quoted' | 'completed' | 'cancelled';
  notes: string;
  created_at: string;
}

// Initial Seeds
const initialCategories: Category[] = [
  {
    id: 'cat-1',
    name: 'Bồn cầu',
    slug: 'bon-cau',
    image_url: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=800',
    sort_order: 1,
    is_active: true,
    created_at: '2026-06-15T00:00:00.000Z',
  },
  {
    id: 'cat-2',
    name: 'Chậu lavabo',
    slug: 'chau-lavabo',
    image_url: 'https://images.unsplash.com/photo-1521207418485-99c705420785?auto=format&fit=crop&q=80&w=800',
    sort_order: 2,
    is_active: true,
    created_at: '2026-06-15T00:00:00.000Z',
  },
  {
    id: 'cat-3',
    name: 'Tủ lavabo',
    slug: 'tu-lavabo',
    image_url: 'https://images.unsplash.com/photo-1620626011761-996317b6979a?auto=format&fit=crop&q=80&w=800',
    sort_order: 3,
    is_active: true,
    created_at: '2026-06-15T00:00:00.000Z',
  },
  {
    id: 'cat-4',
    name: 'Gương LED',
    slug: 'guong-led',
    image_url: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&q=80&w=800',
    sort_order: 4,
    is_active: true,
    created_at: '2026-06-15T00:00:00.000Z',
  },
  {
    id: 'cat-5',
    name: 'Sen cây',
    slug: 'sen-cay',
    image_url: 'https://images.unsplash.com/photo-1585137687842-88f58b763ec8?auto=format&fit=crop&q=80&w=800',
    sort_order: 5,
    is_active: true,
    created_at: '2026-06-15T00:00:00.000Z',
  },
  {
    id: 'cat-6',
    name: 'Vòi lavabo',
    slug: 'voi-lavabo',
    image_url: 'https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&q=80&w=800',
    sort_order: 6,
    is_active: true,
    created_at: '2026-06-15T00:00:00.000Z',
  },
  {
    id: 'cat-7',
    name: 'Phụ kiện phòng tắm',
    slug: 'phu-kien-phong-tam',
    image_url: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=800',
    sort_order: 7,
    is_active: true,
    created_at: '2026-06-15T00:00:00.000Z',
  },
  {
    id: 'cat-8',
    name: 'Combo phòng tắm',
    slug: 'combo-phong-tam',
    image_url: 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&q=80&w=800',
    sort_order: 8,
    is_active: true,
    created_at: '2026-06-15T00:00:00.000Z',
  },
  {
    id: 'cat-9',
    name: 'Gạch ốp lát',
    slug: 'gach-op-lat',
    image_url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800',
    sort_order: 9,
    is_active: true,
    created_at: '2026-06-15T00:00:00.000Z',
  }
];

const initialProducts: Product[] = [
  {
    id: 'prod-1',
    name: 'Bồn cầu trứng cao cấp',
    slug: 'bon-cau-trung-cao-cap',
    sku: 'BC-TRUNG-01',
    category_id: 'cat-1',
    brand: 'TOTO',
    price: 8500000,
    sale_price: 6900000,
    is_in_stock: true,
    material: 'Men sứ nung Cefiontect chống bám bẩn',
    color: 'Trắng sứ bóng',
    dimensions: '680 x 470 x 520 mm',
    style: 'Hiện đại, sang trọng hình quả trứng độc đáo',
    technology: 'Hệ thống xả xoáy Tornado siêu êm, tiết kiệm nước',
    origin: 'Nhật Bản',
    warranty: '10 năm phần sứ, 2 năm phụ kiện',
    short_description: 'Bồn cầu một khối hình quả trứng độc đáo, thiết kế liền mạch dễ dàng vệ sinh, men sứ sáng bóng chống ố vàng vượt trội.',
    description: `## Bồn Cầu Trứng Cao Cấp TOTO - Đỉnh Cao Thiết Kế Phòng Tắm\nSản phẩm sở hữu kiểu dáng hình trứng tinh tế, sang trọng, mang lại điểm nhấn nghệ thuật độc đáo cho không gian phòng tắm của bạn:\n* **Thiết kế liền khối**: Không khe hở, giúp dễ dàng lau chùi và hạn chế tối đa vi khuẩn tích tụ.\n* **Men sứ Cefiontect độc quyền**: Bề mặt sứ siêu mịn ngăn ngừa chất bẩn bám dính, giữ bồn cầu luôn sạch bóng theo thời gian.\n* **Xả xoáy Tornado**: Dòng nước phun mạnh trực tiếp từ 2 cửa xả tạo lực hút xoáy mạnh mẽ cuốn trôi mọi cặn bẩn mà vẫn êm ái, tiết kiệm nước.`,
    specifications: {
      'Loại bồn cầu': 'Bồn cầu 1 khối (Liền khối)',
      'Tâm xả': '300 mm',
      'Lượng nước xả': '4.5L / 3.0L',
      'Hệ thống xả': 'Tornado Flushing',
      'Nắp bồn cầu': 'Nắp đóng êm khít hạn chế tiếng ồn',
    },
    seo_title: 'Bồn Cầu Trứng Cao Cấp TOTO Chính Hãng - Ken Thiết Bị Vệ Sinh',
    seo_description: 'Mua bồn cầu trứng một khối cao cấp thương hiệu TOTO giá tốt nhất tại Đồng Tháp. Men sứ chống bám bẩn Cefiontect, bảo hành 10 năm.',
    og_image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=800',
    is_active: true,
    is_featured: true,
    is_best_seller: true,
    is_promotion: true,
    created_at: '2026-06-15T00:00:00.000Z',
    images: [
      'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1521207418485-99c705420785?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1620626011761-996317b6979a?auto=format&fit=crop&q=80&w=800'
    ]
  },
  {
    id: 'prod-2',
    name: 'Bồn cầu thông minh cảm ứng',
    slug: 'bon-cau-thong-minh-cam-ung',
    sku: 'BC-SMART-02',
    category_id: 'cat-1',
    brand: 'INAX',
    price: 35000000,
    sale_price: 29900000,
    is_in_stock: true,
    material: 'Sứ Aqua Ceramic, nhựa kháng khuẩn ABS',
    color: 'Trắng tinh khôi',
    dimensions: '720 x 410 x 540 mm',
    style: 'Tối giản công nghệ Nhật Bản',
    technology: 'Nắp rửa điện tử rửa đa chức năng, sấy khô, sưởi ấm bệ ngồi, tự động đóng mở nắp',
    origin: 'Nhật Bản',
    warranty: '10 năm phần sứ, 3 năm phần điện tử',
    short_description: 'Bồn cầu thông minh tích hợp nắp rửa điện tử tự động đóng mở, tự động xả nước, sưởi ấm và sấy khô tiện nghi.',
    description: `## Bồn cầu thông minh INAX - Trải nghiệm vệ sinh chuẩn khách sạn 5 sao\nSản phẩm tích hợp các công nghệ thông minh tự động hoàn toàn, mang đến sự tiện lợi, an toàn và sạch sẽ tuyệt đối cho gia đình bạn:\n* **Tự động đóng mở nắp**: Cảm biến chuyển động tự mở nắp khi người dùng tiến lại gần và đóng nắp sau khi sử dụng.\n* **Vòi rửa kép kháng khuẩn**: Rửa trước và rửa sau bằng nước ấm có thể điều chỉnh áp lực, nhiệt độ và vị trí vòi phun.\n* **Sưởi ấm bệ ngồi & Sấy khô khí ấm**: Mang lại cảm giác thoải mái, ấm áp trong những ngày lạnh giá.\n* **Khử mùi tự động**: Màng lọc carbon hoạt tính tự động hoạt động giúp không khí phòng tắm luôn trong lành.`,
    specifications: {
      'Công suất tiêu thụ': '850W',
      'Nguồn điện': '220V / 50Hz',
      'Hệ thống xả': 'Siphon mạnh mẽ',
      'Công nghệ men': 'Aqua Ceramic 100 năm trắng sạch',
      'Bảng điều khiển': 'Điều khiển cầm tay không dây sang trọng',
    },
    seo_title: 'Bồn Cầu Thông Minh INAX Cảm Ứng Giá Tốt Nhất Đồng Tháp',
    seo_description: 'Showroom Ken Thiết Bị Vệ Sinh chuyên bán bồn cầu thông minh INAX cảm ứng cao cấp, công nghệ Aqua Ceramic tự xả rửa sấy khô hiện đại.',
    og_image: 'https://images.unsplash.com/photo-1521207418485-99c705420785?auto=format&fit=crop&q=80&w=800',
    is_active: true,
    is_featured: true,
    is_best_seller: false,
    is_promotion: true,
    created_at: '2026-06-15T00:00:00.000Z',
    images: [
      'https://images.unsplash.com/photo-1521207418485-99c705420785?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1620626011761-996317b6979a?auto=format&fit=crop&q=80&w=800'
    ]
  },
  {
    id: 'prod-3',
    name: 'Chậu lavabo đặt bàn đá vân mây',
    slug: 'chau-lavabo-dat-ban-da-van-may',
    sku: 'LV-DATBAN-03',
    category_id: 'cat-2',
    brand: 'TOTO',
    price: 4200000,
    sale_price: 3600000,
    is_in_stock: true,
    material: 'Sứ nung cao cấp tráng men kháng khuẩn',
    color: 'Trắng sứ vân mây xám nhẹ',
    dimensions: '500 x 400 x 150 mm',
    style: 'Nghệ thuật hiện đại đặt nổi',
    technology: 'Tráng men siêu mịn chống bám bẩn bọc vành nghệ thuật',
    origin: 'Việt Nam',
    warranty: '5 năm chính hãng',
    short_description: 'Chậu rửa mặt lavabo đặt nổi trên bàn đá với các họa tiết vân mây tự nhiên, mang đậm phong cách nghệ thuật đương đại.',
    description: `## Chậu Lavabo Đặt Bàn Nghệ Thuật TOTO\nKiểu dáng vuông bo góc nhẹ nhàng kết hợp hoa văn vân mây mộc mạc tinh xảo tạo cảm giác thư thái:\n* **Đặt nổi trên bàn đá**: Dễ phối đồ nội thất, tôn lên sự sang trọng đẳng cấp của phòng tắm.\n* **Chiều cao và lòng chậu sâu**: Giúp chống bắn nước tối đa khi rửa mặt, giữ bàn đá luôn khô ráo.\n* **Lỗ thoát nước tràn**: Ngăn tràn nước ra sàn phòng tắm nếu người dùng quên khóa vòi.`,
    specifications: {
      'Kiểu lắp đặt': 'Đặt nổi trên bàn đá',
      'Đường kính lỗ thoát nước': '45 mm',
      'Trọng lượng': '12.5 kg',
      'Hộp bao gồm': 'Thân chậu sứ, bộ xả nhấn thoát nước',
    },
    seo_title: 'Chậu Lavabo Đặt Bàn Đá Vân Mây TOTO - Ken Thiết Bị Vệ Sinh',
    seo_description: 'Bán chậu lavabo nghệ thuật đặt bàn đá vân mây chính hãng TOTO tại Đồng Tháp. Kiểu dáng đẹp mắt, chống ố vàng, giao hàng nhanh.',
    og_image: 'https://images.unsplash.com/photo-1620626011761-996317b6979a?auto=format&fit=crop&q=80&w=800',
    is_active: true,
    is_featured: true,
    is_best_seller: true,
    is_promotion: false,
    created_at: '2026-06-15T00:00:00.000Z',
    images: [
      'https://images.unsplash.com/photo-1620626011761-996317b6979a?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1521207418485-99c705420785?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&q=80&w=800'
    ]
  },
  {
    id: 'prod-4',
    name: 'Chậu lavabo âm bàn',
    slug: 'chau-lavabo-am-ban',
    sku: 'LV-AMBAN-04',
    category_id: 'cat-2',
    brand: 'INAX',
    price: 2500000,
    sale_price: 1990000,
    is_in_stock: true,
    material: 'Sứ nung phủ men Aqua Ceramic',
    color: 'Trắng bóng mịn',
    dimensions: '530 x 440 x 170 mm',
    style: 'Tối giản, gọn gàng',
    technology: 'Lắp âm dưới mặt bàn đá chống tràn nước và tiết kiệm không gian',
    origin: 'Việt Nam',
    warranty: '5 năm chính hãng',
    short_description: 'Chậu lavabo thiết kế đặt âm bàn đá hoàn toàn, giúp bề mặt bàn đá liền mạch và vô cùng dễ lau chùi.',
    description: `## Chậu Lavabo Âm Bàn INAX - Tối Ưu Diện Tích Sử Dụng\nLựa chọn hoàn hảo cho phòng tắm gia đình hoặc các dự án khách sạn, căn hộ cao cấp nhờ thiết kế giấu vành sang trọng:\n* **Đặt âm bàn tinh tế**: Giúp giải phóng hoàn toàn không gian phía trên mặt đá, tạo cảm giác rộng rãi hơn.\n* **Lau chùi nhanh chóng**: Dễ dàng gạt sạch nước và bụi bẩn từ mặt bàn trực tiếp xuống lòng chậu mà không bị vướng gờ.\n* **Độ bền cao**: Men sứ nung ở nhiệt độ cao 1200 độ C cho kết cấu chắc chắn bền bỉ.`,
    specifications: {
      'Kiểu lắp đặt': 'Âm toàn phần dưới bàn đá',
      'Công nghệ men': 'Aqua Ceramic siêu chống bám bẩn',
      'Đường kính lỗ xả': '44 mm',
    },
    seo_title: 'Chậu Lavabo Âm Bàn Đá INAX Chính Hãng Giá Tốt Đồng Tháp',
    seo_description: 'Mua chậu rửa mặt lavabo âm bàn đá INAX chống ố vàng 100 năm. Hỗ trợ kỹ thuật lắp đặt tận nhà tại Lấp Vò, Sa Đéc, Cao Lãnh.',
    og_image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=800',
    is_active: true,
    is_featured: false,
    is_best_seller: true,
    is_promotion: false,
    created_at: '2026-06-15T00:00:00.000Z',
    images: [
      'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1521207418485-99c705420785?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1620626011761-996317b6979a?auto=format&fit=crop&q=80&w=800'
    ]
  },
  {
    id: 'prod-5',
    name: 'Tủ lavabo PVC chống nước',
    slug: 'tu-lavabo-pvc-chong-nuoc',
    sku: 'TL-PVC-05',
    category_id: 'cat-3',
    brand: 'Hoàng Gia',
    price: 9500000,
    sale_price: 7900000,
    is_in_stock: true,
    material: 'Tấm nhựa PVC Foam đặc dày 18mm chống thấm tuyệt đối',
    color: 'Xám bê tông nhám hiện đại',
    dimensions: '800 x 480 x 550 mm',
    style: 'Tủ treo tường hiện đại tối giản',
    technology: 'Bản lề inox 304 giảm chấn chống rỉ, bề mặt phủ acrylic/sơn PU cao cấp',
    origin: 'Việt Nam',
    warranty: '3 năm khung tủ, 1 năm phụ kiện bản lề',
    short_description: 'Bộ tủ chậu lavabo chất liệu nhựa PVC đặc cao cấp chống cong vênh mối mọt, hoàn toàn không thấm nước trong môi trường ẩm ướt.',
    description: `## Bộ Tủ Chậu Lavabo PVC Treo Tường Hoàng Gia\nGiải pháp 2 trong 1 tích hợp ngăn tủ đựng đồ dùng sữa tắm, khăn tắm bên dưới và lavabo bên trên, giúp phòng tắm luôn ngăn nắp, gọn gàng:\n* **100% Chống nước**: Nhựa PVC Foam đặc không thấm nước, không ẩm mốc hay phồng rộp như gỗ công nghiệp thông thường.\n* **Bản lề giảm chấn Inox 304**: Đóng mở êm nhẹ không gây tiếng động, chống rỉ sét tuyệt đối trong điều kiện hơi ẩm cao.\n* **Ngăn chứa rộng rãi**: Đựng gọn gàng chai dầu gội, mỹ phẩm, giấy vệ sinh dự trữ khuất khỏi tầm mắt.`,
    specifications: {
      'Chất liệu khung tủ': 'Nhựa PVC đặc dày 18mm',
      'Kiểu đóng mở': 'Cánh mở giảm chấn êm ái',
      'Màu sắc ngoại thất': 'Xám xi măng giả đá sơn PU cao cấp',
      'Định dạng lắp đặt': 'Treo tường (có tắc kê sắt chịu lực)',
    },
    seo_title: 'Tủ Chậu Lavabo PVC Chống Nước Giá Tốt - Ken Thiết Bị Vệ Sinh',
    seo_description: 'Bộ tủ lavabo nhựa PVC treo tường phòng tắm chống mối mọt cong vênh. Thiết kế hiện đại kiểu dáng sang trọng bày bán tại showroom Đồng Tháp.',
    og_image: 'https://images.unsplash.com/photo-1620626011761-996317b6979a?auto=format&fit=crop&q=80&w=800',
    is_active: true,
    is_featured: true,
    is_best_seller: true,
    is_promotion: true,
    created_at: '2026-06-15T00:00:00.000Z',
    images: [
      'https://images.unsplash.com/photo-1620626011761-996317b6979a?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&q=80&w=800'
    ]
  },
  {
    id: 'prod-6',
    name: 'Gương LED cảm ứng',
    slug: 'guong-led-cam-ung',
    sku: 'G-LED-06',
    category_id: 'cat-4',
    brand: 'Hoàng Gia',
    price: 3200000,
    sale_price: 2490000,
    is_in_stock: true,
    material: 'Phôi gương Bỉ AGC nhập khẩu dày 5mm tráng bạc 8 lớp',
    color: 'Đèn LED ánh sáng ấm/sáng trắng',
    dimensions: 'Đường kính 600 mm (Tròn)',
    style: 'Gương tròn treo tường tích hợp công nghệ',
    technology: 'Nút nguồn cảm ứng trên mặt gương, sấy phá sương mờ, đèn LED rọi viền hắt tường',
    origin: 'Việt Nam',
    warranty: '2 năm nguồn và LED, 5 năm mặt gương',
    short_description: 'Gương phòng tắm thông minh có dải LED rọi sáng hắt lưng tinh tế, tích hợp cảm ứng một chạm và chức năng sấy gương chống bám hơi nước.',
    description: `## Gương LED Cảm Ứng Thông Minh - Điểm Nhấn Công Nghệ\nTrải nghiệm soi gương sắc nét nhờ gương Bỉ tráng bạc cao cấp kết hợp dải ánh sáng LED lung linh:\n* **Cảm ứng một chạm**: Chạm nhẹ nút nguồn phát sáng trên mặt gương để bật tắt dải LED tiện lợi.\n* **Chức năng sấy gương (Phá sương)**: Tự động làm nóng nhẹ bề mặt để làm tan hơi nước bám sau khi tắm nước nóng, giữ gương luôn trong suốt.\n* **Phôi gương Bỉ AGC nhập khẩu**: Chống ố mốc, ngăn ăn mòn bởi hóa chất và hơi ẩm muối biển vượt trội.`,
    specifications: {
      'Kiểu dáng': 'Tròn (Viền mài bóng thẩm mỹ)',
      'Nguồn điện hắt sáng': 'Adapter 12V siêu an toàn chống nước IP67',
      'Loại bóng LED': 'LED dây Hàn Quốc siêu sáng, tuổi thọ 50.000 giờ',
      'Định vị treo': 'Khung nhôm định hình treo móc chắc chắn phía sau',
    },
    seo_title: 'Gương LED Cảm Ứng Thông Minh Phòng Tắm - Ken Thiết Bị Vệ Sinh',
    seo_description: 'Cung cấp gương đèn LED cảm ứng có sấy gương chống bám sương mờ tại Đồng Tháp. Thiết kế gương tròn nghệ thuật treo lavabo.',
    og_image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&q=80&w=800',
    is_active: true,
    is_featured: false,
    is_best_seller: true,
    is_promotion: false,
    created_at: '2026-06-15T00:00:00.000Z',
    images: [
      'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1620626011761-996317b6979a?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=800'
    ]
  },
  {
    id: 'prod-7',
    name: 'Sen cây nóng lạnh mạ PVD',
    slug: 'sen-cay-nong-lanh-ma-pvd',
    sku: 'SC-PVD-07',
    category_id: 'cat-5',
    brand: 'Kohler',
    price: 15500000,
    sale_price: 12900000,
    is_in_stock: true,
    material: 'Đồng thau đúc nguyên khối, mạ PVD Gold champagne',
    color: 'Vàng gold bóng gương',
    dimensions: 'Thân cây cao điều chỉnh 850 - 1200 mm',
    style: 'Hoàng gia cổ điển pha tân cổ điển sang trọng',
    technology: 'Van đĩa bằng sứ chống rò rỉ nước, trộn khí vào nước Air-injection tạo dòng nước êm ái massage',
    origin: 'Đức (Nhập khẩu nguyên bộ)',
    warranty: '5 năm toàn diện củ sen và thân cây',
    short_description: 'Sen cây tắm đứng cao cấp mạ PVD màu vàng sang trọng đúc đồng thau đầm tay, bát sen lớn phun tia nước ngậm khí êm ái.',
    description: `## Sen Cây Tắm Đứng Nóng Lạnh Kohler Mạ PVD Vàng Gold\nMang cả trải nghiệm Spa thư giãn đẳng cấp vào ngôi nhà của bạn với sản phẩm sen cây mạ vàng hoàng gia chống trầy xước ăn mòn cực tốt:\n* **Đồng thau đúc nguyên chất**: Hàm lượng chì cực thấp dưới mức tiêu chuẩn bảo vệ sức khỏe gia đình tuyệt đối.\n* **Mạ PVD vàng Gold**: Công nghệ mạ chân không tiên tiến cho lớp phủ bền bỉ gấp 3 lần mạ điện thông thường, không phai màu hay bong tróc.\n* **Bát sen trần lớn**: Xoay linh hoạt góc phun nước, dòng nước ngậm khí tạo hạt nước to mềm mại ôm trọn cơ thể, giảm mỏi mệt hiệu quả.`,
    specifications: {
      'Chế độ tắm': '3 chế độ xả (Bát sen trần, sen tay di động, vòi xả chậu)',
      'Lõi van trộn nước': 'Đĩa sứ Ceramic bền bỉ chịu áp lực cao',
      'Đầu ren kết nối': 'G1/2 inch tiêu chuẩn phù hợp đường ống chờ',
      'Dây sen tay': 'Nhựa cao cấp chống xoắn rối dây',
    },
    seo_title: 'Sen Cây Kohler Mạ Vàng PVD Cao Cấp - Ken Thiết Bị Vệ Sinh',
    seo_description: 'Showroom Ken Thiết Bị Vệ Sinh chuyên bán sen cây tắm đứng nóng lạnh Kohler nhập khẩu mạ vàng PVD bóng loáng. Tư vấn thi công phòng tắm biệt thự.',
    og_image: 'https://images.unsplash.com/photo-1585137687842-88f58b763ec8?auto=format&fit=crop&q=80&w=800',
    is_active: true,
    is_featured: true,
    is_best_seller: true,
    is_promotion: true,
    created_at: '2026-06-15T00:00:00.000Z',
    images: [
      'https://images.unsplash.com/photo-1585137687842-88f58b763ec8?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1521207418485-99c705420785?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=800'
    ]
  },
  {
    id: 'prod-8',
    name: 'Vòi lavabo mạ PVD',
    slug: 'voi-lavabo-ma-pvd',
    sku: 'V-PVD-08',
    category_id: 'cat-6',
    brand: 'Kohler',
    price: 4800000,
    sale_price: 3990000,
    is_in_stock: true,
    material: 'Đồng thau đúc nguyên khối mạ PVD đen nhám chống bám vân tay',
    color: 'Đen mờ Matte Black huyền bí',
    dimensions: 'Chiều cao vòi 220 mm (Loại vòi cổ cao lắp chậu đặt nổi)',
    style: 'Tối giản sang trọng, cá tính',
    technology: 'Lưới lọc tạo bọt Neoperl Thụy Sĩ chống bắn tóe nước, tay gạt điều chỉnh gật gù siêu mượt',
    origin: 'Đức',
    warranty: '5 năm van lõi',
    short_description: 'Vòi chậu rửa mặt lavabo nóng lạnh thiết kế thanh thoát, màu đen nhám huyền bí sang trọng chống bám dính nước và vân tay.',
    description: `## Vòi Lavabo Nóng Lạnh Matte Black Kohler\nThiết kế nghệ thuật cá tính hiện đại, phù hợp đi kèm với các mẫu chậu lavabo đặt nổi trên bàn đá vân mây hoặc bàn tối màu:\n* **Bề mặt đen nhám mờ**: Lớp mạ PVD đen mịn chống trầy xước bong tróc, hạn chế vết ố cặn canxi của nước tối đa.\n* **Đầu vòi tạo bọt Thụy Sĩ**: Hòa trộn không khí tạo dòng nước sủi bọt êm dịu, không lo bị bắn nước tung tóe ra ngoài chậu.\n* **Gật gù điều chỉnh trơn tru**: Cần gạt nhẹ nhàng kiểm soát chính xác lưu lượng và nhiệt độ nước nóng lạnh.`,
    specifications: {
      'Hệ nóng lạnh': '2 đường ống chờ cấp nước nóng lạnh đi kèm',
      'Chiều cao vòi': '220 mm (Phù hợp lavabo dương bàn)',
      'Lưu lượng xả': '5L / phút tại áp suất 3 bar',
    },
    seo_title: 'Vòi Chậu Lavabo Kohler Đen Nhám Mạ PVD - Ken Thiết Bị Vệ Sinh',
    seo_description: 'Mua vòi lavabo nóng lạnh Kohler cổ cao màu đen nhám mạ PVD cao cấp. Giao hàng toàn quốc, hỗ trợ kỹ thuật bảo hành lâu dài.',
    og_image: 'https://images.unsplash.com/photo-1585137687842-88f58b763ec8?auto=format&fit=crop&q=80&w=800',
    is_active: true,
    is_featured: false,
    is_best_seller: true,
    is_promotion: false,
    created_at: '2026-06-15T00:00:00.000Z',
    images: [
      'https://images.unsplash.com/photo-1585137687842-88f58b763ec8?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1521207418485-99c705420785?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1620626011761-996317b6979a?auto=format&fit=crop&q=80&w=800'
    ]
  },
  {
    id: 'prod-9',
    name: 'Kệ phụ kiện phòng tắm',
    slug: 'ke-phu-kien-phong-tam',
    sku: 'PK-INOX-09',
    category_id: 'cat-7',
    brand: 'TOTO',
    price: 1500000,
    sale_price: 1200000,
    is_in_stock: true,
    material: 'Inox 304 không rỉ sáng bóng',
    color: 'Màu kim loại bạc gương',
    dimensions: 'Dài 600 mm rộng 120 mm',
    style: 'Kệ vắt khăn giàn đa năng',
    technology: 'Hàn chập CNC tinh xảo, bắt vít treo tường giấu chân',
    origin: 'Việt Nam',
    warranty: '5 năm không hoen rỉ',
    short_description: 'Kệ giàn vắt khăn kết hợp giá để quần áo sạch treo tường nhà tắm chất liệu Inox 304 siêu bền bỉ chịu lực cực cao.',
    description: `## Kệ Giàn Khăn Đa Năng Inox TOTO - Phụ Kiện Không Thể Thiếu\nThiết kế thông minh tiết kiệm tối đa diện tích phòng tắm:\n* **Inox 304 cao cấp**: Chống oxy hóa rỉ sét trong môi trường ẩm mặn của nhà tắm, giữ độ sáng đẹp mãi.\n* **Thiết kế 2 tầng rộng rãi**: Tầng trên để quần áo khô sạch gấp gọn, tầng dưới vắt các khăn ẩm nhanh ráo nước.\n* **Tải trọng cao lên tới 20kg**: Bắt vít chắc chắn vào tường không lo lung lay hay rụng kệ.`,
    specifications: {
      'Chất liệu chính': 'Thép không gỉ SUS 304 cao cấp',
      'Lắp đặt': 'Bắt vít lở vào tường gạch',
      'Độ dày thanh inox': '1.2 mm',
    },
    seo_title: 'Giàn Khăn Phụ Kiện Nhà Tắm Inox 304 TOTO - Ken Thiết Bị Vệ Sinh',
    seo_description: 'Mua kệ vắt khăn giàn nhà tắm inox 304 chống rỉ sét chính hãng TOTO tại Đồng Tháp. Giá rẻ lắp đặt dễ dàng thẩm mỹ cao.',
    og_image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=800',
    is_active: true,
    is_featured: false,
    is_best_seller: false,
    is_promotion: false,
    created_at: '2026-06-15T00:00:00.000Z',
    images: [
      'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1620626011761-996317b6979a?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=800'
    ]
  },
  {
    id: 'prod-10',
    name: 'Combo phòng tắm hiện đại',
    slug: 'combo-phong-tam-hien-dai',
    sku: 'COMBO-HIEN-DAI-10',
    category_id: 'cat-8',
    brand: 'Hoàng Gia',
    price: 41500000,
    sale_price: 34900000,
    is_in_stock: true,
    material: 'Men sứ Aqua Ceramic, đồng thau mạ PVD, nhựa PVC chống nước',
    color: 'Trắng / Xám ghi / Vàng Gold phối hợp',
    dimensions: 'Phù hợp phòng tắm diện tích 4 - 8m2',
    style: 'Hiện đại sang trọng đẳng cấp',
    technology: 'Nắp bồn cầu đóng êm xả xoáy, sấy gương cảm ứng, van sen trộn bọt ngậm khí chống ồn',
    origin: 'Việt Nam & Đức liên doanh',
    warranty: 'Đồng bộ chính hãng theo từng cấu phần thiết bị',
    short_description: 'Giải pháp phòng tắm cao cấp phối sẵn đồng bộ bao gồm: Bồn cầu trứng, tủ lavabo PVC chống nước, gương LED tròn, sen cây mạ vàng và vòi nóng lạnh đen.',
    description: `## Combo Thiết Bị Vệ Sinh Phòng Tắm Luxury Gold Hoàng Gia\nGói thiết kế tối ưu hóa sự phối hợp màu sắc, chất liệu và kích thước giúp bạn sở hữu phòng tắm đẹp lộng lẫy như khách sạn 5 sao mà không tốn công lựa chọn rời rạc:\n1. **Bồn cầu trứng cao cấp TOTO**: (Bảo hành 10 năm sứ)\n2. **Bộ tủ lavabo PVC chống nước**: (Xám bê tông chống ẩm mốc)\n3. **Gương LED cảm ứng thông minh**: (Có sưởi gương phá sương)\n4. **Sen cây nóng lạnh Kohler mạ vàng PVD**: (Sang trọng, xả tắm êm ái)\n5. **Vòi lavabo nóng lạnh Kohler Matte Black**: (Cá tính chống trầy xước)\n\n*Khách hàng mua trọn bộ combo này được giảm giá đặc biệt tới 15% so với mua đơn lẻ.*`,
    specifications: {
      'Số lượng thiết bị': '5 thiết bị chính kèm đai ốc lắp đặt',
      'Độ tương thích phong cách': 'Tuyệt đối (Modern Luxury)',
      'Giao hàng': 'Miễn phí vận chuyển nội tỉnh Đồng Tháp',
    },
    seo_title: 'Trọn Bộ Combo Thiết Bị Vệ Sinh Phòng Tắm Đẹp - Ken Thiết Bị Vệ Sinh',
    seo_description: 'Báo giá combo thiết bị vệ sinh phòng tắm hiện đại trọn gói bao gồm bồn cầu, chậu tủ chậu rửa mặt gương đèn led và sen cây tắm đứng tại Đồng Tháp.',
    og_image: 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&q=80&w=800',
    is_active: true,
    is_featured: true,
    is_best_seller: true,
    is_promotion: true,
    created_at: '2026-06-15T00:00:00.000Z',
    images: [
      'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1620626011761-996317b6979a?auto=format&fit=crop&q=80&w=800'
    ]
  }
];

const initialSliders: Slider[] = [
  {
    id: 'slide-1',
    title: 'Thiết bị vệ sinh cao cấp',
    description: 'Ken Thiết Bị Vệ Sinh chuyên phân phối bồn cầu, lavabo, tủ chậu, sen vòi và phụ kiện phòng tắm chính hãng TOTO, INAX, Kohler hàng đầu tại Đồng Tháp.',
    image_desktop: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1600',
    image_mobile: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800',
    cta_text: 'Xem sản phẩm',
    cta_link: '/san-pham',
    sort_order: 1,
    is_active: true,
    created_at: '2026-06-15T00:00:00.000Z',
  },
  {
    id: 'slide-2',
    title: 'Combo phòng tắm sang trọng',
    description: 'Trọn bộ combo thiết bị vệ sinh cao cấp được phối sẵn đồng bộ thẩm mỹ, tiết kiệm chi phí lắp đặt và bảo hành đồng bộ lên đến 15%.',
    image_desktop: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=1600',
    image_mobile: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=800',
    cta_text: 'Xem gói combo',
    cta_link: '/combo',
    sort_order: 2,
    is_active: true,
    created_at: '2026-06-15T00:00:00.000Z',
  },
  {
    id: 'slide-3',
    title: 'Tư vấn thiết bị vệ sinh cho nhà mới',
    description: 'Khảo sát tận công trình, lên thiết kế phối cảnh và lập bảng báo giá thiết bị tối ưu công năng, phù hợp phong thủy và khả năng tài chính.',
    image_desktop: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&q=80&w=1600',
    image_mobile: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&q=80&w=800',
    cta_text: 'Đăng ký tư vấn',
    cta_link: '/lien-he',
    sort_order: 3,
    is_active: true,
    created_at: '2026-06-15T00:00:00.000Z',
  }
];

const initialCombos: Combo[] = [
  {
    id: 'combo-1',
    name: 'Combo Phòng Tắm Hiện Đại Luxury',
    slug: 'combo-phong-tam-hien-dai-luxury',
    description: 'Giải pháp trọn gói phòng tắm sang trọng đồng bộ bao gồm: Bồn cầu trứng cao cấp, tủ lavabo PVC chống nước, gương LED cảm ứng, sen cây nóng lạnh mạ PVD vàng gold và vòi lavabo mạ PVD.',
    price: 41500000,
    sale_price: 34900000,
    image_url: 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&q=80&w=800',
    is_active: true,
    created_at: '2026-06-15T00:00:00.000Z',
    product_ids: ['prod-1', 'prod-5', 'prod-6', 'prod-7', 'prod-8']
  }
];

const initialPosts: Post[] = [
  {
    id: 'post-1',
    title: 'Cách chọn bồn cầu phù hợp cho không gian nhà vệ sinh',
    slug: 'cach-chon-bon-cau-phu-hop-cho-khong-gian-nha-ve-sinh',
    summary: 'Kinh nghiệm vàng để chọn mua bồn cầu một khối, bồn cầu treo tường hay bồn cầu thông minh phù hợp diện tích và phong cách nội thất phòng tắm.',
    content: `# Cách chọn bồn cầu phù hợp cho không gian nhà vệ sinh\n\nKhi hoàn thiện nhà mới hoặc cải tạo nhà tắm cũ, việc chọn mua một chiếc bồn cầu (bệt vệ sinh) phù hợp là rất quan trọng vì nó quyết định tính tiện nghi lâu dài của gia đình.\n\n## 1. Dựa trên diện tích phòng tắm\n\n* **Phòng tắm nhỏ (dưới 4m2)**: Nên ưu tiên bồn cầu treo tường hoặc các dòng bồn cầu 1 khối dáng thon gọn để tối ưu hóa lối đi lại, giúp sàn nhà tắm thông thoáng hơn.\n* **Phòng tắm vừa và lớn**: Bạn hoàn toàn có thể thoải mái chọn các mẫu bồn cầu 1 khối sang trọng dáng tròn lớn như bồn cầu trứng TOTO hoặc nâng cấp lên bồn cầu cảm ứng thông minh INAX.\n\n## 2. Công nghệ men sứ chống bám bẩn\n\nMen sứ là yếu tố quyết định độ bền đẹp sạch sẽ của thiết bị vệ sinh. Các công nghệ men sứ nung như Cefiontect của TOTO hay Aqua Ceramic của INAX giúp lấp đầy các lỗ nhỏ li ti trên bề mặt sứ, tạo độ láng mịn tuyệt đối khiến vết bẩn, cặn nước và vi khuẩn không thể bám dính. Nhờ đó, bồn cầu luôn giữ được màu sắc trắng tinh khôi, ngăn ố vàng và dễ dàng cọ rửa mà không cần lạm dụng chất tẩy rửa mạnh.\n\n## 3. Hệ thống xả hiệu quả và êm ái\n\nMột bồn cầu tốt phải có lực xả cuốn trôi sạch sẽ chất bẩn chỉ trong một lần nhấn nút. Công nghệ xả xoáy Tornado hoặc hút chân không đang là xu hướng được ưa chuộng nhất nhờ tạo dòng xoáy nước mạnh mẽ quanh lòng bệt giúp vệ sinh mọi ngóc ngách mà lại hoạt động cực kỳ êm ái, giảm thiểu tiếng ồn đáng kể so với kiểu xả đẩy truyền thống.`,
    image_url: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=800',
    seo_title: 'Kinh Nghiệm Chọn Bồn Cầu Cho Phòng Tắm - Ken Thiết Bị Vệ Sinh',
    seo_description: 'Hướng dẫn các tiêu chuẩn cốt lõi chọn mua bồn cầu vệ sinh: Kích thước, công nghệ men sứ, hệ thống xả và thương hiệu uy tín chính hãng.',
    seo_keywords: 'chọn bồn cầu, bệt vệ sinh, thiết bị vệ sinh, bồn cầu toto, bồn cầu inax',
    og_image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=800',
    is_active: true,
    is_featured: true,
    created_at: '2026-06-15T00:00:00.000Z',
  },
  {
    id: 'post-2',
    title: 'Xu hướng thiết kế phòng tắm hiện đại sang trọng năm 2026',
    slug: 'xu-huong-thiet-ke-phong-tam-hien-dai-sang-trong-nam-2026',
    summary: 'Khám phá các phong cách thiết kế phòng tắm được ưa chuộng nhất: Tối giản cao cấp, sự lên ngôi của thiết bị mạ màu vàng gold và gương thông minh.',
    content: `# Xu hướng thiết kế phòng tắm hiện đại sang trọng năm 2026\n\nPhòng tắm ngày nay không đơn thuần chỉ là nơi tắm rửa sinh hoạt cá nhân, mà đã trở thành không gian thư giãn, phục hồi năng lượng sau những giờ làm việc mệt mỏi. Cùng điểm qua các xu hướng thiết kế đang dẫn đầu hiện nay:\n\n## 1. Phong cách Showroom tối giản cao cấp (Modern Minimalist Showroom)\n\nLấy cảm hứng từ các khách sạn và resort 5 sao, thiết kế phòng tắm tối giản hướng tới việc tối giản đồ đạc bằng cách sử dụng các tủ chậu lavabo PVC giấu đồ đạc gọn gàng. Tông màu chủ đạo là xám nhạt, xám bê tông, be sáng phối kết hợp cùng gạch granite vân đá marble bản lớn ốp kịch trần tạo cảm giác liền mạch, sạch sẽ và thoáng đãng.\n\n## 2. Điểm nhấn kim loại mạ vàng PVD hoặc đen nhám\n\nThay vì các phụ kiện vòi sen mạ crom màu bạc truyền thống, năm 2026 chứng kiến sự thống trị của công nghệ mạ PVD (mạ bốc hơi vật lý bám dính cực cao):\n* **Sen cây mạ vàng Gold**: Mang lại nét vương giả, ấm cúng và đầy tính thẩm mỹ nghệ thuật.\n* **Vòi chậu đen nhám (Matte Black)**: Thể hiện cá tính mạnh mẽ, tối giản và chống bám dấu vân tay hoàn hảo.\n\n## 3. Sự đồng hành của công nghệ thông minh\n\nPhòng tắm hiện đại không thể thiếu các thiết bị thông minh nâng niu người dùng:\n* **Gương đèn LED cảm ứng**: Không chỉ chiếu sáng lung linh hỗ trợ trang điểm, cạo râu mà còn tích hợp cảm biến sấy gương chống sương mờ hơi nước.\n* **Bồn cầu thông minh cảm ứng**: Tự động rửa, sấy, sưởi ấm bệ ngồi và tự động đóng mở nắp xả nước vệ sinh.`,
    image_url: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&q=80&w=800',
    seo_title: 'Xu Hướng Thiết Kế Phòng Tắm Đẹp Sang Trọng 2026 - Ken Thiết Bị Vệ Sinh',
    seo_description: 'Những ý tưởng thiết kế phòng tắm hiện đại: Cách chọn tông màu, phụ kiện mạ màu vàng PVD và kết hợp tủ chậu chậu rửa lavabo thông minh.',
    seo_keywords: 'thiết kế phòng tắm, phòng tắm đẹp, xu hướng phòng tắm 2026, thiết bị vệ sinh cao cấp',
    og_image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&q=80&w=800',
    is_active: true,
    is_featured: true,
    created_at: '2026-06-15T00:00:00.000Z',
  }
];

const defaultSettings = {
  website_name: 'Ken Thiết Bị Vệ Sinh',
  logo_url: '/logo.png',
  favicon_url: '',
  og_image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&auto=format&fit=crop&q=80',
  hotline: '0787990047',
  zalo: 'https://zalo.me/0787990047',
  email: 'mk.d.kaka@gmail.com',
  address: 'Long Hưng, Đồng Tháp',
  google_maps: '<iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d59663.090626388484!2d105.7078342417743!3d10.315715873998782!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x310a30026e632bcf%3A0x3344e99f471e98d!2zTG9uZyBIxrbuY6AgQSwgTOG6pXAgVsOyLCDEkOG7k25nIFRow6Fw!5e0!3m2!1svi!2svn!4v1700000000000!5m2!1svi!2svn" width="100%" height="450" style="border:0;" allowfullscreen="" loading="lazy"></iframe>',
  social_facebook: 'https://facebook.com/',
  social_youtube: 'https://youtube.com/',
  social_tiktok: 'https://tiktok.com/',
  seo_title: 'Ken Thiết Bị Vệ Sinh | Thiết Bị Vệ Sinh Cao Cấp',
  seo_description: 'Ken Thiết Bị Vệ Sinh chuyên cung cấp bồn cầu, lavabo, sen cây, vòi lavabo, tủ lavabo, gương LED, phụ kiện phòng tắm và combo thiết bị vệ sinh cao cấp tại Đồng Tháp.',
  schema_org: '{"@context": "https://schema.org", "@type": "Organization", "name": "Ken Thiết Bị Vệ Sinh", "url": "http://localhost:3000"}',
  schema_local: '{"@context": "https://schema.org", "@type": "LocalBusiness", "name": "Ken Thiết Bị Vệ Sinh", "address": "Long Hưng, Đồng Tháp", "telephone": "0787990047"}',
};

const defaultPages = {
  home: {
    hero_title: 'Ken Thiết Bị Vệ Sinh Cao Cấp',
    hero_description: 'Chuyên cung cấp bồn cầu, lavabo, sen tắm đứng, tủ chậu tủ gương và gạch ốp lát chất lượng hàng đầu. Cam kết chính hãng 100%, bảo hành dài hạn.',
    hero_cta_text: 'Khám Phá Sản Phẩm',
    hero_cta_link: '/san-pham',
    commitments: [
      { title: 'Chính Hãng 100%', description: 'Mọi thiết bị bán ra đều cam kết nguồn gốc xuất xứ chính hãng TOTO, INAX, Kohler rõ ràng, đền bù 200% nếu phát hiện giả mạo.' },
      { title: 'Bảo Hành Dài Hạn', description: 'Chế độ bảo hành chính hãng từ 2 đến 10 năm kèm dịch vụ bảo dưỡng định kỳ miễn phí tại nhà.' },
      { title: 'Thiết Kế Đồng Bộ', description: 'Đa dạng mẫu mã để phối hợp đồng bộ phong cách, tạo cảm giác sang trọng hài hòa cho toàn bộ phòng tắm.' },
      { title: 'Hỗ Trợ Khảo Sát', description: 'Kỹ thuật viên khảo sát trực tiếp mặt bằng, tư vấn vị trí đường nước chờ và tư vấn lắp đặt miễn phí.' },
      { title: 'Giao Hàng Tận Nơi', description: 'Dịch vụ vận chuyển chuyên nghiệp giao hàng trực tiếp đến tận chân công trình an toàn trên toàn khu vực Đồng Tháp.' }
    ],
    showroom_images: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=800&auto=format&fit=crop&q=80'
    ]
  },
  about: {
    title: 'Giới thiệu về Ken Thiết Bị Vệ Sinh',
    banner_url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&auto=format&fit=crop&q=80',
    introduction: 'Ken Thiết Bị Vệ Sinh tự hào là showroom uy tín hàng đầu tại Đồng Tháp chuyên cung cấp các giải pháp toàn diện cho không gian nhà vệ sinh và phòng tắm cao cấp. Với mục tiêu nâng tầm chất lượng cuộc sống cho khách hàng, chúng tôi đem đến các sản phẩm bồn cầu thông minh, lavabo nghệ thuật, sen cây mạ màu công nghệ PVD bền bỉ và phụ kiện sang trọng từ các thương hiệu hàng đầu thế giới.',
    mission: 'Cung cấp những thiết bị vệ sinh chính hãng chất lượng cao cùng giải pháp thiết kế tối ưu, giúp gia chủ kiến tạo không gian sống tiện nghi, sạch sẽ và thư giãn nhất.',
    vision: 'Trở thành điểm đến mua sắm thiết bị vệ sinh, gạch ốp lát tin cậy, quy mô và dịch vụ chu đáo nhất khu vực Đồng Tháp.',
    values: 'Chất lượng hàng đầu - Uy tín trung thực - Tư vấn tận tâm - Bảo hành dài hạn.',
    showroom_images: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800&auto=format&fit=crop&q=80'
    ],
    seo_title: 'Giới Thiệu Showroom Ken Thiết Bị Vệ Sinh Đồng Tháp',
    seo_description: 'Tìm hiểu về sứ mệnh, tầm nhìn và các cam kết vàng của showroom Ken Thiết Bị Vệ Sinh tại Đồng Tháp. Đối tác tin cậy của mọi ngôi nhà.',
  },
  contact: {
    title: 'Liên Hệ Đặt Lịch Tư Vấn Xem Mẫu',
    banner_url: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=1200&auto=format&fit=crop&q=80',
    hours: 'Thứ 2 - Chủ Nhật: 7:30 - 19:30',
    seo_title: 'Liên Hệ Ken Thiết Bị Vệ Sinh Đồng Tháp - Nhận Báo Giá',
    seo_description: 'Địa chỉ, số điện thoại Hotline và link Zalo hỗ trợ chính thức của showroom thiết bị vệ sinh cao cấp Ken tại Long Hưng, Đồng Tháp.',
  }
};

const initialInquiries: Inquiry[] = [
  {
    id: 'inq-1',
    name: 'Nguyễn Văn Hùng',
    phone: '0912345678',
    email: 'hungnv@gmail.com',
    message: 'Tôi muốn tư vấn và nhận báo giá lắp đặt trọn gói combo phòng tắm hiện đại.',
    status: 'pending',
    notes: 'Cần tư vấn trọn gói thiết bị cho nhà mới xây. Sẽ ghé showroom xem trực tiếp.',
    created_at: '2026-06-15T01:30:00.000Z'
  }
];

const initialQuoteRequests: QuoteRequest[] = [
  {
    id: 'qr-1',
    name: 'Trần Thị Mai',
    phone: '0988777666',
    email: 'maitran@hotmail.com',
    target_type: 'combo',
    target_id: 'combo-1',
    message: 'Tôi muốn yêu cầu báo giá chi tiết và chiết khấu cho gói Combo phòng tắm hiện đại luxury.',
    status: 'pending',
    notes: '',
    created_at: '2026-06-15T02:15:00.000Z'
  }
];

// LocalStorage Helper
const KEYS = {
  CATEGORIES: 'nvs_categories',
  PRODUCTS: 'nvs_products',
  SLIDERS: 'nvs_sliders',
  COMBOS: 'nvs_combos',
  POSTS: 'nvs_posts',
  SETTINGS: 'nvs_settings',
  PAGES: 'nvs_pages',
  INQUIRIES: 'nvs_inquiries',
  QUOTES: 'nvs_quotes',
};

function getStorageItem<T>(key: string, defaultVal: T): T {
  if (typeof window === 'undefined') return defaultVal;
  const item = localStorage.getItem(key);
  if (!item) {
    localStorage.setItem(key, JSON.stringify(defaultVal));
    return defaultVal;
  }
  try {
    return JSON.parse(item) as T;
  } catch (e) {
    return defaultVal;
  }
}

function setStorageItem<T>(key: string, val: T) {
  if (typeof window !== 'undefined') {
    localStorage.setItem(key, JSON.stringify(val));
  }
}

export function initLocalStorageState() {
  if (typeof window === 'undefined') return;
  getStorageItem(KEYS.CATEGORIES, initialCategories);
  getStorageItem(KEYS.PRODUCTS, initialProducts);
  getStorageItem(KEYS.SLIDERS, initialSliders);
  getStorageItem(KEYS.COMBOS, initialCombos);
  getStorageItem(KEYS.POSTS, initialPosts);
  getStorageItem(KEYS.SETTINGS, defaultSettings);
  getStorageItem(KEYS.PAGES, defaultPages);
  getStorageItem(KEYS.INQUIRIES, initialInquiries);
  getStorageItem(KEYS.QUOTES, initialQuoteRequests);
}

// LocalStorage operations wrapper
export const LocalStorageService = {
  // Categories
  getCategories: async (): Promise<Category[]> => {
    initLocalStorageState();
    return getStorageItem<Category[]>(KEYS.CATEGORIES, initialCategories);
  },
  saveCategory: async (cat: Partial<Category> & { name: string }): Promise<Category> => {
    initLocalStorageState();
    const list = getStorageItem<Category[]>(KEYS.CATEGORIES, initialCategories);
    if (cat.id) {
      const idx = list.findIndex(c => c.id === cat.id);
      if (idx !== -1) {
        list[idx] = { ...list[idx], ...cat } as Category;
      }
    } else {
      const newCat: Category = {
        id: 'cat-' + Date.now(),
        name: cat.name,
        slug: cat.slug || cat.name.toLowerCase().replace(/ /g, '-'),
        image_url: cat.image_url || '',
        sort_order: Number(cat.sort_order) || 0,
        is_active: cat.is_active !== false,
        created_at: new Date().toISOString(),
      };
      list.push(newCat);
      cat.id = newCat.id;
    }
    setStorageItem(KEYS.CATEGORIES, list);
    return list.find(c => c.id === cat.id)!;
  },
  deleteCategory: async (id: string): Promise<boolean> => {
    initLocalStorageState();
    const list = getStorageItem<Category[]>(KEYS.CATEGORIES, initialCategories);
    const filtered = list.filter(c => c.id !== id);
    setStorageItem(KEYS.CATEGORIES, filtered);
    return true;
  },

  // Products
  getProducts: async (): Promise<Product[]> => {
    initLocalStorageState();
    return getStorageItem<Product[]>(KEYS.PRODUCTS, initialProducts);
  },
  saveProduct: async (prod: Partial<Product> & { name: string }): Promise<Product> => {
    initLocalStorageState();
    const list = getStorageItem<Product[]>(KEYS.PRODUCTS, initialProducts);
    if (prod.id) {
      const idx = list.findIndex(p => p.id === prod.id);
      if (idx !== -1) {
        list[idx] = { ...list[idx], ...prod } as Product;
      }
    } else {
      const newProd: Product = {
        id: 'prod-' + Date.now(),
        name: prod.name,
        slug: prod.slug || prod.name.toLowerCase().replace(/ /g, '-'),
        sku: prod.sku || 'SKU-' + Date.now(),
        category_id: prod.category_id || '',
        brand: prod.brand || '',
        price: Number(prod.price) || 0,
        sale_price: prod.sale_price ? Number(prod.sale_price) : null,
        is_in_stock: prod.is_in_stock !== false,
        material: prod.material || '',
        color: prod.color || '',
        dimensions: prod.dimensions || '',
        style: prod.style || '',
        technology: prod.technology || '',
        origin: prod.origin || '',
        warranty: prod.warranty || '',
        short_description: prod.short_description || '',
        description: prod.description || '',
        specifications: prod.specifications || {},
        seo_title: prod.seo_title || prod.name,
        seo_description: prod.seo_description || '',
        og_image: prod.og_image || '',
        is_active: prod.is_active !== false,
        is_featured: !!prod.is_featured,
        is_best_seller: !!prod.is_best_seller,
        is_promotion: !!prod.is_promotion,
        created_at: new Date().toISOString(),
        images: prod.images || [],
      };
      list.push(newProd);
      prod.id = newProd.id;
    }
    setStorageItem(KEYS.PRODUCTS, list);
    return list.find(p => p.id === prod.id)!;
  },
  deleteProduct: async (id: string): Promise<boolean> => {
    initLocalStorageState();
    const list = getStorageItem<Product[]>(KEYS.PRODUCTS, initialProducts);
    const filtered = list.filter(p => p.id !== id);
    setStorageItem(KEYS.PRODUCTS, filtered);
    return true;
  },

  // Sliders
  getSliders: async (): Promise<Slider[]> => {
    initLocalStorageState();
    return getStorageItem<Slider[]>(KEYS.SLIDERS, initialSliders);
  },
  saveSlider: async (slide: Partial<Slider>): Promise<Slider> => {
    initLocalStorageState();
    const list = getStorageItem<Slider[]>(KEYS.SLIDERS, initialSliders);
    if (slide.id) {
      const idx = list.findIndex(s => s.id === slide.id);
      if (idx !== -1) {
        list[idx] = { ...list[idx], ...slide } as Slider;
      }
    } else {
      const newSlide: Slider = {
        id: 'slide-' + Date.now(),
        title: slide.title || '',
        description: slide.description || '',
        image_desktop: slide.image_desktop || '',
        image_mobile: slide.image_mobile || '',
        cta_text: slide.cta_text || '',
        cta_link: slide.cta_link || '',
        sort_order: Number(slide.sort_order) || 0,
        is_active: slide.is_active !== false,
        created_at: new Date().toISOString(),
      };
      list.push(newSlide);
      slide.id = newSlide.id;
    }
    setStorageItem(KEYS.SLIDERS, list);
    return list.find(s => s.id === slide.id)!;
  },
  deleteSlider: async (id: string): Promise<boolean> => {
    initLocalStorageState();
    const list = getStorageItem<Slider[]>(KEYS.SLIDERS, initialSliders);
    const filtered = list.filter(s => s.id !== id);
    setStorageItem(KEYS.SLIDERS, filtered);
    return true;
  },

  // Combos
  getCombos: async (): Promise<Combo[]> => {
    initLocalStorageState();
    return getStorageItem<Combo[]>(KEYS.COMBOS, initialCombos);
  },
  saveCombo: async (combo: Partial<Combo> & { name: string }): Promise<Combo> => {
    initLocalStorageState();
    const list = getStorageItem<Combo[]>(KEYS.COMBOS, initialCombos);
    if (combo.id) {
      const idx = list.findIndex(c => c.id === combo.id);
      if (idx !== -1) {
        list[idx] = { ...list[idx], ...combo } as Combo;
      }
    } else {
      const newCombo: Combo = {
        id: 'combo-' + Date.now(),
        name: combo.name,
        slug: combo.slug || combo.name.toLowerCase().replace(/ /g, '-'),
        description: combo.description || '',
        price: Number(combo.price) || 0,
        sale_price: combo.sale_price ? Number(combo.sale_price) : null,
        image_url: combo.image_url || '',
        is_active: combo.is_active !== false,
        created_at: new Date().toISOString(),
        product_ids: combo.product_ids || [],
      };
      list.push(newCombo);
      combo.id = newCombo.id;
    }
    setStorageItem(KEYS.COMBOS, list);
    return list.find(c => c.id === combo.id)!;
  },
  deleteCombo: async (id: string): Promise<boolean> => {
    initLocalStorageState();
    const list = getStorageItem<Combo[]>(KEYS.COMBOS, initialCombos);
    const filtered = list.filter(c => c.id !== id);
    setStorageItem(KEYS.COMBOS, filtered);
    return true;
  },

  // Posts
  getPosts: async (): Promise<Post[]> => {
    initLocalStorageState();
    return getStorageItem<Post[]>(KEYS.POSTS, initialPosts);
  },
  savePost: async (post: Partial<Post> & { title: string }): Promise<Post> => {
    initLocalStorageState();
    const list = getStorageItem<Post[]>(KEYS.POSTS, initialPosts);
    if (post.id) {
      const idx = list.findIndex(p => p.id === post.id);
      if (idx !== -1) {
        list[idx] = { ...list[idx], ...post } as Post;
      }
    } else {
      const newPost: Post = {
        id: 'post-' + Date.now(),
        title: post.title,
        slug: post.slug || post.title.toLowerCase().replace(/ /g, '-'),
        summary: post.summary || '',
        content: post.content || '',
        image_url: post.image_url || '',
        seo_title: post.seo_title || post.title,
        seo_description: post.seo_description || '',
        seo_keywords: post.seo_keywords || '',
        og_image: post.og_image || '',
        is_active: post.is_active !== false,
        is_featured: !!post.is_featured,
        created_at: new Date().toISOString(),
      };
      list.push(newPost);
      post.id = newPost.id;
    }
    setStorageItem(KEYS.POSTS, list);
    return list.find(p => p.id === post.id)!;
  },
  deletePost: async (id: string): Promise<boolean> => {
    initLocalStorageState();
    const list = getStorageItem<Post[]>(KEYS.POSTS, initialPosts);
    const filtered = list.filter(p => p.id !== id);
    setStorageItem(KEYS.POSTS, filtered);
    return true;
  },

  // Settings
  getSettings: async (): Promise<typeof defaultSettings> => {
    initLocalStorageState();
    return getStorageItem<typeof defaultSettings>(KEYS.SETTINGS, defaultSettings);
  },
  saveSettings: async (settings: Partial<typeof defaultSettings>): Promise<typeof defaultSettings> => {
    initLocalStorageState();
    const current = getStorageItem<typeof defaultSettings>(KEYS.SETTINGS, defaultSettings);
    const updated = { ...current, ...settings };
    setStorageItem(KEYS.SETTINGS, updated);
    return updated;
  },

  // Pages
  getPages: async (): Promise<typeof defaultPages> => {
    initLocalStorageState();
    return getStorageItem<typeof defaultPages>(KEYS.PAGES, defaultPages);
  },
  savePage: async (pageKey: keyof typeof defaultPages, content: any): Promise<any> => {
    initLocalStorageState();
    const current = getStorageItem<typeof defaultPages>(KEYS.PAGES, defaultPages);
    current[pageKey] = { ...current[pageKey], ...content };
    setStorageItem(KEYS.PAGES, current);
    return current[pageKey];
  },

  // Inquiries
  getInquiries: async (): Promise<Inquiry[]> => {
    initLocalStorageState();
    return getStorageItem<Inquiry[]>(KEYS.INQUIRIES, initialInquiries);
  },
  saveInquiry: async (inq: Partial<Inquiry> & { name: string; phone: string }): Promise<Inquiry> => {
    initLocalStorageState();
    const list = getStorageItem<Inquiry[]>(KEYS.INQUIRIES, initialInquiries);
    if (inq.id) {
      const idx = list.findIndex(i => i.id === inq.id);
      if (idx !== -1) {
        list[idx] = { ...list[idx], ...inq } as Inquiry;
      }
    } else {
      const newInq: Inquiry = {
        id: 'inq-' + Date.now(),
        name: inq.name,
        phone: inq.phone,
        email: inq.email || '',
        message: inq.message || '',
        status: inq.status || 'pending',
        notes: inq.notes || '',
        created_at: new Date().toISOString(),
      };
      list.push(newInq);
      inq.id = newInq.id;
    }
    setStorageItem(KEYS.INQUIRIES, list);
    return list.find(i => i.id === inq.id)!;
  },
  deleteInquiry: async (id: string): Promise<boolean> => {
    initLocalStorageState();
    const list = getStorageItem<Inquiry[]>(KEYS.INQUIRIES, initialInquiries);
    const filtered = list.filter(i => i.id !== id);
    setStorageItem(KEYS.INQUIRIES, filtered);
    return true;
  },

  // Quote Requests
  getQuoteRequests: async (): Promise<QuoteRequest[]> => {
    initLocalStorageState();
    return getStorageItem<QuoteRequest[]>(KEYS.QUOTES, initialQuoteRequests);
  },
  saveQuoteRequest: async (qr: Partial<QuoteRequest> & { name: string; phone: string; target_type: 'product' | 'combo'; target_id: string }): Promise<QuoteRequest> => {
    initLocalStorageState();
    const list = getStorageItem<QuoteRequest[]>(KEYS.QUOTES, initialQuoteRequests);
    if (qr.id) {
      const idx = list.findIndex(q => q.id === qr.id);
      if (idx !== -1) {
        list[idx] = { ...list[idx], ...qr } as QuoteRequest;
      }
    } else {
      const newQr: QuoteRequest = {
        id: 'qr-' + Date.now(),
        name: qr.name,
        phone: qr.phone,
        email: qr.email || '',
        target_type: qr.target_type,
        target_id: qr.target_id,
        message: qr.message || '',
        status: qr.status || 'pending',
        notes: qr.notes || '',
        created_at: new Date().toISOString(),
      };
      list.push(newQr);
      qr.id = newQr.id;
    }
    setStorageItem(KEYS.QUOTES, list);
    return list.find(q => q.id === qr.id)!;
  },
  deleteQuoteRequest: async (id: string): Promise<boolean> => {
    initLocalStorageState();
    const list = getStorageItem<QuoteRequest[]>(KEYS.QUOTES, initialQuoteRequests);
    const filtered = list.filter(q => q.id !== id);
    setStorageItem(KEYS.QUOTES, filtered);
    return true;
  },
};
