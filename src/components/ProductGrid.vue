<template>
  <section class="bg-cream-deep bg-opacity-25 py-5 px-3 px-md-5 position-relative" id="catalog-section">
    <div class="container-xl">
      
      <!-- Title Block -->
      <div class="text-center max-w-xl mx-auto mb-4 d-flex flex-column align-items-center gap-1">
        <div class="d-inline-flex align-items-center gap-2 px-3 py-1 bg-burgundy rounded-pill text-cream-deep font-sans text-uppercase fw-bold mb-1" style="font-size: 11px;">
          <Sparkles class="w-3 text-gold-light" />
          <span>Mộc Mạc & Kiêu Kỳ</span>
        </div>
        <!-- French small script above -->
        <span class="font-fuggles text-gold block leading-none select-none" style="font-size: 2.2rem; margin-bottom: -5px;">
          la carte des délices
        </span>
        <h2 class="font-serif text-burgundy fw-bold tracking-tight mb-2" style="font-size: 2.5rem;">
          Thực Đơn Tinh Tuyển
        </h2>
        <p class="font-serif text-xs text-muted fst-italic max-w-sm mb-0">
          Lựa chọn từ những chiếc bánh kem lộng lẫy nhất, bánh mì sừng bò ngàn lớp thơm giòn rụm đến các loại thức trà chiều cung đình thượng tuyển.
        </p>
      </div>

      <!-- Categories Tabs & Horizontal Sorter Actions -->
      <div class="d-flex flex-column flex-md-row align-items-center justify-content-between border-bottom border-gold-light pb-3 mb-4 gap-3">
        
        <!-- Category Tabs -->
        <div class="d-flex align-items-center gap-2 overflow-auto w-100 w-md-auto pb-2 pb-md-0 font-sans fw-bold text-xs x-scroll-container">
          <button
            v-for="tab in tabs"
            :key="tab.id"
            @click="$emit('update:activeCategory', tab.id)"
            class="px-3 py-2 border-0 rounded-pill cursor-pointer whitespace-nowrap transition"
            :class="activeCategory === tab.id ? 'bg-burgundy text-cream fw-bold shadow-sm' : 'bg-transparent text-muted hover-burgundy-light'"
            :id="`cat-tab-${tab.id}`"
          >
            {{ tab.name }}
          </button>
        </div>

        <!-- Sorters and Counter -->
        <div class="d-flex align-items-center justify-content-between w-100 w-md-auto gap-3">
          <span class="font-sans text-xs text-muted">
            Tìm thấy <strong class="text-burgundy fw-bold">{{ sortedProducts.length }}</strong> tuyệt phẩm
          </span>

          <div class="d-flex align-items-center gap-2">
            <ArrowUpDown class="w-4 h-4 text-burgundy" />
            <select
              v-model="sortBy"
              class="form-select form-select-sm bg-cream border-gold-light text-muted font-sans text-xs cursor-pointer"
              id="catalog-sort"
              style="width: 170px;"
            >
              <option value="featured">Ưu Tiên Đặc Biệt</option>
              <option value="price-asc">Giá Thấp → Cao</option>
              <option value="price-desc">Giá Cao → Thấp</option>
              <option value="rating">Được Yêu Thích Nhất</option>
            </select>
          </div>
        </div>

      </div>

      <!-- Products Grid list -->
      <div v-if="sortedProducts.length === 0" class="d-flex flex-column align-items-center justify-content-center py-5 text-center gap-3">
        <div class="rounded-circle d-flex align-items-center justify-content-center border border-gold-light bg-cream-deep" style="width: 64px; height: 64px;">
          <SearchX class="w-8 h-8 text-burgundy" />
        </div>
        <div>
          <h3 class="font-serif fw-bold text-burgundy h5">Không tìm thấy khẩu vị của bạn</h3>
          <p class="font-sans text-xs text-muted max-w-sm mb-0">
            Chúng tôi không tìm thấy kết quả phù hợp cho "{{ searchQuery }}". Hãy thử dùng các từ khóa khác hoặc thiết kế một mẻ nướng mới của riêng mình!
          </p>
        </div>
        <button
          @click="$emit('update:searchQuery', ''); $emit('update:activeCategory', 'all')"
          class="btn btn-link text-xs font-sans fw-bold text-gold text-decoration-underline hover-burgundy cursor-pointer p-0"
        >
          HIỂN THỊ TẤT CẢ SẢN PHẨM
        </button>
      </div>

      <div v-else class="row g-4 grid-layout-container">
        <div 
          v-for="product in sortedProducts" 
          :key="product.id"
          class="col-12 col-md-6 col-lg-4"
        >
          <div 
            class="card bg-cream rounded-3 border-gold-light shadow-sm h-100 d-flex flex-column overflow-hidden product-item-card transition cursor-pointer"
            :id="`product-card-${product.id}`"
            @click="$emit('view-product', product.id)"
          >
            <!-- Image Holder -->
            <div class="position-relative aspect-4x3 ratio ratio-4x3 bg-cream-deep overflow-hidden">
              <img
                :src="product.image"
                :alt="product.vietnameseName"
                class="w-100 h-100 object-fit-cover transition-transform dur-1000 item-card-img"
              />
              
              <!-- Floating dark premium overlay on hover -->
              <div class="position-absolute inset-0 bg-dark bg-opacity-25 d-flex align-items-center justify-content-center gap-2 card-hover-layer opacity-0 hover-opacity transition">
                <button
                  @click.stop="$emit('view-product', product.id)"
                  class="btn btn-light text-burgundy rounded-circle shadow p-2.5 cursor-pointer transform-zoom-hover"
                  title="Xem chi tiết mẻ bánh"
                >
                  <Info class="w-4 h-4" />
                </button>
              </div>

              <!-- Floating Badges -->
              <div class="position-absolute top-3 start-3 d-flex flex-column gap-1 pointer-events-none" style="z-index: 10;">
                <span v-if="product.isFeatured" class="badge bg-burgundy border border-gold-light text-cream font-sans uppercase tracking-widest px-2.5 py-1">
                  DI SẢN SIGNATURE
                </span>
                <span v-if="product.isNew" class="badge bg-gold border border-gold-dark text-burgundy-dark font-sans uppercase tracking-widest px-2.5 py-1">
                  MẺ MỚI RA LÒ
                </span>
              </div>
            </div>

            <!-- Body Info -->
            <div class="card-body p-4 d-flex flex-column justify-content-between gap-3">
              <div class="d-flex flex-column gap-1">
                <!-- Secondary Category / Tags -->
                <div class="d-flex align-items-center gap-1.5 flex-wrap">
                  <span class="text-gold-dark font-sans uppercase fw-semibold" style="font-size: 9px; letter-spacing: 0.1em;">
                    {{ product.category === "banh-kem"
                      ? "Bánh Kem Sữa Tươi"
                      : product.category === "banh-ngot"
                      ? "Bếp Bánh Ngọt Patisserie"
                      : product.category === "tra-cafe"
                      ? "Hội Trà Cung Đình"
                      : "Giỏ Quà Tinh Hoa" }}
                  </span>
                  <span v-for="(tag, i) in product.tags.slice(0, 1)" :key="i" class="badge bg-gold bg-opacity-10 text-gold-dark font-sans uppercase text-[8px] tracking-wider">
                    {{ tag }}
                  </span>
                </div>

                <!-- Name elements -->
                <h3 class="font-serif fw-bold text-burgundy h5 mb-0 text-truncate">
                  {{ product.vietnameseName }}
                </h3>
                <h4 class="font-sans text-muted mb-0" style="font-size: 10px;">
                  {{ product.name }}
                </h4>
              </div>

              <!-- Description excerpt -->
              <p class="font-serif text-xs text-muted leading-relaxed line-clamp-2 mb-0">
                {{ product.description }}
              </p>

              <!-- Pricing, review, button footer wrapper -->
              <div class="border-top border-gold-light pt-3 d-flex align-items-center justify-content-between mt-auto">
                <!-- Pricing / review -->
                <div class="d-flex flex-column">
                  <span class="font-serif text-dark fw-bold text-base">
                    {{ product.price.toLocaleString("vi-VN") }} đ
                  </span>
                  <div class="d-flex align-items-center gap-1 font-sans text-muted" style="font-size: 10px;">
                    <div class="d-flex">
                      <Star
                        v-for="i in 5"
                        :key="i"
                        class="w-2.5 h-2.5"
                        :class="i <= Math.floor(product.rating) ? 'fill-gold text-gold' : 'text-gray-300'"
                      />
                    </div>
                    <span>({{ product.reviewsCount }})</span>
                  </div>
                </div>

                <!-- Add Button (Refined Luxury CTA Style) -->
                <button
                  @click.stop="handleQuickAdd(product)"
                  class="btn bg-transparent hover:bg-burgundy text-burgundy hover:text-cream border border-burgundy border-opacity-35 d-flex align-items-center gap-1 px-2.5 py-1.5 rounded cursor-pointer select-none transition-all duration-300"
                  style="letter-spacing: 0.05em; line-height: 1.2; font-size: 10px; font-weight: 500; border-radius: 4px; text-transform: uppercase;"
                >
                  <Cake class="w-3 h-3 text-gold-dark hover-text-gold-light" />
                  <span>{{ product.category === 'banh-kem' ? 'Chọn cỡ & đặt' : 'Đặt ngay' }}</span>
                </button>
              </div>

            </div>
          </div>
        </div>
      </div>

    </div>

    <!-- Product Quick-View Modifiers popup Modal -->
    <div 
      v-if="selectedProduct"
      class="modal show d-block position-fixed w-100 h-100 bg-black bg-opacity-75 d-flex align-items-center justify-content-center p-3"
      style="z-index: 1050; top: 0; left: 0;"
    >
      <div class="modal-dialog modal-dialog-centered w-100" style="max-width: 550px;">
        <div class="modal-content bg-cream border border-gold p-4 position-relative shadow-2xl rounded-4">
          <button
            @click="selectedProduct = null"
            class="position-absolute btn-close p-2 end-0 top-0 mt-3 me-3 bg-transparent border-0 text-muted hover-burgundy cursor-pointer"
          >
            ✕
          </button>

          <div class="d-flex flex-column gap-4">
            <div class="d-flex align-items-start gap-3">
              <img
                :src="selectedProduct.image"
                :alt="selectedProduct.vietnameseName"
                class="w-24 h-24 object-fit-cover rounded border border-gold-light"
              />
              <div class="d-flex flex-column gap-1">
                <span class="text-gold font-sans fw-bold uppercase" style="font-size: 9px; letter-spacing: 0.15em;">
                  {{ selectedProduct.category === "banh-kem" ? "BÁNH KEM" : "BÁNH NGỌT / THỨC UỐNG" }}
                </span>
                <h3 class="font-serif fw-bold text-burgundy h5 mb-0">{{ selectedProduct.vietnameseName }}</h3>
                <h4 class="font-sans text-muted mb-0" style="font-size: 11px;">{{ selectedProduct.name }}</h4>
                <p class="font-serif fw-bold text-burgundy h6 mt-1 mb-0">
                  {{ selectedProduct.price.toLocaleString("vi-VN") }} đ
                </p>
              </div>
            </div>

            <!-- Details overview -->
            <div class="border-top border-gold-light pt-3 d-flex flex-column gap-2">
              <h5 class="font-sans text-xs fw-bold text-burgundy text-uppercase mb-1">
                MÔ TẢ CHI TIẾT SẢN PHẨM
              </h5>
              <p class="font-serif text-xs text-muted mb-0 leading-relaxed text-wrap-pretty">
                {{ selectedProduct.description }}
              </p>

              <!-- ingredients list -->
              <div v-if="selectedProduct.ingredients && selectedProduct.ingredients.length > 0" class="bg-cream-deep p-3 rounded border border-gold-light mt-2">
                <h6 class="font-sans text-xs fw-bold text-burgundy text-uppercase mb-1.5">
                  ✦ Nguyên liệu tự nhiên tinh chế:
                </h6>
                <div class="d-flex flex-wrap gap-x-3 gap-y-1 text-xs font-sans text-muted">
                  <span v-for="(ing, i) in selectedProduct.ingredients" :key="i">• {{ ing }}</span>
                </div>
              </div>
            </div>

            <!-- Customize attributes -->
            <div v-if="selectedProduct.category === 'banh-kem'" class="border-top border-gold-light pt-3 d-flex flex-column gap-3">
              <!-- Size selector -->
              <div>
                <label class="d-block text-xs font-sans fw-bold text-burgundy text-uppercase mb-1.5">
                  Kích Thước Ổ Bánh:
                </label>
                <select
                  v-model="localSize"
                  class="form-select bg-white text-muted font-sans text-xs border-gold-light"
                >
                  <option value="16cm (Thích hợp 4-6 người)">Khuôn tròn 16cm (Tiêu chuẩn - Thích hợp 4-6 người)</option>
                  <option value="20cm (Thích hợp 8-10 người)">Khuôn tròn 20cm (Được mua nhiều - Thích hợp 8-10 người) [+150,000đ]</option>
                  <option value="24cm (Thích hợp hội tiệc)">Khuôn tròn 24cm (Đại tiệc gia đình - Thích hợp hội họp) [+320,000đ]</option>
                </select>
              </div>

              <!-- Custom chocolate text message input -->
              <div>
                <label class="d-block text-xs font-sans fw-bold text-burgundy text-uppercase mb-1.5">
                  Sô-cô-la viết chữ trang trí mặt bánh (Miễn phí):
                </label>
                <input
                  type="text"
                  placeholder="Có thể để trống. Ví dụ: Chúc Mừng Sinh Nhật Tròn 1 Tuổi"
                  v-model="localMessage"
                  class="form-control text-xs font-sans border-gold-light bg-white"
                />
              </div>
            </div>

            <!-- Confirm pricing & add -->
            <div class="border-top border-gold-light pt-3 d-flex align-items-center justify-content-between">
              <div>
                <span class="text-muted d-block uppercase font-sans fw-bold" style="font-size: 9px; letter-spacing: 0.1em;">Tổng giá trị món</span>
                <span class="font-serif text-lg fw-bold text-burgundy">
                  {{ modalFinalPrice.toLocaleString("vi-VN") }} đ
                </span>
              </div>

              <button
                @click="handleModalAdd"
                class="btn btn-luxury px-4 py-2 text-xs font-sans font-bold uppercase rounded-pill"
                id="add-customized-cake-cart"
              >
                THÊM VÀO GIỎ HÀNG
              </button>
            </div>

          </div>
        </div>
      </div>
    </div>

    <!-- Alert status local toast notification -->
    <div 
      v-if="toastMessage"
      class="position-fixed bg-burgundy-dark text-cream border border-gold px-4 py-2.5 rounded-pill shadow-lg d-flex align-items-center gap-2"
      style="bottom: 30px; left: 50%; transform: translateX(-50%); z-index: 2000; font-size: 12px;"
    >
      <span class="text-warning font-bold">★</span>
      <span>{{ toastMessage }}</span>
    </div>

  </section>
</template>

<script setup>
import { ref, computed } from "vue";
import { Star, ShoppingCart, Info, SearchX, Sparkles, ArrowUpDown, Cake } from "lucide-vue-next";
import { PRODUCTS } from "../data";

const props = defineProps({
  searchQuery: {
    type: String,
    required: true,
  },
  activeCategory: {
    type: String,
    required: true,
  }
});

const emit = defineEmits(["addToCart", "update:searchQuery", "update:activeCategory", "view-product"]);

const sortBy = ref("featured");
const selectedProduct = ref(null);
const localMessage = ref("");
const localSize = ref("16cm (Thích hợp 4-6 người)");
const toastMessage = ref(null);

const tabs = [
  { id: "all", name: "Tất Cả" },
  { id: "banh-kem", name: "Bánh Kem (Cakes)" },
  { id: "banh-ngot", name: "Bánh Ngọt" },
  { id: "tra-cafe", name: "Trà & Cà Phê" },
  { id: "combo-quatang", name: "Hộp Quà Sang Trọng" },
];

const filteredProducts = computed(() => {
  return PRODUCTS.filter((product) => {
    const matchesCategory = props.activeCategory === "all" || product.category === props.activeCategory;
    const matchesSearch =
      product.name.toLowerCase().includes(props.searchQuery.toLowerCase()) ||
      product.vietnameseName.toLowerCase().includes(props.searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(props.searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });
});

const sortedProducts = computed(() => {
  const prods = [...filteredProducts.value];
  if (sortBy.value === "price-asc") {
    return prods.sort((a, b) => a.price - b.price);
  }
  if (sortBy.value === "price-desc") {
    return prods.sort((a, b) => b.price - a.price);
  }
  if (sortBy.value === "rating") {
    return prods.sort((a, b) => b.rating - a.rating);
  }
  // Default 'featured'
  return prods.sort((a, b) => (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0));
});

const triggerToast = (msg) => {
  toastMessage.value = msg;
  setTimeout(() => {
    toastMessage.value = null;
  }, 2500);
};

const handleQuickAdd = (product) => {
  if (product.category === "banh-kem") {
    selectedProduct.value = product;
    localSize.value = "16cm (Thích hợp 4-6 người)";
    localMessage.value = "";
  } else {
    emit("addToCart", {
      product,
      quantity: 1,
    });
    triggerToast(`Đã thêm "${product.vietnameseName}" vào giỏ hàng thành công!`);
  }
};

const openQuickView = (product) => {
  selectedProduct.value = product;
  localSize.value = "16cm (Thích hợp 4-6 người)";
  localMessage.value = "";
};

const modalFinalPrice = computed(() => {
  if (!selectedProduct.value) return 0;
  let base = selectedProduct.value.price;
  if (selectedProduct.value.category === "banh-kem") {
    if (localSize.value.includes("20cm")) {
      base += 150000;
    } else if (localSize.value.includes("24cm")) {
      base += 320000;
    }
  }
  return base;
});

const handleModalAdd = () => {
  if (!selectedProduct.value) return;
  emit("addToCart", {
    product: selectedProduct.value,
    quantity: 1,
    selectedCakeSize: selectedProduct.value.category === "banh-kem" ? localSize.value : undefined,
    customMessage: localMessage.value.trim() || undefined,
  });
  triggerToast(`Đã thêm "${selectedProduct.value.vietnameseName}" vào giỏ bánh!`);
  selectedProduct.value = null;
};
</script>

<style scoped>
.x-scroll-container {
  scrollbar-width: none;
}
.x-scroll-container::-webkit-scrollbar {
  display: none;
}
.product-item-card:hover {
  border-color: var(--gold) !important;
  box-shadow: 0 10px 30px rgba(122, 12, 30, 0.1) !important;
}
.product-item-card:hover .item-card-img {
  transform: scale(1.05);
}
.product-item-card:hover .card-hover-layer {
  opacity: 1 !important;
}
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.text-wrap-pretty {
  text-wrap: pretty;
}
.btn-outline-burgundy {
  color: var(--burgundy);
  border-color: var(--burgundy);
}
.btn-outline-burgundy:hover {
  background-color: var(--burgundy);
  color: var(--cream) !important;
}
</style>
