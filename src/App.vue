<template>
  <div class="min-h-screen bg-cream text-dark d-flex flex-column position-relative overflow-hidden luxury-overlay">
    
    <!-- Dynamic Header -->
    <Header
      :cartCount="cartTotalQty"
      :searchQuery="searchQuery"
      :activeCategory="activeCategory"
      :currentView="currentView"
      @cartClick="currentView = 'cart'"
      @orderClick="isDesignerOpen = true"
      @navigate="handleNavigation"
      @update:searchQuery="handleSearchQueryUpdate"
      @update:activeCategory="handleActiveCategoryUpdate"
    />

    <!-- Main Flow Layout -->
    <main class="flex-grow-1">
      <transition name="fade" mode="out-in">
        <!-- 1. HOME VIEW -->
        <div v-if="currentView === 'home'" key="home">
          <!-- Hero Carousel -->
          <HeroCarousel @learnMoreClick="handleLearnMore" />

          <!-- Highlight/Feature Strip Band -->
          <FeatureStrip />

          <!-- Product Spotlight -->
          <ProductSpotlight :onAddToCart="handleAddToCart" />

          <!-- Sorter Catalog Grid -->
          <ProductGrid
            :searchQuery="searchQuery"
            :activeCategory="activeCategory"
            @update:searchQuery="val => searchQuery = val"
            @update:activeCategory="val => activeCategory = val"
            @addToCart="handleAddToCart"
            @view-product="handleViewProduct"
          />
        </div>

        <!-- 2. PRODUCT DETAIL VIEW -->
        <div v-else-if="currentView === 'product-detail'" key="product-detail">
          <ProductDetail 
            v-if="selectedProductObj"
            :product="selectedProductObj"
            @back="currentView = 'home'"
            @addToCart="handleAddToCart"
          />
        </div>

        <!-- 3. DETAILED CART & CHECKOUT CALCULATOR VIEW -->
        <div v-else-if="currentView === 'cart'" key="cart">
          <DetailedCart 
            :cartItems="cart"
            @removeItem="handleRemoveFromCart"
            @clearCart="cart = []"
            @updateQuantity="handleUpdateQuantity"
            @receiptTrigger="handleBillingReceipt"
            @go-home="currentView = 'home'"
          />
        </div>

        <!-- 4. ABOUT US LEGACY VIEW -->
        <div v-else-if="currentView === 'about'" key="about">
          <AboutUs />
        </div>

        <!-- 5. NEWS INSIGHTS VIEW -->
        <div v-else-if="currentView === 'news'" key="news">
          <NewsFeed />
        </div>

        <!-- 6. CONTACT & BOUTIQUE MAPS VIEW -->
        <div v-else-if="currentView === 'contact'" key="contact">
          <ContactBoutique />
        </div>
      </transition>
    </main>

    <!-- Footer Content -->
    <Footer />

    <!-- Custom Cake Architect Studio Modal -->
    <CustomCakeDesigner
      :isOpen="isDesignerOpen"
      @close="isDesignerOpen = false"
      @addToCart="handleAddToCart"
      @orderSuccess="triggerGlobalToast"
    />

    <!-- Shopping Cart Slider Panel -->
    <CartDrawer
      :isOpen="isCartOpen"
      :cartItems="cart"
      @close="isCartOpen = false"
      @removeItem="handleRemoveFromCart"
      @updateQuantity="handleUpdateQuantity"
      @clearCart="cart = []"
      @receiptTrigger="calculateReceipt"
    />

    <!-- Floating Support Chat contacts -->
    <FloatingSidebar />

    <!-- Royal Receipt Ticket Modal Popup -->
    <div 
      v-if="activeReceipt"
      class="modal show d-block position-fixed w-100 h-100 bg-black bg-opacity-75 d-flex align-items-center justify-content-center p-3"
      style="z-index: 1100; top: 0; left: 0;"
    >
      <div class="modal-dialog modal-dialog-centered w-100" style="max-width: 500px;">
        <div class="modal-content bg-cream border border-gold p-4 position-relative shadow-2xl rounded-4 overflow-auto max-h-90">
          <button
            @click="activeReceipt = null"
            class="position-absolute btn-close end-0 top-0 mt-3 me-3 bg-transparent border-0 text-muted hover-burgundy cursor-pointer"
          >
            ✕
          </button>

          <!-- Flourish Royal Ticket Layout -->
          <div class="d-flex flex-column gap-4 text-center mt-2">
            
            <!-- Seal stamp -->
            <div class="d-flex flex-column align-items-center gap-1.5">
              <div class="rounded-circle border border-gold d-flex align-items-center justify-content-center bg-burgundy shadow" style="width: 56px; height: 56px;">
                <Award class="w-8 h-8 text-gold animate-pulse" />
              </div>
              <span class="font-fuggles text-burgundy fw-bold display-5 mb-0" style="line-height: 1;">
                Givral Since 1950
              </span>
              <span class="text-gold font-sans uppercase fw-extrabold" style="font-size: 8px; letter-spacing: 0.2em;">
                Hóa Đơn Mẻ Nướng Hoàng Gia
              </span>
            </div>

            <!-- Success message -->
            <div class="alert alert-success d-flex flex-column align-items-center p-3 text-center gap-1.5 mb-0">
              <div class="d-flex align-items-center gap-2 text-success fw-bold text-xs">
                <CheckCircle2 class="w-4.5 h-4.5" />
                <span>Lên Đơn Thành Công!</span>
              </div>
              <p class="text-xs text-muted mb-0 leading-normal max-w-sm text-wrap-pretty">
                Mã lò nướng số <strong class="text-dark text-decoration-underline">{{ activeReceipt.orderSeq }}</strong> đã được thêu dệt. Nghệ nhân Givral bắt đầu gia nhiệt lò nướng và nặn hoa nổi socola cho mẻ bánh của Quý Khách.
              </p>
            </div>

            <!-- Receipt Tables coordinates specs -->
            <div class="border-top border-bottom border-gold border-opacity-35 py-3 d-flex flex-column gap-3 text-start text-xs bg-cream-deep p-3 rounded-3" style="font-size: 11px;">
              <div class="d-flex flex-column gap-1 border-bottom border-gold border-opacity-15 pb-2">
                <div class="d-flex justify-content-between">
                  <span class="text-muted">Trạng thái lò bánh:</span>
                  <span class="fw-bold text-gold uppercase">● ĐANG CHẾ BIẾN MỚI 100%</span>
                </div>
                <div class="d-flex justify-content-between">
                  <span class="text-muted">Thời gian tạo tác:</span>
                  <span class="text-dark fw-medium">{{ activeReceipt.checkoutTime }}</span>
                </div>
                <div class="d-flex justify-content-between">
                  <span class="text-muted">Thời gian giao bánh:</span>
                  <span class="text-burgundy fw-bold fst-italic">Hỏa tốc trong 4 giờ hôm nay</span>
                </div>
              </div>

              <!-- Itemized Lists -->
              <div class="d-flex flex-column gap-2 text-dark">
                <h5 class="fw-bold text-burgundy text-uppercase mb-1" style="font-size: 10px; letter-spacing: 0.05em;">
                  Chi tiết hàng đặt nướng:
                </h5>
                <div class="d-flex flex-column gap-2 overflow-auto" style="max-height: 180px;">
                  <div 
                    v-for="(item, idx) in activeReceipt.items" 
                    :key="idx" 
                    class="bg-white p-2.5 rounded border border-gold-light d-flex justify-content-between align-items-start"
                  >
                    <div class="d-flex flex-column gap-1">
                      <span class="fw-bold text-burgundy">{{ item.product.vietnameseName }}</span>
                      <span class="text-muted" style="font-size: 9px;">
                        SL: {{ item.quantity }} x {{ getReceiptItemPrice(item).toLocaleString("vi-VN") }}đ
                      </span>
                      <span v-if="item.selectedCakeSize" class="badge bg-gold bg-opacity-10 text-gold-dark font-sans text-uppercase text-[8px] max-w-fit">
                        Khuôn: {{ item.selectedCakeSize }}
                      </span>
                      <span v-if="item.customMessage" class="font-serif fst-italic text-muted block ps-1 border-start border-gold">
                        "Viết chữ: {{ item.customMessage }}"
                      </span>
                    </div>
                    <span class="fw-bold text-dark font-serif text-nowrap">
                      {{ (getReceiptItemPrice(item) * item.quantity).toLocaleString("vi-VN") }} đ
                    </span>
                  </div>
                </div>
              </div>

              <!-- Pricing Summaries inside receipt -->
              <div class="border-top border-gold border-opacity-15 pt-2 d-flex flex-column gap-1.5">
                <div class="d-flex justify-content-between">
                  <span class="text-muted">Hóa đơn mộc mạc:</span>
                  <span class="text-dark fw-semibold">{{ activeReceipt.subtotal.toLocaleString("vi-VN") }} đ</span>
                </div>
                <div v-if="activeReceipt.discount > 0" class="d-flex justify-content-between text-success fw-bold">
                  <span>Khấu trừ voucher ưu đãi:</span>
                  <span>-{{ activeReceipt.discount.toLocaleString("vi-VN") }} đ</span>
                </div>
                <div class="d-flex justify-content-between">
                  <span class="text-muted">Khấu trừ vận chuyển:</span>
                  <span class="text-success fw-bold">MIỄN PHÍ VẬN CHUYỂN</span>
                </div>
                <hr class="border-gold border-opacity-10 my-1" />
                <div class="d-flex justify-content-between text-burgundy fw-bold align-items-center">
                  <span>TỔNG GIÁ TRỊ TOÀN ĐƠN:</span>
                  <span class="bg-burgundy text-cream px-3 py-1 rounded font-serif fw-bold text-sm">
                    {{ activeReceipt.totalCost.toLocaleString("vi-VN") }} đ
                  </span>
                </div>
              </div>

            </div>

            <!-- Print button & Close -->
            <div class="d-flex gap-2 justify-content-center">
              <button
                @click="printReceipt"
                class="btn btn-outline border-gold text-gold-dark text-xs font-sans fw-bold rounded-pill d-flex align-items-center gap-1 px-4 py-2 cursor-pointer"
              >
                <Printer class="w-3.5 h-3.5" />
                <span>In Hóa Đơn Lò Nướng</span>
              </button>
              
              <button
                @click="activeReceipt = null"
                class="btn btn-luxury text-xs px-4 py-2 rounded-pill font-sans fw-bold text-uppercase cursor-pointer"
              >
                HOÀN TẤT, XIN CẢM ƠN!
              </button>
            </div>

            <p class="text-[9px] text-muted mb-0 d-flex justify-content-center align-items-center gap-1.5" style="font-size: 9px; opacity: 0.65;">
              <span>Trực thuộc Givral Since 1950. Trải nghiệm vui vẻ cùng mái ấm gia đình!</span>
            </p>

          </div>

        </div>
      </div>
    </div>

    <!-- Global Floating Action Alert Banner Status -->
    <div 
      v-if="globalToast"
      class="position-fixed bg-burgundy text-cream border border-gold px-4 py-3 rounded-pill shadow-2xl d-flex align-items-center gap-2 global-floating-alert"
      style="top: 100px; left: 50%; transform: translateX(-50%); z-index: 2000; font-size: 12px;"
    >
      <Sparkles class="w-4 h-4 text-gold" />
      <span class="fw-bold tracking-widest">{{ globalToast }}</span>
    </div>

  </div>
</template>

<script setup>
import { ref, computed, onMounted } from "vue";
import { Award, CheckCircle2, Printer, Sparkles } from "lucide-vue-next";

import { PRODUCTS } from "./data";

import Header from "./components/Header.vue";
import HeroCarousel from "./components/HeroCarousel.vue";
import FeatureStrip from "./components/FeatureStrip.vue";
import ProductSpotlight from "./components/ProductSpotlight.vue";
import ProductGrid from "./components/ProductGrid.vue";
import CustomCakeDesigner from "./components/CustomCakeDesigner.vue";
import CartDrawer from "./components/CartDrawer.vue";
import FloatingSidebar from "./components/FloatingSidebar.vue";
import Footer from "./components/Footer.vue";

// Multi-page subviews import
import ProductDetail from "./components/ProductDetail.vue";
import AboutUs from "./components/AboutUs.vue";
import NewsFeed from "./components/NewsFeed.vue";
import ContactBoutique from "./components/ContactBoutique.vue";
import DetailedCart from "./components/DetailedCart.vue";

const currentView = ref("home"); // 'home' | 'product-detail' | 'cart' | 'about' | 'news' | 'contact'
const selectedProductId = ref(null);

const searchQuery = ref("");
const activeCategory = ref("all");
const cart = ref([]);
const isCartOpen = ref(false);
const isDesignerOpen = ref(false);
const globalToast = ref(null);
const activeReceipt = ref(null);

const cartTotalQty = computed(() => {
  return cart.value.reduce((sum, item) => sum + item.quantity, 0);
});

const selectedProductObj = computed(() => {
  return PRODUCTS.find(p => p.id === selectedProductId.value);
});

const triggerGlobalToast = (message) => {
  globalToast.value = message;
  setTimeout(() => {
    globalToast.value = null;
  }, 4500);
};

const handleLearnMore = (cat) => {
  activeCategory.value = cat;
  currentView.value = "home";
  setTimeout(() => {
    const element = document.getElementById("catalog-section");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  }, 100);
};

const handleViewProduct = (productId) => {
  selectedProductId.value = productId;
  currentView.value = "product-detail";
  window.scrollTo({ top: 0, behavior: "smooth" });
};

const handleNavigation = (view) => {
  currentView.value = view;
  window.scrollTo({ top: 0, behavior: "smooth" });
};

const handleSearchQueryUpdate = (val) => {
  searchQuery.value = val;
  currentView.value = "home";
};

const handleActiveCategoryUpdate = (val) => {
  activeCategory.value = val;
  currentView.value = "home";
};

const handleAddToCart = (newCartItem) => {
  const existingIdx = cart.value.findIndex(
    (item) =>
      item.product.id === newCartItem.product.id &&
      item.selectedCakeSize === newCartItem.selectedCakeSize &&
      item.customMessage === newCartItem.customMessage
  );

  if (existingIdx > -1) {
    cart.value[existingIdx].quantity += newCartItem.quantity;
  } else {
    cart.value.push(newCartItem);
  }

  triggerGlobalToast(`Đã thêm "${newCartItem.product.vietnameseName}" vào giỏ hàng thành công!`);
};

const handleRemoveFromCart = (index) => {
  cart.value = cart.value.filter((_, i) => i !== index);
  triggerGlobalToast("Đã loại bỏ món bánh khỏi giỏ hàng.");
};

const handleUpdateQuantity = (index, quantity) => {
  cart.value[index].quantity = quantity;
};

const getReceiptItemPrice = (item) => {
  let p = item.product.price;
  if (item.selectedCakeSize) {
    if (item.selectedCakeSize.includes("20cm") || item.selectedCakeSize.includes("20")) {
      p += 150000;
    } else if (item.selectedCakeSize.includes("24cm") || item.selectedCakeSize.includes("24")) {
      p += 320000;
    }
  }
  return p;
};

const calculateReceipt = (finalCost, items, codeUsed) => {
  const sub = items.reduce((acc, current) => {
    return acc + getReceiptItemPrice(current) * current.quantity;
  }, 0);

  const discountValue = codeUsed ? Math.round(sub * 0.15) : 0;

  activeReceipt.value = {
    orderSeq: `GV-1950-${Math.floor(100000 + Math.random() * 900000)}`,
    items: [...items],
    subtotal: sub,
    discount: discountValue,
    totalCost: finalCost,
    promoCode: codeUsed,
    checkoutTime: new Date().toLocaleString("vi-VN"),
  };
};

const handleBillingReceipt = (finalCost, items, codeUsed) => {
  calculateReceipt(finalCost, items, codeUsed);
  cart.value = [];
};

const printReceipt = () => {
  window.print();
};

onMounted(() => {
  // Pre-populate with croissant for immediate high fidelity setup
  const freshCroissant = PRODUCTS.find((p) => p.id === "p-5");
  if (freshCroissant) {
    cart.value.push({
      product: freshCroissant,
      quantity: 2,
    });
  }
});
</script>

<style scoped>
.global-floating-alert {
  animation: slideDownIn 0.35s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}
@keyframes slideDownIn {
  from { top: 60px; opacity: 0; }
  to { top: 100px; opacity: 1; }
}
</style>
