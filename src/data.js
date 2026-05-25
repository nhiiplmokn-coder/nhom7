/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

// Dynamic paths using the generated luxury image assets
export const HERO_TEA_PASTRIES_IMAGE = "/src/assets/images/hero_tea_pastries_1779600753841.png";
export const CAKE_STRAWBERRY_ROSE_IMAGE = "/src/assets/images/cake_strawberry_rose_1779600774597.png";
export const BAKERY_BOUTIQUE_IMAGE = "/src/assets/images/bakery_boutique_1779600796274.png";

export const CAROUSEL_SLIDES = [
  {
    id: "slide-1",
    image: HERO_TEA_PASTRIES_IMAGE,
    badge: "Xu Hướng Tinh Hoa 2026",
    title: "Sự Hài Hòa Của Trà Vy & Bánh Pháp",
    subtitle: "Nghệ Thuật Trà Chiều Givral",
    description: "Bộ sưu tập bánh mộc mạc đặt trong giỏ mây tre Việt truyền thống, cộng hưởng với ấm trà sứ Châu Âu hoàng gia và những chiếc bánh ngàn lớp giòn rụm từ bơ Isigny Pháp trứ danh.",
    actionText: "Khám Phá Menu Trà Chiều"
  },
  {
    id: "slide-2",
    image: CAKE_STRAWBERRY_ROSE_IMAGE,
    badge: "Bộ Sưu Tập Giới Hạn",
    title: "Mỹ Vị Tình Yêu Thượng Hạng",
    subtitle: "Tuyệt Tác Bánh Kem Trái Tim",
    description: "Sự kết hợp ngọt ngào giữa cốt bánh chiffon dâu tây, lớp kem tươi cao cấp béo mịn cùng những đóa hoa hồng kem bơ thủ công và dâu tây chín mọng rực rỡ, ôm trọn trong hộp quà sang trọng.",
    actionText: "Đặt Bản Giới Hạn Ngay"
  },
  {
    id: "slide-3",
    image: BAKERY_BOUTIQUE_IMAGE,
    badge: "Di Sản Givral Từ 1950",
    title: "Không Gian Patisserie Cổ Điển",
    subtitle: "Hương Vị Pháp Giữa Lòng Sài Gòn",
    description: "Trải nghiệm hương vị tinh tế được lưu giữ trọn vẹn hơn 7 thập kỷ qua bàn tay tài hoa của các nghệ nhân Givral, nơi thăng hoa của nguyên liệu thiên nhiên thượng hạng nhất.",
    actionText: "Ghé Thăm Cửa Hàng"
  }
];

export const FEATURE_ITEMS = [
  {
    id: "feat-1",
    title: "Nguyên Liệu Thượng Hạng",
    description: "Bơ nhập khẩu từ Pháp, chocolate Bỉ nguyên chất và hoa quả organic chuẩn nông trại.",
    iconName: "Sparkles"
  },
  {
    id: "feat-2",
    title: "Nghệ Thuật Thủ Công",
    description: "Từng đường nét trang trí bánh kem được vuốt tay tỉ mỉ bởi các nghệ nhân đỉnh cao.",
    iconName: "ChefHat"
  },
  {
    id: "feat-3",
    title: "Hương Vị Vượt Thời Gian",
    description: "Giữ trọn công thức vương giả Pháp từ năm 1950, thơm ngon dịu nhẹ, ngọt thanh lành mạnh.",
    iconName: "Heart"
  },
  {
    id: "feat-4",
    title: "Tuyệt Tác Di Sản",
    description: "Hơn cả một chiếc bánh ngon - đó là quà tặng sang trọng nâng tầm mọi khoảnh khắc sum vầy.",
    iconName: "Award"
  }
];

export const PRODUCTS = [
  {
    id: "p-1",
    name: "Strawberry Rose Valentine Box",
    vietnameseName: "Hộp Quà Bánh Kem Hoa Hồng & Dâu Tây",
    description: "Tuyệt tác ổ bánh kem trái tim dâu tây thượng hạng nằm gói trọn trong hộp quà sang trọng với tông đỏ burgundy chủ đạo, trang trí hoa hồng kem bơ Pháp ngọt ngào và dâu tây chín mọng rực rỡ thu hái trong ngày.",
    price: 680000,
    image: CAKE_STRAWBERRY_ROSE_IMAGE,
    category: "banh-kem",
    rating: 5,
    reviewsCount: 124,
    tags: ["Bestseller", "Thiết Kế Độc Quyền", "Lễ Tình Nhân"],
    isFeatured: true,
    isNew: true,
    calories: "450 kcal / phần",
    ingredients: ["Kem tươi bơ Pháp", "Cốt Chiffon Dâu Tây Nhật", "Dâu tây Đà Lạt chuẩn VietGAP", "Sốt phúc bồn tử chín"]
  },
  {
    id: "p-2",
    name: "Parisian Chocolate Royal Gateau",
    vietnameseName: "Bánh Kem Chocolate Hoàng Gia Pháp",
    description: "Sự kết hợp kiêu kỳ của sương sa ganache chocolate đen Bỉ 70%, mousse hạt dẻ hạt dẻ cười béo thơm, xốp mềm quyện cùng đế bánh vụn bánh hạt dẻ giòn giã.",
    price: 520000,
    image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=600&auto=format&fit=crop&q=80",
    category: "banh-kem",
    rating: 4.9,
    reviewsCount: 98,
    tags: ["Chocolate Bỉ", "Signature"],
    isFeatured: true,
    calories: "510 kcal / phần",
    ingredients: ["Sô-cô-la đen nguyên chất 70%", "Hazelnut Praline", "Kem tươi Isigny Pays", "Cốt vani Bourbon"]
  },
  {
    id: "p-3",
    name: "Classic Chateau Red Velvet",
    vietnameseName: "Bánh Kem Nhung Đỏ Cổ Điển",
    description: "Nhẹ nhàng quyến rũ với sắc đỏ nhung quý phái, đan xen cùng các lớp kem phô mai tươi béo nhẹ bồng bềnh và mứt dâu rừng thanh mát.",
    price: 490000,
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&auto=format&fit=crop&q=80",
    category: "banh-kem",
    rating: 4.8,
    reviewsCount: 86,
    tags: ["Best Seller"],
    calories: "480 kcal / phần",
    ingredients: ["Cream cheese nhập khẩu Úc", "Mứt dâu rừng hữu cơ", "Cốt bánh nhung đỏ ẩm mịn"]
  },
  {
    id: "p-4",
    name: "Fresh Blueberry Crown Tart",
    vietnameseName: "Bánh Tart Vương Miện Việt Quất",
    description: "Đế tart nướng giòn tan ngập bơ thơm lừng, phủ lớp custard phong cách Pháp mịn màng, phủ kín việt quất tươi mọng và tẩm ướp thạch vàng kim óng ả.",
    price: 380000,
    image: "https://images.unsplash.com/photo-1519869325930-281384150729?w=600&auto=format&fit=crop&q=80",
    category: "banh-ngot",
    rating: 4.9,
    reviewsCount: 64,
    tags: ["Trái Cây Tươi", "Thanh Ngọt"],
    calories: "320 kcal / ổ bánh",
    ingredients: ["Việt quất Mỹ tươi đại đóa", "Bột hạnh nhân cao cấp", "Custard vani Pháp hạt nguyên bản"]
  },
  {
    id: "p-5",
    name: "Golden Croissant d'Isigny",
    vietnameseName: "Bánh Sừng Bò Ngàn Lớp Ép Bơ Isigny",
    description: "Bánh sừng bò truyền thống chuẩn vị Paris được làm từ 100% bơ nhạt thượng hạng Pays d'Isigny, nướng giòn rụm với cấu trúc tổ ong cực chuẩn.",
    price: 45000,
    image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=600&auto=format&fit=crop&q=80",
    category: "banh-ngot",
    rating: 5,
    reviewsCount: 220,
    tags: ["Thủ Công Nhật", "Mỗi Ngày"],
    isNew: true,
    calories: "280 kcal / cái",
    ingredients: ["Bột mì cao cấp Pháp", "Bơ Isigny chuẩn AOP", "Men tự nhiên 24h"]
  },
  {
    id: "p-6",
    name: "Kyoto Uji Matcha Opera",
    vietnameseName: "Bánh Cắt Lớp Uji Matcha Quý Tộc",
    description: "Từng lát bánh Opera xếp chồng chuẩn mực đan xen tinh dầu mạt trà Uji Kyoto hảo hạng và lớp ganache sô-cô-la trắng Thụy Sĩ.",
    price: 75000,
    image: "https://images.unsplash.com/photo-1534432182912-63863115e106?w=600&auto=format&fit=crop&q=80",
    category: "banh-ngot",
    rating: 4.7,
    reviewsCount: 52,
    tags: ["Matcha Nhật", "Delicate"],
    calories: "290 kcal / phần",
    ingredients: ["Bột trà xanh Uji cao cấp", "Chocolate trắng Lindt", "Kem bơ Thụy Sĩ"]
  },
  {
    id: "p-7",
    name: "Imperial Chamomile Loose Blossom",
    vietnameseName: "Trà Hoa Cúc Hoàng Gia Ủ Ấm",
    description: "Trà thảo mộc hoa cúc nhụy vàng sấy lạnh nguyên bông, mang nốt hương dịu nhẹ thư thái lòng người, ăn cùng bánh ngọt Givral vô cùng thăng hoa phẩm vị.",
    price: 65000,
    image: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=600&auto=format&fit=crop&q=80",
    category: "tra-cafe",
    rating: 4.9,
    reviewsCount: 77,
    tags: ["Thảo Mộc Thư Giãn"],
    calories: "5 kcal / ấm",
    ingredients: ["Hoa cúc chi sấy lạnh", "Mật ong bạc hà hữu cơ", "Táo đỏ và kỷ tử"]
  },
  {
    id: "p-8",
    name: "Viennese Velvet Choco-Espresso",
    vietnameseName: "Cà Phê Velvet Choco-Espresso",
    description: "Nền espresso nguyên chất từ hạt arabica Cầu Đất kết hợp với sốt chocolate mượt mà, bên trên phủ một lớp kem béo mặn độc quyền của Givral.",
    price: 60000,
    image: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=600&auto=format&fit=crop&q=80",
    category: "tra-cafe",
    rating: 4.8,
    reviewsCount: 89,
    tags: ["Đậm Đà", "Béo Ngậy"],
    calories: "180 kcal / ly"
  },
  {
    id: "p-9",
    name: "Givral Heritage Macaron Gift Box",
    vietnameseName: "Hộp Quà Macaron Di Sản Givral",
    description: "Hộp quà mạ nhũ vàng kim rực rỡ với 12 chiếc macarons Pháp nhiều hương vị tự nhiên (Vanila, Chocolate, Matcha, Phúc bồn tử, Chanh dây, Việt quất). Món quà gửi gắm sự thanh lịch quý phái đỉnh cao.",
    price: 360000,
    image: "https://images.unsplash.com/photo-1569864358642-9d1684040f43?w=600&auto=format&fit=crop&q=80",
    category: "combo-quatang",
    rating: 5,
    reviewsCount: 145,
    tags: ["Luxury Gift", "Bestseller"],
    isFeatured: true,
    calories: "120 kcal / viên"
  }
];

export const REVIEWS = [
  {
    id: "rev-1",
    author: "Nguyễn Khánh Linh",
    rating: 5,
    text: "Hương vị bánh của Givral bao năm nay vẫn không đổi, lúc nào cũng thơm lừng vị bơ Pháp chân chính mà không quá ngọt. Chiếc bánh kem hộp quà dâu tây hồng thực sự quá lộng lẫy, hoàn toàn làm rực sáng ngày kỷ niệm của gia đình mình!",
    date: "2026-05-20",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80"
  },
  {
    id: "rev-2",
    author: "Phạm Minh Hoàng",
    rating: 5,
    text: "Bánh sừng bò nướng siêu chuẩn Pháp, cắn vào ngàn lớp vỡ ra béo ngậy mùi bơ thượng đẳng nhưng bên trong vẫn giữ được độ xốp ẩm tinh tế. Nhâm nhi cùng một tách trà hoa cúc của quán trong không gian cổ điển thì không còn gì bằng.",
    date: "2026-05-18",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&auto=format&fit=crop&q=80"
  },
  {
    id: "rev-3",
    author: "Catherine Dupond",
    rating: 5,
    text: "As an expat from Paris, I was surprised to find such authentic French baking expertise in Saigon. Givral Since 1950 is an absolute treasure. Their Mille-feuille and custom strawberry tart are pure art. Highly recommended!",
    date: "2026-05-12",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=120&auto=format&fit=crop&q=80"
  }
];
