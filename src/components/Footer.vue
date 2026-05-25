<template>
  <footer class="bg-burgundy text-cream position-relative border-top-2 border-gold select-none font-sans" style="border-width: 2px !important;">
    <!-- Decorative gold background mesh overlay -->
    <div class="position-absolute inset-0 bg-mesh pointer-events-none" style="background-image: radial-gradient(rgba(207, 164, 93, 0.04) 1px, transparent 1px); background-size: 24px 24px;"></div>

    <!-- A. Premium Top Banner with Email Sign up -->
    <div class="border-bottom border-gold border-opacity-25 py-4 px-3 px-md-5 position-relative z-1 bg-burgundy-dark bg-opacity-30">
      <div class="container-xl">
        <div class="row align-items-center g-4 justify-content-between">
          <div class="col-12 col-lg-7 text-center text-lg-start">
            <h4 class="font-serif fw-bold text-gold h5 mb-1" style="letter-spacing: 0.05em;">
              ĐĂNG KÝ NHẬN ƯU ĐÃI ĐỘC QUYỀN GIVRAL
            </h4>
            <p class="font-sans text-xs text-cream-deep max-w-lg mb-0" style="opacity: 0.8;">
              Tham gia câu lạc bộ thượng khách để nhận lời mời trải nghiệm các mẻ bánh kem dâu tây mọng nước giới hạn, công thức nướng Pháp cổ và mã voucher giảm giá hàng tuần.
            </p>
          </div>

          <div class="col-12 col-lg-5">
            <form v-if="successSubscribe" class="w-100">
              <div class="bg-gold bg-opacity-15 border border-gold p-2.5 rounded-pill text-center text-gold text-xs fw-semibold animate-pulse">
                ✦ Hoan nghênh thượng khách! Chúng tôi đã gửi email tự động đầu tiên tới bạn.
              </div>
            </form>
            <form v-else @submit.prevent="handleSubscribe" class="w-100">
              <div class="d-flex bg-burgundy border border-gold-light border-opacity-30 rounded-pill p-1 overflow-hidden transition-focus">
                <input
                  type="email"
                  required
                  placeholder="Nhập địa chỉ email di sản của bạn..."
                  v-model="newsLetterEmail"
                  class="form-control hover-bg-transparent border-0 bg-transparent text-cream placeholder-cream-deep text-xs px-3 focus-shadow-none shadow-none"
                  style="box-shadow: none !important;"
                />
                <button
                  type="submit"
                  class="btn btn-luxury-gold text-xs font-sans fw-bold px-4 py-2 rounded-pill d-flex align-items-center gap-1.5 cursor-pointer"
                >
                  <span>GỬI THƯ</span>
                  <Send class="w-3 h-3" />
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>

    <!-- B. Core 5-Column Content Layout -->
    <div class="container-xl py-5 px-3 px-md-5 position-relative z-1">
      <div class="row g-4">
        
        <!-- Col 1: Brand Introduction -->
        <div class="col-12 col-md-6 col-lg-4 d-flex flex-column gap-3 text-center text-md-start">
          <div class="d-flex flex-column align-items-center align-items-md-start">
            <span class="font-fuggles text-gold display-5 mb-0" style="line-height: 1;">
              Givral Since 1950
            </span>
            <span class="text-[9px] font-sans fw-bold text-cream-deep text-uppercase tracking-widest block" style="font-size: 9px; letter-spacing: 0.25em;">
              Patisserie Française Exquise
            </span>
          </div>

          <p class="font-serif text-xs text-cream-deep leading-relaxed fw-light mb-0" style="opacity: 0.85; font-size: 11px;">
            Thành lập vào cuối thập niên 1950 bởi một nhà làm bánh người Pháp danh tiếng tên là Karl Guilland, Givral mang trong mình tâm hồn của nghệ thuật patisserie Paris lãng mạn hòa quyện tuyệt vời cùng dải đất hình chữ S dạt dào tình quê. Hơn 70 năm qua, chúng tôi tự hào nướng trọn vẹn yêu thương cho hàng triệu tổ ấm.
          </p>

          <div class="d-flex items-center gap-3 justify-content-center justify-content-md-start flex-wrap">
            <div class="badge bg-burgundy-dark border border-gold border-opacity-25 px-2.5 py-1.5 text-gold d-inline-flex align-items-center gap-1.5" style="border: 1px solid rgba(207,164,93,0.2) !important;">
              <Award class="w-3.5 h-3.5" />
              <span class="font-sans text-[10px] fw-bold">Chất Lượng Vàng Di Sản</span>
            </div>
            <span class="text-cream-deep font-sans" style="font-size: 10px; opacity: 0.6;">
              ISO 22000 • HACCP Standard
            </span>
          </div>
        </div>

        <!-- Col 2: Products -->
        <div class="col-6 col-md-3 col-lg-2 d-flex flex-column gap-2 text-center text-md-start">
          <h5 class="font-serif text-sm fw-bold text-gold text-uppercase border-bottom border-gold border-opacity-15 pb-1">
            Dòng Sản Phẩm
          </h5>
          <ul class="list-unstyled text-xs text-cream-deep d-flex flex-column gap-2 font-serif fw-light mb-0">
            <li><a href="#catalog-section" class="text-cream-deep text-decoration-none hover-gold">Bánh Kem Sinh Nhật</a></li>
            <li><a href="#catalog-section" class="text-cream-deep text-decoration-none hover-gold">Bánh Kem Valentine</a></li>
            <li><a href="#catalog-section" class="text-cream-deep text-decoration-none hover-gold">Croissant & Danish</a></li>
            <li><a href="#catalog-section" class="text-cream-deep text-decoration-none hover-gold">Macaron Di Sản</a></li>
            <li><a href="#catalog-section" class="text-cream-deep text-decoration-none hover-gold">Trà Thảo Mộc Chiều</a></li>
            <li><a href="#catalog-section" class="text-cream-deep text-decoration-none hover-gold">Hộp Quà Mooncake</a></li>
          </ul>
        </div>

        <!-- Col 3: News & Blogs -->
        <div class="col-6 col-md-3 col-lg-2 d-flex flex-column gap-2 text-center text-md-start">
          <h5 class="font-serif text-sm fw-bold text-gold text-uppercase border-bottom border-gold border-opacity-15 pb-1">
            Ưu Đãi & Tin Tức
          </h5>
          <ul class="list-unstyled text-xs text-cream-deep d-flex flex-column gap-2 font-serif fw-light mb-0">
            <li><a href="#" @click.prevent class="text-cream-deep text-decoration-none hover-gold">Bí quyết bơ Pays d'Isigny</a></li>
            <li><a href="#" @click.prevent class="text-cream-deep text-decoration-none hover-gold">Dâu tây organic Đà Lạt</a></li>
            <li><a href="#" @click.prevent class="text-cream-deep text-decoration-none hover-gold">Chiến dịch Trung Thu</a></li>
            <li><a href="#" @click.prevent class="text-cream-deep text-decoration-none hover-gold">Đặt mẫu cưới hoàng gia</a></li>
          </ul>
        </div>

        <!-- Col 4: Store Systems -->
        <div class="col-12 col-md-6 col-lg-2 d-flex flex-column gap-2 text-center text-md-start">
          <h5 class="font-serif text-sm fw-bold text-gold text-uppercase border-bottom border-gold border-opacity-15 pb-1">
            Hệ Thống Cửa Hàng
          </h5>
          <ul class="list-unstyled text-xs text-cream-deep d-flex flex-column gap-2 font-sans mb-0">
            <li class="d-flex align-items-center gap-1.5 justify-content-center justify-content-md-start">
              <MapPin class="w-3.5 h-3.5 text-gold flex-shrink-0" />
              <span class="text-truncate">Chi nhánh Nguyễn Huệ, Q.1</span>
            </li>
            <li class="d-flex align-items-center gap-1.5 justify-content-center justify-content-md-start">
              <MapPin class="w-3.5 h-3.5 text-gold flex-shrink-0" />
              <span class="text-truncate">Cửa hàng Cách Mạng T8, Q.3</span>
            </li>
            <li class="d-flex align-items-center gap-1.5 justify-content-center justify-content-md-start">
              <MapPin class="w-3.5 h-3.5 text-gold flex-shrink-0" />
              <span class="text-truncate">Cơ sở Trần Hưng Đạo, Q.5</span>
            </li>
            <li class="d-flex align-items-center gap-1.5 justify-content-center justify-content-md-start">
              <MapPin class="w-3.5 h-3.5 text-gold flex-shrink-0" />
              <span class="text-truncate">Kiot Phan Đình Phùng, PN</span>
            </li>
          </ul>
        </div>

        <!-- Col 5: Contact details -->
        <div class="col-12 col-md-6 col-lg-2 d-flex flex-column gap-2 text-center text-md-start">
          <h5 class="font-serif text-sm fw-bold text-gold text-uppercase border-bottom border-gold border-opacity-15 pb-1">
            Liên Hệ 24/7
          </h5>
          <ul class="list-unstyled text-xs text-cream-deep d-flex flex-column gap-2 font-sans mb-0">
            <li class="d-flex align-items-center gap-1.5 justify-content-center justify-content-md-start">
              <Phone class="w-3.5 h-3.5 text-success" />
              <span>(028) 38 291 520</span>
            </li>
            <li class="d-flex align-items-center gap-1.5 justify-content-center justify-content-md-start">
              <Mail class="w-3.5 h-3.5 text-gold flex-shrink-0" />
              <span class="text-lowercase text-truncate">info@givralbakery.vn</span>
            </li>
            <li class="text-[10px] text-cream-deep mt-1 leading-relaxed" style="font-size: 10px; opacity: 0.6;">
              Trụ sở chính: Lầu 5, 233 Đồng Khởi, Bến Nghé, Quận 1, TPHCM
            </li>
          </ul>
        </div>

      </div>
    </div>

    <!-- C. Bottom Meta Pane with Social Coordinates & Back to top button -->
    <div class="border-top border-gold border-opacity-15 py-4 px-3 px-md-5 position-relative z-1 bg-burgundy-dark bg-opacity-45 font-sans">
      <div class="container-xl">
        <div class="row align-items-center g-4 justify-content-between">
          
          <div class="col-12 col-md-7 text-center text-md-start">
            <p class="text-xs text-cream-deep font-serif mb-1" style="opacity: 0.65;">
              © 2026 Givral Bakery d'Indochine. Đã đăng ký bảo hộ quyền tác giả di sản thương hiệu.
            </p>
            <p class="mb-0 text-gold-light" style="font-size: 10px; opacity: 0.6;">
              Công ty Cổ phần Thực phẩm Givral • Thiết kế bởi Antigravity Studio hoàng gia
            </p>
          </div>

          <div class="col-12 col-md-5 d-flex align-items-center justify-content-center justify-content-md-end gap-3">
            <span class="text-uppercase fw-bold text-cream-deep" style="font-size: 9px; letter-spacing: 0.1em; opacity: 0.85;">
              Cộng đồng:
            </span>
            <div class="d-flex gap-2">
              <a
                v-for="soc in socialLinks"
                :key="soc.label"
                :href="soc.href"
                target="_blank"
                rel="noopener noreferrer"
                class="rounded-circle border border-gold border-opacity-25 d-flex align-items-center justify-content-center text-cream hover-gold transition-bg duration-300 shadow"
                style="width: 32px; height: 32px;"
                :aria-label="soc.label"
              >
                <component :is="soc.icon" class="w-4 h-4" />
              </a>
            </div>

            <!-- Back to top button -->
            <button
              @click="scrollToTop"
              class="btn btn-outline border-gold p-2 rounded-circle hover-gold bg-transparent text-gold cursor-pointer"
              title="Cuộn vút lên trên"
              id="footer-scroll-top"
              style="width: 32px; height: 32px;"
            >
              <ArrowUp class="w-4 h-4" />
            </button>
          </div>

        </div>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { ref } from "vue";
import { Facebook, Instagram, Youtube, Globe, MapPin, Phone, Mail, Award, ArrowUp, Send } from "lucide-vue-next";

const newsLetterEmail = ref("");
const successSubscribe = ref(false);

const socialLinks = [
  { icon: Facebook, href: "https://facebook.com/givral", label: "FB" },
  { icon: Instagram, href: "https://instagram.com/givral", label: "IG" },
  { icon: Youtube, href: "https://youtube.com/givral", label: "YT" },
  { icon: Globe, href: "https://givralbakery.com.vn", label: "WEB" },
];

const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
};

const handleSubscribe = () => {
  if (!newsLetterEmail.value) return;
  successSubscribe.value = true;
  setTimeout(() => {
    successSubscribe.value = false;
    newsLetterEmail.value = "";
  }, 4000);
};
</script>

<style scoped>
.hover-gold:hover {
  color: var(--gold) !important;
  border-color: var(--gold) !important;
}
.transition-focus:focus-within {
  border-color: var(--gold) !important;
}
.btn-luxury-gold {
  background-color: var(--gold);
  color: var(--burgundy-dark);
}
.btn-luxury-gold:hover {
  background-color: var(--gold-dark);
  color: var(--burgundy-dark);
}
</style>
