<template>
  <section class="bg-cream position-relative py-5 px-3 px-md-5 border-bottom border-gold-light overflow-hidden">
    <!-- Editorial Pale Watermark -->
    <h2 class="position-absolute text-gold-trans font-fuggles select-none g-watermark" style="font-size: 15rem; top: 10px; left: 10px; line-height: 1; z-index: 0; opacity: 0.15;">
      Bánh Kem
    </h2>

    <div class="container-xl position-relative z-1">
      <div class="row align-items-center g-5">
        
        <!-- Left Column: Story Content -->
        <div class="col-12 col-lg-7 d-flex flex-column gap-3">
          <div class="d-flex align-items-center gap-2 text-burgundy-light font-sans text-uppercase fw-bold text-xs tracking-wider">
            <Sparkles class="w-4 h-4 text-gold" />
            <span>Givral Signature Cake</span>
          </div>

          <!-- Title in majestic Serif & Sub-label -->
          <div class="lh-sm">
            <span class="font-fuggles text-gold block leading-none select-none" style="font-size: 2.6rem; margin-bottom: -5px; transform: rotate(-1deg); transform-origin: left;">
              Atelier Signature Création
            </span>
            <h2 class="font-serif text-burgundy fw-bold tracking-tight mb-1" style="font-size: 2.5rem; line-height: 1.15;">
              Bánh Kem Trái Tim Sài Gòn
            </h2>
            <p class="font-sans text-gold-dark fw-bold tracking-widest text-uppercase mt-1" style="font-size: 11px; letter-spacing: 0.15em;">
              Hương vị kiêu kỳ • Đầy ắp yêu thương
            </p>
          </div>

          <p class="font-serif text-gray-700 leading-relaxed fw-light" style="font-size: 16px;">
            Mỗi lát bánh {{ spotlightProduct.vietnameseName }} là mẻ bánh kiêu kỳ nhất được làm thủ công bằng cả tấm lòng. 
            Givral thêu dệt nên sự ngọt ngào sâu thẳm bằng dâu tây hữu cơ chín mọng, mứt phúc bồn tử thanh mát, quyện với kem tươi và cốt bánh bông chiffon mịn mềm của ẩm thực Pháp vang bóng một thời.
          </p>

          <blockquote class="border-start border-gold ps-3 py-1 fst-italic font-serif text-muted text-xs md:text-sm" style="border-width: 2px !important;">
            "Kế thừa tinh hoa ẩm thực Pháp từ 1950, được tạo tác thủ công vô cùng tinh tế, biến mỗi cuộc kỷ niệm trở thành một bữa tiệc di sản quý phái."
          </blockquote>

          <!-- Bullet points & Details -->
          <div class="row g-2 pt-2 text-xs font-sans text-burgundy fw-medium">
            <div class="col-12 col-sm-6 d-flex align-items-center gap-2">
              <span class="badge bg-gold text-burgundy-dark rounded-circle">✓</span>
              <span>100% Nguyên liệu thiên nhiên Pháp</span>
            </div>
            <div class="col-12 col-sm-6 d-flex align-items-center gap-2">
              <span class="badge bg-gold text-burgundy-dark rounded-circle">✓</span>
              <span>Nướng tươi mới theo yêu cầu mỗi ngày</span>
            </div>
          </div>

          <!-- Red button "Xem chi tiết" -->
          <div class="pt-3 d-flex flex-column flex-sm-row align-items-sm-center gap-3">
            <button
              @click="showDetailModal = true"
              class="btn btn-luxury d-flex align-items-center justify-content-center gap-2 px-4 py-3 text-xs uppercase tracking-wider"
              id="view-spotlight-details"
            >
              <Eye class="w-4 h-4 text-gold" />
              <span>Xem chi tiết & Đặt mua</span>
            </button>

            <div class="d-flex align-items-center gap-2 text-xs text-muted font-sans py-2">
              <Star class="w-4 h-4 text-gold fill-gold" />
              <span class="fw-bold text-dark">5.0 / 5</span>
              <span>(124 lượt đánh giá tuyệt đối)</span>
            </div>
          </div>
        </div>

        <!-- Right Column: Giant Box Image Framed -->
        <div class="col-12 col-lg-5 position-relative">
          <div class="position-absolute bg-gold-light rounded-circle blur-3xl opacity-25" style="width: 300px; height: 300px; top: 10%; left: 10%; z-index: 0;"></div>
          
          <div 
            class="position-relative aspect-square rounded-4 bg-cream-deep p-3 border border-gold-light shadow-lg overflow-hidden cursor-pointer"
            @click="showDetailModal = true"
            id="spotlight-image-container"
            style="z-index: 1;"
          >
            <!-- Inner decorative border -->
            <div class="position-absolute border border-gold opacity-50 rounded-3 pointer-events-none" style="top: 15px; bottom: 15px; left: 15px; right: 15px; z-index: 2;"></div>
            
            <img
              :src="spotlightProduct.image"
              :alt="spotlightProduct.vietnameseName"
              class="w-100 h-100 object-fit-cover rounded-3 hover-scale transition"
            />

            <!-- Float pricing tag -->
            <div class="position-absolute bg-burgundy text-cream border border-gold px-3 py-2 rounded shadow z-3 d-flex flex-col align-items-center" style="bottom: 25px; right: 25px;">
              <span class="text-gold font-sans uppercase fw-semibold" style="font-size: 9px; letter-spacing: 0.15em;">Giá từ</span>
              <span class="font-serif fw-bold text-xs">{{ spotlightProduct.price.toLocaleString("vi-VN") }} đ</span>
            </div>

            <!-- Special Tag badge -->
            <div class="position-absolute bg-gold text-burgundy border border-burgundy-light rounded-pill px-3 py-1 font-sans fw-bold text-uppercase" style="font-size: 9px; top: 25px; left: 25px; z-index: 3;">
              ★ Best of 2026
            </div>
          </div>
        </div>

      </div>
    </div>

    <!-- Signature Detail & Order Modal -->
    <div 
      v-if="showDetailModal"
      class="modal show d-block position-fixed w-100 h-100 bg-black bg-opacity-75 d-flex align-items-center justify-content-center p-3"
      style="z-index: 1050; top: 0; left: 0;"
    >
      <div class="modal-dialog modal-lg modal-dialog-centered w-100" style="max-width: 680px;">
        <div class="modal-content bg-cream border border-gold p-4 position-relative shadow-2xl rounded-4">
          <button 
            @click="showDetailModal = false"
            class="position-absolute btn-close p-2 end-0 top-0 mt-3 me-3 bg-transparent border-0 text-muted hover-burgundy cursor-pointer"
            id="close-spotlight-modal"
          >
            ✕
          </button>

          <div class="row g-4 align-items-start mt-1">
            
            <!-- Micro Thumbnail -->
            <div class="col-12 col-md-5">
              <div class="ratio ratio-1x1 rounded-3 bg-white border border-gold-light overflow-hidden">
                <img
                  :src="spotlightProduct.image"
                  :alt="spotlightProduct.name"
                  class="object-fit-cover"
                />
              </div>
              
              <!-- Quick ingredients lists -->
              <div class="mt-3 bg-cream-deep p-3 rounded-3 border border-gold-light">
                <h5 class="font-sans text-xs fw-bold text-burgundy text-uppercase tracking-wider mb-2 d-flex align-items-center gap-1">
                  <Calendar class="w-3.5 h-3.5 text-gold-dark" />
                  Thành phần tinh tuyển:
                </h5>
                <ul class="text-xs font-sans text-muted list-unstyled mb-0 d-flex flex-column gap-1">
                  <li v-for="(ing, i) in spotlightProduct.ingredients" :key="i" class="d-flex align-items-start gap-1">
                    <span class="text-gold">•</span>
                    <span>{{ ing }}</span>
                  </li>
                </ul>
              </div>
            </div>

            <!-- Customized details formulary -->
            <div class="col-12 col-md-7 d-flex flex-column gap-3">
              <div>
                <span class="badge bg-danger bg-opacity-10 text-burgundy font-sans text-uppercase fw-bold text-xs mb-1">
                  Best-Seller
                </span>
                <h4 class="font-serif fw-bold text-burgundy h3 mb-1">
                  {{ spotlightProduct.vietnameseName }}
                </h4>
                <p class="font-sans text-muted mb-0" style="font-size: 11px;">
                  Format: {{ spotlightProduct.name }} • {{ spotlightProduct.calories }}
                </p>
              </div>

              <p class="text-xs font-serif text-muted leading-relaxed mb-0">
                Được làm thủ công ngay sau khi nhận order. Kem bơ Pháp béo dịu quyện cốt Chiffon dâu mềm thơm, trang trí hoa hồng kem bơ thanh nhã.
              </p>

              <div class="border-top border-gold-light pt-3 d-flex flex-column gap-3">
                
                <!-- Size Selector -->
                <div>
                  <label class="d-block text-xs font-sans fw-bold text-burgundy text-uppercase mb-2">
                    Kích thước ổ bánh:
                  </label>
                  <div class="d-flex flex-column gap-2">
                    <button
                      v-for="size in sizes"
                      :key="size"
                      @click="selectedSize = size"
                      class="btn btn-outline text-start border px-3 py-2 text-xs font-sans fw-medium d-flex justify-content-between align-items-center cursor-pointer"
                      :class="selectedSize === size ? 'border-burgundy bg-burgundy bg-opacity-10 text-burgundy' : 'border-gold-light text-muted'"
                    >
                      <span>{{ size }}</span>
                      <span v-if="selectedSize === size" class="text-burgundy">✓</span>
                    </button>
                  </div>
                </div>

                <!-- Chocolate message writer -->
                <div>
                  <label class="d-block text-xs font-sans fw-bold text-burgundy text-uppercase mb-1">
                    Sô-cô-la viết chữ trên bánh (Tối đa 30 ký tự):
                  </label>
                  <input
                    type="text"
                    placeholder="Ví dụ: Happy Birthday Vy yêu / Mừng Kỷ Niệm"
                    maxlength="40"
                    v-model="customWord"
                    class="form-control text-xs font-sans bg-white border-gold-light"
                  />
                </div>
              </div>

              <!-- Pricing and Action -->
              <div class="border-top border-gold-light pt-3 d-flex align-items-center justify-content-between">
                <div>
                  <span class="text-muted d-block uppercase font-sans fw-semibold" style="font-size: 9px;">Thành tiền món</span>
                  <span class="font-serif text-xl fw-bold text-burgundy">
                    {{ finalSpotlightPrice.toLocaleString("vi-VN") }} đ
                  </span>
                </div>

                <button
                  @click="handleAddToCartClick"
                  :disabled="addedSuccess"
                  class="btn d-flex align-items-center gap-2 px-3.5 py-2 text-xs font-semibold tracking-wider cursor-pointer font-sans transition border border-gold border-opacity-30 text-white"
                  :class="addedSuccess ? 'bg-success border-success' : 'bg-burgundy hover:bg-burgundy-dark'"
                  style="border-radius: 4px; font-size: 11px; text-transform: uppercase; letter-spacing: 0.08em;"
                  id="spotlight-add-to-cart"
                >
                  <Check v-if="addedSuccess" class="w-3.5 h-3.5 text-white" />
                  <Cake v-else class="w-3.5 h-3.5 text-gold-light" />
                  <span>{{ addedSuccess ? 'Đã thêm!' : 'Thêm vào giỏ bánh' }}</span>
                </button>
              </div>

              <div class="d-flex align-items-center gap-1.5 text-orange-600 font-sans" style="font-size: 10px;">
                <span class="font-bold text-warning">⚠️</span>
                <span>Vui lòng đặt trước ít nhất 4 giờ để mẻ nướng được hoàn hảo nhất.</span>
              </div>

            </div>

          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, computed } from "vue";
import { Sparkles, Star, Eye, Calendar, Check, Cake } from "lucide-vue-next";
import { PRODUCTS } from "../data";

const props = defineProps({
  onAddToCart: {
    type: Function,
    required: true
  }
});

const showDetailModal = ref(false);
const selectedSize = ref("16cm (Thích hợp 4-6 người)");
const customWord = ref("");
const addedSuccess = ref(false);

const sizes = [
  "16cm (Thích hợp 4-6 người)",
  "20cm (Thích hợp 8-10 người)",
  "24cm (Thích hợp hội tiệc)"
];

const spotlightProduct = computed(() => {
  return PRODUCTS.find((p) => p.id === "p-1") || PRODUCTS[0];
});

const finalSpotlightPrice = computed(() => {
  let basePrice = spotlightProduct.value.price;
  if (selectedSize.value.includes("20cm")) {
    basePrice += 150000;
  } else if (selectedSize.value.includes("24cm")) {
    basePrice += 320000;
  }
  return basePrice;
});

const handleAddToCartClick = () => {
  props.onAddToCart({
    product: spotlightProduct.value,
    quantity: 1,
    selectedCakeSize: selectedSize.value,
    customMessage: customWord.value.trim() || undefined,
  });
  addedSuccess.value = true;
  setTimeout(() => {
    addedSuccess.value = false;
    showDetailModal.value = false;
    customWord.value = "";
  }, 2000);
};
</script>

<style scoped>
.text-gold-trans {
  color: rgba(207, 164, 93, 0.08);
}
.hover-scale:hover {
  transform: scale(1.04);
}
.blur-3xl {
  filter: blur(48px);
}
</style>
