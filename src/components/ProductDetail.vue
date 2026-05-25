<template>
  <div class="py-5 bg-cream">
    <div class="container-xl">
      <!-- Back Navigation Breadcrumb -->
      <button 
        @click="$emit('back')" 
        class="btn btn-link text-decoration-none text-gold-dark font-sans fw-bold text-xs d-flex align-items-center gap-2 mb-4 p-0 hover-burgundy cursor-pointer uppercase"
      >
        <ArrowLeft class="w-4 h-4" />
        <span>Quay Lại Thực Đơn Tinh Tuyển</span>
      </button>

      <div class="row g-5">
        <!-- Left Column: Big Product Image Showcase -->
        <div class="col-12 col-lg-6">
          <div class="position-relative bg-cream-deep rounded-4 border border-gold border-opacity-25 overflow-hidden shadow-md aspect-square ratio ratio-1x1 mb-4">
            <img 
              :src="product.image" 
              :alt="product.vietnameseName" 
              class="w-100 h-100 object-fit-cover"
            />
            
            <!-- Badges -->
            <div class="position-absolute top-4 start-4 d-flex flex-column gap-2 pointer-events-none" style="z-index: 10;">
              <span v-if="product.isFeatured" class="badge bg-burgundy border border-gold text-cream font-sans uppercase tracking-widest px-3 py-1.5 fs-7">
                Tuyệt Tác Di Sản
              </span>
              <span v-if="product.isNew" class="badge bg-gold border border-gold-dark text-burgundy-dark font-sans uppercase tracking-widest px-3 py-1.5 fs-7">
                Mẻ Mới Ra Lò
              </span>
            </div>
          </div>

          <!-- Feature items grid under the image -->
          <div class="row g-3">
            <div class="col-6">
              <div class="bg-white p-3 rounded-3 border border-gold-light d-flex align-items-center gap-2.5">
                <ChefHat class="w-6 h-6 text-gold" />
                <div>
                  <h5 class="font-sans text-dark fw-bold text-xs mb-0 uppercase">Nướng nhiệt độ ẩm</h5>
                  <p class="text-muted text-[10px] mb-0">Mộc mạc & tươi mới mỗi ngày</p>
                </div>
              </div>
            </div>
            <div class="col-6">
              <div class="bg-white p-3 rounded-3 border border-gold-light d-flex align-items-center gap-2.5">
                <Truck class="w-6 h-6 text-gold" />
                <div>
                  <h5 class="font-sans text-dark fw-bold text-xs mb-0 uppercase">Giao hỏa tốc hôm nay</h5>
                  <p class="text-muted text-[10px] mb-0">Trọn vẹn hương vị trong 4h</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Right Column: Product Customization & Order Configurator -->
        <div class="col-12 col-lg-6 d-flex flex-column gap-4">
          
          <!-- Category & Tag Info -->
          <div class="d-flex align-items-center gap-2">
            <span class="badge bg-burgundy bg-opacity-10 text-burgundy font-sans uppercase fw-extrabold px-3 py-1 text-[10px] tracking-wider">
              {{ product.category === 'banh-kem' ? 'Bánh Kem Kỷ Niệm' : product.category === 'banh-ngot' ? 'Bánh Ngọt Patisserie' : 'Trà Chiêu Hoàng Gia' }}
            </span>
            <span v-for="tag in product.tags" :key="tag" class="btn btn-outline border-gold border-opacity-35 text-gold-dark text-[9px] font-sans fw-bold rounded-pill px-2 py-0.5 cursor-default">
              {{ tag }}
            </span>
          </div>

          <!-- Title -->
          <div class="lh-sm">
            <span class="font-fuggles text-gold block leading-none select-none" style="font-size: 2.8rem; margin-bottom: -5px; transform: rotate(-1deg); transform-origin: left;">
              Atelier Givral Masterpiece
            </span>
            <h1 class="font-serif text-burgundy fw-bold tracking-tight mb-1" style="font-size: 2.6rem;">
              {{ product.vietnameseName }}
            </h1>
            <p class="font-sans text-muted" style="font-size: 13px; letter-spacing: 0.05em;">
              {{ product.name }}
            </p>
          </div>

          <!-- Rating & Feedback Row -->
          <div class="d-flex align-items-center gap-2 border-bottom border-top border-gold border-opacity-20 py-2">
            <div class="d-flex align-items-center gap-1">
              <span class="fw-bold font-serif text-dark text-sm">{{ product.rating }}</span>
              <div class="d-flex">
                <Star 
                  v-for="i in 5" 
                  :key="i"
                  class="w-3.5 h-3.5"
                  :class="i <= Math.floor(product.rating) ? 'fill-gold text-gold' : 'text-gray-300'"
                />
              </div>
            </div>
            <span class="text-muted">|</span>
            <span class="text-xs font-sans text-muted">Hơn {{ product.reviewsCount }} cuộc bình phẩm từ giới ẩm thực</span>
          </div>

          <!-- Rich Description -->
          <p class="font-serif text-sm text-dark-light leading-relaxed mb-0">
            {{ product.description }}
          </p>

          <!-- Dynamic Pricing Area based on options -->
          <div class="bg-cream-deep p-4 rounded-3 border border-gold border-opacity-35 d-flex align-items-center justify-content-between">
            <div class="d-flex flex-column">
              <span class="text-muted text-[10px] uppercase font-sans tracking-wider">Giá tạo tác mẻ bánh</span>
              <span class="font-serif text-burgundy fw-bold text-2xl">
                {{ finalPrice.toLocaleString("vi-VN") }} đ
              </span>
            </div>
            <span class="text-xs font-serif text-gold-dark fst-italic">Cam kết chất lượng thượng hạng</span>
          </div>

          <!-- Specific Cake Settings (Molds & Size, Icing Message) -->
          <div v-if="product.category === 'banh-kem'" class="d-flex flex-column gap-3 bg-white p-3.5 rounded-3 border border-gold-light">
            <h4 class="font-sans text-xs fw-extrabold text-burgundy uppercase mb-1 d-flex align-items-center gap-1.5">
              <Sparkles class="w-3.5 h-3.5 text-gold" />
              <span>Cấu hình khuôn bánh kỷ niệm</span>
            </h4>
            
            <!-- Standard sizes select buttons -->
            <div>
              <label class="font-sans text-[11px] text-muted uppercase fw-bold mb-1.5 block">Kích Thước (Đường Kính):</label>
              <div class="d-flex gap-2 flex-wrap">
                <button
                  v-for="sizeOpt in sizeOptions"
                  :key="sizeOpt.name"
                  @click="selectedSize = sizeOpt.name"
                  type="button"
                  class="btn text-xs font-sans px-3 py-2 border transition flex-grow-1"
                  :class="selectedSize === sizeOpt.name ? 'bg-burgundy text-white border-burgundy' : 'bg-transparent border-gold border-opacity-30 text-muted hover:border-gold'"
                  style="border-radius: 4px; font-weight: 500;"
                >
                  <span class="fw-semibold block text-[11px] uppercase tracking-wide">{{ sizeOpt.name }}</span>
                  <span class="text-[9px] opacity-75 block" v-if="sizeOpt.cost > 0">+ {{ sizeOpt.cost.toLocaleString("vi-VN") }}đ</span>
                  <span class="text-[9px] opacity-75 block" v-else>Giá chuẩn</span>
                </button>
              </div>
            </div>

            <!-- Custom icing writing -->
            <div class="mt-2.5">
              <label class="font-sans text-[11px] text-muted uppercase fw-bold mb-1.5 block">Nhận viết lời chúc lên mặt bánh (Thủ công miễn phí):</label>
              <input 
                type="text" 
                v-model="customMessage"
                placeholder="Ví dụ: Chúc mừng sinh nhật Gia Đình"
                class="form-control text-xs font-serif border-gold-light rounded bg-cream"
                maxlength="30"
                style="border-radius: 4px; padding: 10px 12px;"
              />
              <span class="text-[9px] text-muted mt-1 d-block font-sans fst-italic">Lời chúc sẽ được đắp bằng chocolate ngọt dịu lên mặt bánh.</span>
            </div>
          </div>

          <!-- Quantity Selection & Big Call to Action button -->
          <div class="d-flex gap-3 align-items-center mt-2">
            <div class="d-flex align-items-center border border-gold border-opacity-30 rounded bg-white px-2 py-0.5" style="border-radius: 4px; height: 38px;">
              <button 
                @click="qty > 1 ? qty-- : null"
                class="bg-transparent border-0 text-gold-dark px-2 font-bold cursor-pointer transition hover-gold text-sm"
              >
                -
              </button>
              <span class="px-2 font-mono text-dark font-semibold text-xs select-none">{{ qty }}</span>
              <button 
                @click="qty++"
                class="bg-transparent border-0 text-gold-dark px-2 font-bold cursor-pointer transition hover-gold text-sm"
              >
                +
              </button>
            </div>

            <button 
              @click="handleAddClick"
              class="btn bg-burgundy hover:bg-burgundy-dark text-white py-2 px-4 flex-grow-1 text-xs font-sans font-semibold rounded d-flex align-items-center justify-content-center gap-2 cursor-pointer shadow-sm border border-gold border-opacity-30"
              style="letter-spacing: 0.08em; border-radius: 4px; height: 38px; text-transform: uppercase;"
            >
              <Cake class="w-3.5 h-3.5 text-gold-light" />
              <span>Thêm vào giỏ bánh</span>
            </button>
          </div>

          <!-- Nutritional & Ingredient Accordion Detail -->
          <div class="accordion border border-gold-light rounded-3 overflow-hidden bg-white mt-2" id="detail-accordion">
            <div class="accordion-item border-0">
              <h2 class="accordion-header">
                <button class="accordion-button bg-cream text-burgundy fw-bold font-sans text-xs uppercase" type="button" data-bs-toggle="collapse" data-bs-target="#ingredients-collapse">
                  Nguyên Liệu & Thông Tin Dinh Dưỡng
                </button>
              </h2>
              <div id="ingredients-collapse" class="accordion-collapse collapse show">
                <div class="accordion-body p-3 font-serif text-xs text-muted leading-relaxed">
                  <div class="d-flex flex-column gap-2" v-if="product.ingredients">
                    <div class="d-flex flex-wrap gap-1.5 align-items-center">
                      <strong class="font-sans text-[10px] text-dark text-uppercase block w-100">Cơ cấu nguyên liệu:</strong>
                      <span v-for="ing in product.ingredients" :key="ing" class="badge bg-cream-deep text-gold-dark border border-gold-light font-serif">
                        {{ ing }}
                      </span>
                    </div>
                  </div>
                  <div class="mt-3 pt-2.5 border-top border-gold-light d-flex justify-content-between text-muted" v-if="product.calories">
                    <span>Năng lượng ước lượng:</span>
                    <strong class="text-dark font-sans">{{ product.calories }}</strong>
                  </div>
                  <div class="mt-2 text-[10px] text-muted leading-normal">
                    * Lò nướng Givral tuân thủ tuyệt đối chuẩn vệ sinh an toàn thực phẩm. Sử dụng kem tươi AOP và không chất bảo quản công nghiệp để giữ vóc dáng khỏe mạnh cho quý khách.
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>

      <!-- Real-time Reviews from Gastronomy Critics -->
      <div class="mt-5 pt-5 border-top border-gold border-opacity-35">
        <h3 class="font-serif text-burgundy fw-bold mb-4 text-center text-md-start" style="font-size: 1.8rem;">
          Đánh Giá Từ Giới Thưởng Thức
        </h3>
        
        <div class="row g-4">
          <div 
            v-for="review in localizedReviews" 
            :key="review.id"
            class="col-12 col-md-4"
          >
            <div class="bg-white p-4 rounded-3 border border-gold-light h-100 d-flex flex-column gap-3 shadow-xs">
              <div class="d-flex align-items-center gap-3">
                <img 
                  :src="review.avatar" 
                  :alt="review.author" 
                  class="rounded-circle border border-gold-light object-fit-cover"
                  style="width: 44px; height: 44px;"
                />
                <div>
                  <h5 class="font-serif fw-bold text-dark text-xs mb-0">{{ review.author }}</h5>
                  <span class="text-[9px] text-muted font-mono block">{{ review.date }}</span>
                </div>
              </div>

              <!-- Star Rating on review -->
              <div class="d-flex">
                <Star 
                  v-for="i in 5" 
                  :key="i"
                  class="w-3 h-3"
                  :class="i <= review.rating ? 'fill-gold text-gold' : 'text-gray-300'"
                />
              </div>

              <p class="font-serif text-xs text-muted leading-relaxed mb-0">
                "{{ review.text }}"
              </p>
            </div>
          </div>
        </div>
      </div>

    </div>
  </div>
</template>

<script setup>
import { ref, computed } from "vue";
import { ArrowLeft, Star, ShoppingCart, Sparkles, ChefHat, Truck, Cake } from "lucide-vue-next";
import { REVIEWS } from "../data";

const props = defineProps({
  product: {
    type: Object,
    required: true
  }
});

const emit = defineEmits(["back", "addToCart"]);

const qty = ref(1);
const selectedSize = ref("16cm (Thích hợp 4-6 người)");
const customMessage = ref("");

const sizeOptions = [
  { name: "16cm (Thích hợp 4-6 người)", cost: 0 },
  { name: "20cm (Thích hợp 6-10 người)", cost: 150000 },
  { name: "24cm (Thích hợp 10-15 người)", cost: 320000 },
];

const finalPrice = computed(() => {
  let basePrice = props.product.price;
  if (props.product.category === "banh-kem") {
    const matched = sizeOptions.find(o => o.name === selectedSize.value);
    if (matched) {
      basePrice += matched.cost;
    }
  }
  return basePrice * qty.value;
});

const handleAddClick = () => {
  emit("addToCart", {
    product: props.product,
    quantity: qty.value,
    selectedCakeSize: props.product.category === "banh-kem" ? selectedSize.value : undefined,
    customMessage: customMessage.value.trim() || undefined
  });
};

const localizedReviews = computed(() => {
  // Return some general reviews + specialized mock reviews for context diversity
  return REVIEWS;
});
</script>

<style scoped>
.hover-burgundy:hover {
  color: var(--burgundy) !important;
}
.text-[10px] {
  font-size: 10px;
}
.text-[9px] {
  font-size: 9px;
}
.text-[8px] {
  font-size: 8px;
}
</style>
