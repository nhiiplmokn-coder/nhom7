<template>
  <div class="py-5 bg-cream">
    <div class="container-xl">
      
      <!-- News Header Title -->
      <div class="text-center max-w-xl mx-auto mb-5">
        <div class="px-3 py-1 bg-burgundy rounded-pill text-cream font-sans text-uppercase fw-bold mb-1.5 d-inline-block shadow-sm" style="font-size: 10px; letter-spacing: 0.15em;">
          ★ NHẬT KÝ MẺ NƯỚNG ★
        </div>
        <span class="font-fuggles text-gold block leading-none select-none" style="font-size: 2.8rem; margin-bottom: -5px;">
          les histoires de patisserie
        </span>
        <h1 class="font-serif text-burgundy fw-bold tracking-tight mb-2" style="font-size: 2.8rem;">
          Góc Tin Tức & Tinh Hoa Chiêu Đãi
        </h1>
        <p class="font-serif text-xs text-muted fst-italic max-w-sm mx-auto mb-0">
          Khám phá những công thức nướng di sản Pháp bí truyền, cuộc phỏng vấn cùng nghệ nhân và nguồn gốc những trái dâu organic mộc mạc thơm ngọt của chúng tôi.
        </p>
      </div>

      <!-- Main Featured Article Highlight Banner card -->
      <div class="card border-gold border-opacity-35 bg-white p-2.5 rounded-4 shadow-sm mb-5 overflow-hidden transition hover-shadow cursor-pointer" @click="readArticle(featuredArticle)">
        <div class="row g-0 align-items-center">
          <div class="col-12 col-md-6">
            <div class="ratio ratio-16x9 aspect-video rounded-3 overflow-hidden bg-cream-deep">
              <img 
                :src="featuredArticle.image" 
                :alt="featuredArticle.title" 
                class="w-100 h-100 object-fit-cover hover-scale transition-transform dur-1000"
              />
            </div>
          </div>
          <div class="col-12 col-md-6">
            <div class="card-body p-4 p-md-5 d-flex flex-column gap-3.5">
              <div class="d-flex align-items-center gap-2">
                <span class="badge bg-burgundy text-cream text-[9px] font-sans uppercase">TIN TIÊU BIỂU</span>
                <span class="text-muted font-mono" style="font-size: 10px;">{{ featuredArticle.date }} • {{ featuredArticle.readTime }} đọc</span>
              </div>
              <h2 class="font-serif text-burgundy fw-bold mb-0 text-wrap-pretty" style="font-size: 1.8rem;">
                {{ featuredArticle.title }}
              </h2>
              <p class="font-serif text-xs text-muted leading-relaxed mb-0">
                {{ featuredArticle.excerpt }}
              </p>
              <div class="d-flex align-items-center justify-content-between mt-2 border-top border-gold border-opacity-20 pt-3">
                <span class="text-gold-dark font-sans fw-bold text-xs uppercase tracking-widest d-flex align-items-center gap-1.5">
                  ĐỌC BÀI CHI TIẾT <ArrowRight class="w-3.5 h-3.5" />
                </span>
                <span class="text-[10px] text-muted font-serif fst-italic">Bởi Sài Gòn Gió Me Rào</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- News Articles list Grid -->
      <div class="row g-4">
        <div 
          v-for="article in standardArticles" 
          :key="article.id"
          class="col-12 col-md-6 col-lg-4"
        >
          <div 
            @click="readArticle(article)"
            class="card bg-white rounded-3 border-gold-light h-100 d-flex flex-column overflow-hidden shadow-xs cursor-pointer transition-transform-hover"
          >
            <div class="ratio ratio-4x3 aspect-4x3 bg-cream-deep overflow-hidden position-relative">
              <img 
                :src="article.image" 
                :alt="article.title" 
                class="w-100 h-100 object-fit-cover"
              />
              <span class="position-absolute bottom-3 start-3 badge bg-burgundy border border-gold-light text-cream text-[8px] font-sans uppercase tracking-widest">
                {{ article.category }}
              </span>
            </div>
            
            <div class="card-body p-4 d-flex flex-column gap-3">
              <span class="text-muted font-mono" style="font-size: 9px;">{{ article.date }} • {{ article.readTime }} đọc</span>
              <h3 class="font-serif text-burgundy fw-bold h5 mb-0 leading-snug line-clamp-2">
                {{ article.title }}
              </h3>
              <p class="font-serif text-xs text-muted leading-relaxed mb-0 line-clamp-3">
                {{ article.excerpt }}
              </p>
              
              <div class="border-top border-gold-light pt-3 d-flex align-items-center justify-content-between mt-auto">
                <span class="text-gold-dark font-sans fw-extrabold text-[10px] uppercase tracking-wider">
                  Khám phá sâu hơn →
                </span>
                <span class="text-[9px] text-muted font-sans uppercase">Tin Lò Nướng</span>
              </div>
            </div>
          </div>
        </div>
      </div>

    </div>

    <!-- Interactive Reading Modal Pop-up -->
    <div 
      v-if="readingArticle"
      class="modal show d-block position-fixed w-100 h-100 bg-black bg-opacity-75 d-flex align-items-center justify-content-center p-3"
      style="z-index: 1200; top: 0; left: 0;"
    >
      <div class="modal-dialog modal-dialog-centered w-100" style="max-width: 680px;">
        <div class="modal-content bg-cream border border-gold p-4 position-relative shadow-2xl rounded-4 overflow-auto max-h-90">
          <button
            @click="readingArticle = null"
            class="position-absolute btn-close end-0 top-0 mt-3.5 me-3.5 bg-transparent border-0 text-muted hover-burgundy cursor-pointer"
          >
            ✕
          </button>

          <!-- Rich Text Article Content -->
          <div class="d-flex flex-column gap-4 mt-2">
            
            <div class="d-flex align-items-center gap-2">
              <span class="badge bg-burgundy text-cream text-[9px] font-sans uppercase">{{ readingArticle.category }}</span>
              <span class="text-muted font-mono text-[10px]">{{ readingArticle.date }}</span>
            </div>

            <div class="lh-sm">
              <h1 class="font-serif text-burgundy fw-bold tracking-tight mb-2" style="font-size: 2.2rem;">
                {{ readingArticle.title }}
              </h1>
              <p class="font-serif text-xs text-muted fst-italic">Bởi: Ban Biên Tập Di Sản Givral Since 1950</p>
            </div>

            <div class="ratio ratio-16x9 aspect-video rounded-3 overflow-hidden bg-cream-deep">
              <img :src="readingArticle.image" alt="Article Media" class="w-100 h-100 object-fit-cover" />
            </div>

            <!-- News Rich Content Paragraphs -->
            <div class="font-serif text-sm text-dark-light leading-relaxed d-flex flex-column gap-3 bg-white p-4 rounded border border-gold-light">
              <p v-for="(param, idx) in readingArticle.content" :key="idx" class="mb-0 text-wrap-pretty">
                {{ param }}
              </p>
            </div>

            <!-- Close & Share Button -->
            <div class="d-flex gap-2 justify-content-end border-top border-gold border-opacity-20 pt-4">
              <button 
                @click="copyArticleLink"
                class="btn btn-outline border-gold text-gold-dark text-xs font-sans fw-bold rounded-pill px-4 py-2 cursor-pointer"
              >
                Chia sẻ bài viết
              </button>
              <button 
                @click="readingArticle = null"
                class="btn btn-luxury text-xs px-4 py-2 rounded-pill font-sans fw-bold text-uppercase cursor-pointer"
              >
                KHÉP LẠI
              </button>
            </div>

          </div>
        </div>
      </div>
    </div>

  </div>
</template>

<script setup>
import { ref } from "vue";
import { ArrowRight } from "lucide-vue-next";

const readingArticle = ref(null);

const featuredArticle = {
  id: "art-1",
  title: "Bơ Nhạt AOP Pays d’Isigny: Bí Mật Tạo Nên Sự Đắt Giá Cho Từng Thớ Bánh Sừng Bò",
  excerpt: "Lý giải vì sao Givral Since 1950 từ chối lựa chọn bơ thực vật thay thế rẻ tiền, dứt khoát trung thành nhập bơ đạt chuẩn nguồn gốc châu Âu Isigny từ miền cỏ sương mờ nước Pháp để duy trì hương vị quý tộc dạt dào béo ngậy.",
  date: "2026-05-22",
  readTime: "6 phút",
  image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=800&auto=format&fit=crop&q=80",
  category: "BÍ QUYẾT LÒ NƯỚNG",
  content: [
    "Tại xưởng bánh của Givral, tiếng đồng hồ tích tắc ban mai hòa cùng hơi ấm gia nhiệt nung lò. Một trong những linh hồn cấu tạo nên danh tiếng vẹn toàn qua lớp bánh nướng ngàn lớp thơm giòn rụm của chúng tôi chính là Bơ Nhạt AOP Thượng hạng từ Pays d'Isigny Pháp.",
    "Pays d'Isigny là dải đất phù sa phì nhiêu nằm xen giữa eo biển Manche của vùng Normandie, nơi có không khí mát mẻ chan hòa sương mù tạo mầm có trù phú dồi dào canxi. Bột bò sữa ăn cỏ nơi đây chắt lọc ra dòng mỡ màng, sánh mịn sữa ngậy óng ả.",
    "Bơ của chúng tôi không có muối tạp chất bảo quản hôi gỗ, mà chỉ vương vấn mùi vị hạnh nhân chín bùi bùi, thơm thảo mộc đằm thắm. Tỷ lệ mỡ đặc thù trong bơ Isigny giữ cho các cấu trúc rải thớ bột bánh sừng bò dẻo dai tuyệt vời dưới lực cán mỏng mọc mạc, nở thành kết cấu dăm tổ ong chuẩn 81 lớp mỏng tang kiêu hãnh.",
    "Ăn một chiếc bánh Croissant bơ xịn, quý khách sẽ cảm nhận ngay lớp vỏ ngoài rộp vỡ âm vang giòn tan của bơ xém vàng óng, nhưng lòng ruột bánh vẫn ẩm mịn dẻo, tan chảy êm dịu trong khoang họng như tuyết mềm ngọt dịu - một mỹ vị Pháp mộc mạc lưu luyến khôn nguôi."
  ]
};

const standardArticles = [
  {
    id: "art-2",
    title: "Mỹ Vị Dâu Tây Đà Lạt: Từ Nông Trại Chuẩn VietGAP Đến Lớp Kem Hồng Kiêu Kỳ",
    excerpt: "Ghé thăm trang trại dâu hữu cơ mộc mạc nơi thu hoạch những trái dâu chín sương rực rỡ lúc 5 giờ sáng, bảo quản lạnh hỏa tốc đưa về lò nướng thêu dệt nên bánh kem Strawberry Rose dâng hiến khách quý.",
    date: "2026-05-18",
    readTime: "4 phút",
    image: "/src/assets/images/cake_strawberry_rose_1779600774597.png",
    category: "NGUYÊN LIỆU PHONG VỊ",
    content: [
      "Những quả dâu tây giống Nhật Bản thơm nức chín đỏ mịn màng được thu hoạch thủ công vào sáng sớm mờ sương tại sườn đồi Đà Lạt mộc mạc. Givral chọn lọc kỹ càng, giữ lạnh hỏa tốc trên xe chuyên chở trong vòng 8 tiếng về Sài Gòn.",
      "Cốt bánh dâu tây của Givral luôn mọng dính thớ mứt phúc bồn tử chín nấu tay, hòa quyện với những lát dâu giòn sần sật mọc rải rác đầm ấm bên dưới lớp kem tơi Isigny ngọt nhẹ. Mỗi thớ bánh mộc mạc dường như chở che sự vất vả, chu đáo vun trồng của bà con nông dân, đem mỹ vị tinh tế nhất bày biện trên nệm bánh kem hoàng gia."
    ]
  },
  {
    id: "art-3",
    title: "Nghệ Thuật Trà Chiều Givral: Khoảnh Khắc Lãng Mạn Sum Họp Gia Đình",
    excerpt: "Làm thế nào để phối hợp mâm trà hoa cúc hoàng gia ủ ấm cùng lát bánh Opera Kyoto Matcha thanh lịch chuẩn chỉnh để đem lại năng lượng thư giãn sâu sủi bỏ lo toan.",
    date: "2026-05-15",
    readTime: "5 phút",
    image: "/src/assets/images/hero_tea_pastries_1779600753841.png",
    category: "GIA VỊ CUỘC SỐNG",
    content: [
      "Văn hóa trà chiều không chỉ giới hạn trong cung đình Anh. Tại Sài Thành sầm uất, các gia đình sành điệu thường chọn kết hợp trà hoa cúc nhụy vàng thảo mộc sấy lạnh óng ả nhà Givral cùng những đĩa macarons di sản ngũ vị rực rỡ.",
      "Vị trà hoa cúc nóng ấm nồng nàn thanh quản tước đi vị ngọt đậm dư thừa từ đường mía tẩm sương của macarons, kích hoạt bừng sáng vị chua ngọt dâu tây mọng hay đắng dịu sô-cô-la ganache đen. Đó chính là khoảnh khắc vàng ngọc nối liền các thế hệ gia đình dưới hơi thở dịu mát của mẻ bánh lành mạnh."
    ]
  },
  {
    id: "art-4",
    title: "Givral Ra Mắt Bộ Sưu Tập Bánh Kem Chay Thượng Hạng Không Trứng Sữa",
    excerpt: "Xu hướng thuần chay dinh dưỡng 2026 mở màn với dòng kem đậu nành organic nhập khẩu Canada cùng cốt vani hạnh nhân mộc mạc lành mịn tuyệt hảo.",
    date: "2026-05-10",
    readTime: "5 phút",
    image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=600&auto=format&fit=crop&q=80",
    category: "XU HƯỚNG DINH DƯỠNG",
    content: [
      "Không chỉ phục vụ vị giác kiêu kỳ sành ăn, Givral Since 1950 luôn đón đầu tri kỷ sức khỏe xanh lành mạnh của giới trẻ. Dòng bánh kem thuần chay sử dụng kem sữa thực vật Whipping lành tính, không cholesterol béo xấu, nén bồng bềnh dồi dào hạnh nhân dinh dưỡng.",
      "Với công thức hạn chế calorie béo phì, bánh kem chay mang nét vị mịn nhẹ sương sa tan mịn màng như đậu hũ non rưới sữa dừa mát. Hãy ghé thăm các boutique gần nhất của chúng tôi để nếm thử mẻ bánh kem độc bản sành điệu này nhé!"
    ]
  }
];

const readArticle = (article) => {
  readingArticle.value = article;
};

const copyArticleLink = () => {
  alert("Cảm ơn Quý Khách! Đường liên kết của bài viết đã được sao chép vào bộ nhớ đệm để sẻ chia cùng người thân thương.");
};
</script>

<style scoped>
.hover-shadow:hover {
  box-shadow: 0 12px 35px rgba(112, 27, 44, 0.08) !important;
}
.transition-transform-hover:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 25px rgba(0,0,0,0.05) !important;
}
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.line-clamp-3 {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.text-[9px] {
  font-size: 9px;
}
.text-[8px] {
  font-size: 8px;
}
.max-h-90 {
  max-height: 90vh;
}
</style>
