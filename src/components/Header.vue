<template>
  <header class="w-100 sticky-top shadow-sm z-3">
    <!-- 1. Main Cream Header -->
    <div class="bg-cream border-bottom border-gold-light py-2 py-md-3 px-3 px-md-5">
      <div class="container-xl d-flex flex-column flex-md-row align-items-center justify-content-between gap-3">
        
        <!-- Left-aligned Givral Logo -->
        <div class="d-flex align-items-center justify-content-between w-100 w-md-auto">
          <button @click="$emit('navigate', 'home')" class="d-flex flex-column align-items-start text-decoration-none group bg-transparent border-0 text-start cursor-pointer p-0">
            <span class="font-fuggles display-4 text-burgundy font-semibold tracking-wide lh-1 select-none text-shadow-sm transition-colors">
              Givral
            </span>
            <span class="font-sans text-[10px] text-gold font-bold tracking-widest mt-1 select-none uppercase">
              SINCE 1950 • DI SẢN BÁNH PHÁP
            </span>
          </button>
          
          <!-- Mobile Hamburger menu & Cart -->
          <div class="d-flex align-items-center gap-2 d-md-none">
            <button 
              @click="$emit('navigate', 'cart')" 
              class="position-relative p-2 text-burgundy bg-transparent border-0 cursor-pointer"
              id="mobile-cart-btn"
            >
              <ShoppingBag class="w-6 h-6" />
              <span v-if="cartCount > 0" class="position-absolute top-0 start-50 translate-middle bg-burgundy-light text-cream font-sans rounded-circle d-flex align-items-center justify-content-center border border-white font-bold" style="font-size: 10px; width: 20px; height: 20px;">
                {{ cartCount }}
              </span>
            </button>
            <button 
              @click="mobileMenuOpen = !mobileMenuOpen"
              class="p-2 text-burgundy bg-transparent border-0 cursor-pointer"
              id="mobile-menu-btn"
            >
              <X v-if="mobileMenuOpen" class="w-6 h-6" />
              <Menu v-else class="w-6 h-6" />
            </button>
          </div>
        </div>

        <!-- Central Search Bar -->
        <div class="w-100 max-w-md position-relative" style="max-width: 450px;">
          <div class="position-relative d-flex align-items-center">
            <input
              type="text"
              placeholder="Tìm kiếm tuyệt tác bánh kem, croissant, trà chiều..."
              :value="searchQuery"
              @input="$emit('update:searchQuery', $event.target.value)"
              class="form-control rounded-pill bg-cream-deep border-gold-light font-sans text-xs px-4 py-2"
              style="padding-right: 40px;"
            />
            <Search class="position-absolute end-0 me-3 w-4 h-4 text-burgundy" />
          </div>
          <button 
            v-if="searchQuery"
            @click="$emit('update:searchQuery', '')"
            class="position-absolute end-0 me-5 top-50 translate-middle-y bg-transparent border-0 text-muted font-sans font-medium text-xs cursor-pointer"
            style="right: 15px !important;"
          >
            Xóa
          </button>
        </div>

        <!-- Right-aligned Actions -->
        <div class="d-none d-md-flex align-items-center gap-4">
          <!-- Country/Language Dropdown -->
          <div class="position-relative">
            <button 
              @click="showLanguageDropdown = !showLanguageDropdown"
              class="d-flex align-items-center gap-2 text-xs text-burgundy bg-transparent border-0 font-sans font-semibold tracking-wider cursor-pointer"
              id="language-selector"
            >
              <Globe class="w-3.5 h-3.5" />
              <span>VIỆT NAM</span>
              <ChevronDown class="w-3 h-3" />
            </button>
            
            <div 
              v-if="showLanguageDropdown"
              class="position-absolute end-0 mt-2 bg-cream border border-gold-light rounded shadow-lg p-1"
              style="width: 130px; z-index: 100;"
            >
              <button class="w-100 text-start px-3 py-2 text-xs font-sans font-medium text-burgundy bg-transparent border-0 cursor-pointer hover:bg-cream-deep d-flex align-items-center gap-2">
                <span class="d-inline-block border text-center" style="width: 16px; height: 12px; background-color: #da251d; position: relative;">
                  <span class="position-absolute m-auto bg-warning rounded-circle" style="width: 4px; height: 4px; top: 0; bottom: 0; left: 0; right: 0;"></span>
                </span>
                Tiếng Việt
              </button>
              <button class="w-100 text-start px-3 py-2 text-xs font-sans font-medium text-muted bg-transparent border-0 cursor-pointer hover:bg-cream-deep d-flex align-items-center gap-2">
                <span class="d-inline-block border d-flex" style="width: 16px; height: 12px;">
                  <span class="bg-primary h-100" style="width: 33%"></span>
                  <span class="bg-white h-100" style="width: 33%"></span>
                  <span class="bg-danger h-100" style="width: 34%"></span>
                </span>
                Français
              </button>
            </div>
          </div>

          <!-- Account Icon -->
          <button class="p-2 text-burgundy bg-transparent border-0 rounded-circle cursor-pointer hover:bg-cream-deep transition position-relative group" id="account-btn">
            <User class="w-5 h-5" />
          </button>

          <!-- Shopping Cart Trigger -->
          <button 
            @click="$emit('cartClick')"
            class="p-2 text-burgundy bg-transparent border-0 rounded-circle cursor-pointer hover:bg-cream-deep transition position-relative group"
            id="desktop-cart-btn"
          >
            <ShoppingBag class="w-5 h-5" />
            <span v-if="cartCount > 0" class="position-absolute top-0 start-50 translate-middle bg-burgundy-light text-cream font-sans rounded-circle d-flex align-items-center justify-content-center border border-white font-bold" style="font-size: 9px; width: 18px; height: 18px;">
              {{ cartCount }}
            </span>
          </button>

          <!-- "Đặt bánh" red button styled as requested (sleek luxury French design) -->
          <button
            @click="$emit('orderClick')"
            class="btn bg-burgundy hover:bg-burgundy-dark text-cream border border-gold border-opacity-30 d-flex align-items-center gap-1.5 px-3 py-1.5 rounded shadow-sm transition-all duration-300 cursor-pointer font-sans"
            id="order-floating-btn"
            style="letter-spacing: 0.06em; font-size: 11px; font-weight: 500; border-radius: 4px; text-transform: uppercase;"
          >
            <Cake class="w-3.5 h-3.5 text-gold-light" />
            <span>Đặt bánh</span>
          </button>
        </div>

      </div>
    </div>

    <!-- 2. Secondary Menu (Burgundy Red Base) -->
    <nav class="bg-burgundy border-bottom border-gold text-cream shadow-sm d-none d-md-block">
      <div class="container-xl py-2 px-4">
        <div class="d-flex align-items-center justify-content-center gap-5 text-uppercase font-sans font-semibold tracking-wider" style="font-size: 11px;">
          <button
            v-for="link in navigationLinks"
            :key="link.name"
            @click="handleMenuClick(link)"
            class="bg-transparent border-0 text-cream py-1 px-2 cursor-pointer hover:text-gold transition text-decoration-none"
            :class="{ 'text-gold font-bold border-bottom border-gold': currentView === link.view }"
            :id="`nav-link-${link.view}`"
          >
            {{ link.name }}
          </button>
        </div>
      </div>
    </nav>

    <!-- Mobile Menu Open Drawer -->
    <div 
      v-if="mobileMenuOpen" 
      class="position-fixed w-100 h-100 bg-black opacity-50 d-md-none" 
      style="top: 110px; z-index: 10;"
      @click="mobileMenuOpen = false"
    ></div>

    <div
      v-if="mobileMenuOpen"
      class="position-absolute w-100 bg-burgundy border-bottom border-gold text-cream d-md-none p-3 shadow-lg"
      style="top: 100%; left: 0; z-index: 20;"
    >
      <div class="d-flex flex-column gap-2 font-sans">
        <button
          v-for="link in navigationLinks"
          :key="link.name"
          @click="handleMenuClick(link)"
          class="w-100 text-start py-2.5 px-3 rounded bg-transparent border-0 text-cream hover:text-gold hover:bg-burgundy-dark font-semibold text-xs text-uppercase tracking-wider d-flex align-items-center justify-content-between"
        >
          <span>{{ link.name }}</span>
          <span v-if="currentView === link.view" class="text-gold">★</span>
        </button>
        
        <hr class="border-gold opacity-25 my-2" />
        
        <button
          @click="mobileMenuOpen = false; $emit('orderClick')"
          class="btn bg-burgundy hover:bg-burgundy-dark text-cream border border-gold border-opacity-35 w-100 py-2 d-flex align-items-center justify-content-center gap-1.5 rounded cursor-pointer font-sans text-xs font-semibold uppercase tracking-wider"
          style="border-radius: 4px; font-size: 11px; letter-spacing: 0.06em;"
        >
          <Cake class="w-3.5 h-3.5 text-gold-light" />
          <span>Đặt bánh</span>
        </button>
      </div>
    </div>
  </header>
</template>

<script setup>
import { ref } from "vue";
import { Search, ShoppingBag, User, Globe, ChevronDown, Sparkles, Menu, X, Cake } from "lucide-vue-next";

defineProps({
  cartCount: {
    type: Number,
    required: true,
  },
  searchQuery: {
    type: String,
    required: true,
  },
  activeCategory: {
    type: String,
    required: true,
  },
  currentView: {
    type: String,
    default: "home"
  }
});

const emit = defineEmits(["cartClick", "orderClick", "update:searchQuery", "update:activeCategory", "navigate"]);

const showLanguageDropdown = ref(false);
const mobileMenuOpen = ref(false);

const navigationLinks = [
  { name: "TRANG CHỦ", view: "home" },
  { name: "VỀ GIVRAL", view: "about" },
  { name: "NHẬT KÝ MẺ NƯỚNG", view: "news" },
  { name: "GIỎ HÀNG CHUYÊN SÂU", view: "cart" },
  { name: "LIÊN HỆ BOUTIQUE", view: "contact" },
];

const handleMenuClick = (link) => {
  emit("navigate", link.view);
  mobileMenuOpen.value = false;
  
  if (link.view === 'home' && link.id) {
    emit("update:activeCategory", link.id);
  }
  
  // Smooth scroll to top for standard clean transition
  window.scrollTo({ top: 0, behavior: "smooth" });
};
</script>

<style scoped>
.text-shadow-sm {
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.15);
}
</style>
