<template>
  <div v-if="isOpen">
    <!-- Backdrop -->
    <div
      class="position-fixed bg-black bg-opacity-70 backdrop-blur-xs w-100 h-100 cursor-pointer pointer-events-auto"
      style="z-index: 1040; top: 0; left: 0;"
      @click="$emit('close')"
    ></div>

    <!-- Sliding drawer -->
    <div
      class="position-fixed top-0 end-0 h-100 bg-cream border-start border-gold shadow-2xl d-flex flex-column justify-content-between font-sans pointer-events-auto h-slide-drawer"
      style="z-index: 1041; width: 100%; max-width: 440px;"
      id="cart-drawer-panel"
    >
      <!-- Header -->
      <div class="bg-burgundy text-cream p-4 border-bottom border-gold d-flex align-items-center justify-content-between">
        <div class="d-flex align-items-center gap-2">
          <TicketCheck class="w-5 h-5 text-gold animate-bounce" />
          <h3 class="font-serif fw-bold text-gold h5 mb-0" style="letter-spacing: 0.05em;">Giỏ Hàng Của Bạn</h3>
        </div>
        <button
          @click="$emit('close')"
          class="text-cream bg-transparent border-0 hover-gold cursor-pointer p-1 rounded-circle hover-bg-dark"
          id="close-cart-btn"
        >
          ✕
        </button>
      </div>

      <!-- Content Drawer Items -->
      <div class="flex-grow-1 overflow-auto p-4 d-flex flex-column gap-3">
        <div v-if="cartItems.length === 0" class="h-100 d-flex flex-column align-items-center justify-content-center py-5 text-center gap-3">
          <div class="rounded-circle d-flex align-items-center justify-content-center border border-gold-light bg-cream-deep text-gold" style="width: 56px; height: 56px;">
            🗑
          </div>
          <h4 class="font-serif fw-bold text-burgundy h5 mb-0">Giỏ bánh đang trống rỗng</h4>
          <p class="text-xs text-muted max-w-xs leading-relaxed mb-0">
            Hương vị sô-cô-la, dâu tây Đà Lạt tươi và ngàn lớp sừng bò giòn rụm thơm lừng đang chờ đón bạn khám phá. Hãy thêm các mẻ nướng mới nhất vào giỏ nhé!
          </p>
          <button
            @click="$emit('close')"
            class="btn btn-luxury text-[11px] font-sans fw-bold px-4 py-2 bg-burgundy text-cream rounded-pill text-uppercase border-gold-light"
          >
            VỀ TRANG THỰC ĐƠN
          </button>
        </div>

        <div v-else class="d-flex flex-column gap-3">
          <div
            v-for="(item, index) in cartItems"
            :key="'cart-item-' + index"
            class="bg-cream-deep p-3 rounded-3 border border-gold-light d-flex gap-3 position-relative hover-border duration-300"
            :id="`cart-row-${index}`"
          >
            <!-- Image Thumbnail -->
            <img
              :src="item.product.image"
              :alt="item.product.vietnameseName"
              class="object-fit-cover rounded border border-gold-light flex-shrink-0"
              style="width: 64px; height: 64px;"
            />

            <!-- Detail Info -->
            <div class="flex-grow-1 min-w-0 d-flex flex-column gap-1">
              <h4 class="font-serif fw-bold text-xs text-burgundy text-truncate mb-0" style="max-width: 190px;" :title="item.product.vietnameseName">
                {{ item.product.vietnameseName }}
              </h4>

              <!-- Customized text descriptions -->
              <div v-if="item.selectedCakeSize || item.customMessage" class="bg-cream p-2 rounded text-[10px] text-muted font-sans d-flex flex-column gap-1 border border-gold-light">
                <p v-if="item.selectedCakeSize" class="mb-0 leading-none text-burgundy fw-bold">
                  • Quy cách: {{ item.selectedCakeSize }}
                </p>
                <p v-if="item.customMessage" class="mb-0 leading-none font-serif text-dark fst-italic d-flex align-items-start gap-1 text-xs">
                  <MessageSquareQuote class="w-2.5 h-2.5 text-gold flex-shrink-0 mt-0.5" />
                  <span>"{{ item.customMessage }}"</span>
                </p>
              </div>

              <!-- Price Calculations & Modifier controls -->
              <div class="d-flex align-items-center justify-content-between pt-1 mt-auto">
                <span class="font-serif text-xs fw-bold text-burgundy">
                  {{ getItemTotalCost(item).toLocaleString("vi-VN") }} đ
                </span>

                <div class="d-flex align-items-center border border-gold border-opacity-35 rounded-pill h-7 bg-white p-0.5" style="height: 28px;">
                  <button
                    @click="handleDecreaseQty(item, index)"
                    class="btn btn-link border-0 text-burgundy hover-bg-cream rounded-circle p-0 d-flex align-items-center justify-content-center cursor-pointer font-bold text-xs"
                    style="width: 22px; height: 22px; text-decoration: none;"
                    :id="`minus-qty-${index}`"
                  >
                    <Minus class="w-2.5 h-2.5" />
                  </button>
                  <span class="px-1 text-[11px] font-sans fw-bold text-burgundy min-w-[18px] text-center select-none">
                    {{ item.quantity }}
                  </span>
                  <button
                    @click="$emit('updateQuantity', index, item.quantity + 1)"
                    class="btn btn-link border-0 text-burgundy hover-bg-cream rounded-circle p-0 d-flex align-items-center justify-content-center cursor-pointer font-bold text-xs"
                    style="width: 22px; height: 22px; text-decoration: none;"
                    :id="`plus-qty-${index}`"
                  >
                    <Plus class="w-2.5 h-2.5" />
                  </button>
                </div>
              </div>
            </div>

            <!-- Remove Button inside row -->
            <button
              @click="$emit('removeItem', index)"
              class="btn btn-link self-start p-1 text-muted hover-burgundy border-0 p-0 text-decoration-none cursor-pointer"
              title="Bỏ món"
              :id="`remove-item-${index}`"
            >
              <Trash2 class="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      <!-- Calculations & Checkout Trigger -->
      <div v-if="cartItems.length > 0" class="bg-cream-deep border-top border-gold p-4 d-flex flex-column gap-3">
        
        <!-- Coupon Code section -->
        <div class="d-flex flex-column gap-1">
          <div class="text-[10px] font-sans fw-bold text-burgundy text-uppercase tracking-wider d-flex justify-content-between">
            <span>Áp dụng Mã Voucher (Ưu đãi đặc thù)</span>
            <span class="text-gold font-normal">Mẹo: Thử GIVRAL1950</span>
          </div>
          <div class="input-group" style="height: 32px;">
            <input
              type="text"
              placeholder="Mã giảm giá (GIVRAL1950)"
              v-model="couponCode"
              class="form-control text-xs font-sans border-gold-light bg-white"
              style="font-size: 11px; height: 32px; border-top-left-radius: 4px; border-bottom-left-radius: 4px;"
            />
            <button
              @click="handleApplyCoupon"
              class="btn bg-burgundy hover:bg-opacity-90 text-white text-[10px] font-sans font-medium uppercase tracking-wide border-0 d-flex align-items-center justify-content-center cursor-pointer"
              style="padding: 0 16px; height: 32px; border-top-right-radius: 4px; border-bottom-right-radius: 4px; font-weight: 500;"
            >
              ÁP DỤNG
            </button>
          </div>
          <p v-if="couponMessage" class="text-[10px] font-sans fw-bold mb-0 mt-1" :class="couponMessage.includes('thành công') ? 'text-success' : 'text-danger'">
            {{ couponMessage }}
          </p>
        </div>

        <!-- Sub-totals summaries -->
        <div class="border-top border-gold-light pt-3 d-flex flex-column gap-2 text-xs font-sans text-muted">
          <div class="d-flex justify-content-between">
            <span>Tổng đơn hàng:</span>
            <span class="font-serif fw-bold text-dark">{{ subtotal.toLocaleString("vi-VN") }} đ</span>
          </div>
          <div v-if="appliedDiscount > 0" class="d-flex justify-content-between text-success fw-semibold">
            <span>Khấu trừ voucher (Vàng -{{ appliedDiscount }}%):</span>
            <span class="font-serif fw-bold">-{{ couponDiscount.toLocaleString("vi-VN") }} đ</span>
          </div>
          <div class="d-flex justify-content-between">
            <span class="d-flex align-items-center gap-1">
              Phí vận chuyển tốc hành:
              <HelpCircle class="w-3.5 h-3.5 text-muted cursor-help" title="Freeship cho hóa đơn từ 500.000đ" />
            </span>
            <span class="font-serif fw-bold text-dark">
              {{ shippingFee === 0 ? "FREESHIP" : `${shippingFee.toLocaleString("vi-VN")} đ` }}
            </span>
          </div>

          <hr class="border-gold border-opacity-10 my-1" />

          <div class="d-flex justify-content-between text-burgundy font-sans fw-black py-1 align-items-center">
            <span class="fw-extrabold" style="font-size: 11px; letter-spacing: 0.05em;">THÀNH TIỀN TOÀN ĐƠN:</span>
            <span class="font-serif fw-bold text-base bg-burgundy bg-opacity-10 px-3 py-1 text-burgundy rounded">
              {{ finalTotal.toLocaleString("vi-VN") }} đ
            </span>
          </div>
        </div>

        <div class="d-flex flex-column gap-2">
          <button
            @click="handleCheckoutClick"
            class="btn bg-burgundy hover:bg-burgundy-dark text-white w-100 py-2.5 text-xs font-sans font-semibold uppercase d-flex align-items-center justify-content-center gap-2 cursor-pointer shadow-sm border border-gold border-opacity-30"
            style="letter-spacing: 0.08em; border-radius: 4px;"
            id="cart-checkout-btn"
          >
            <Check class="w-3.5 h-3.5 text-gold-light" />
            <span>LÊN ĐƠN GIAO NGAY</span>
          </button>

          <div class="d-flex align-items-center justify-content-center gap-1.5 text-[9px] text-muted bg-white border border-gold-light py-1.5 px-2 rounded-2">
            <ShieldCheck class="w-3.5 h-3.5 text-gold-dark" />
            <span>Chúng tôi cam kết sản phẩm tươi ngon mới nướng 100% trong sạch!</span>
          </div>
        </div>

      </div>

    </div>
  </div>
</template>

<script setup>
import { ref, computed } from "vue";
import { Trash2, Plus, Minus, TicketCheck, MessageSquareQuote, Check, HelpCircle, ShieldCheck } from "lucide-vue-next";

const props = defineProps({
  isOpen: {
    type: Boolean,
    required: true,
  },
  cartItems: {
    type: Array,
    required: true,
  }
});

const emit = defineEmits(["close", "removeItem", "updateQuantity", "clearCart", "receiptTrigger"]);

const couponCode = ref("");
const appliedDiscount = ref(0);
const couponMessage = ref(null);

const getItemTotalCost = (item) => {
  let p = item.product.price;
  if (item.selectedCakeSize) {
    if (item.selectedCakeSize.includes("20cm") || item.selectedCakeSize.includes("20")) {
      p += 150000;
    } else if (item.selectedCakeSize.includes("24cm") || item.selectedCakeSize.includes("24")) {
      p += 320000;
    }
  }
  return p * item.quantity;
};

const handleDecreaseQty = (item, index) => {
  if (item.quantity > 1) {
    emit("updateQuantity", index, item.quantity - 1);
  } else {
    emit("removeItem", index);
  }
};

const subtotal = computed(() => {
  return props.cartItems.reduce((acc, item) => acc + getItemTotalCost(item), 0);
});

const handleApplyCoupon = () => {
  const code = couponCode.value.toUpperCase().trim();
  if (code === "GIVRAL1950") {
    appliedDiscount.value = 15;
    couponMessage.value = "Áp dụng thành công mã GIVRAL1950 - Cực phẩm giảm 15%!";
  } else if (code === "DONGHU") {
    appliedDiscount.value = 10;
    couponMessage.value = "Áp dụng mã DONGHU - Nhận giảm giá 10%!";
  } else {
    appliedDiscount.value = 0;
    couponMessage.value = "Hệ thống không tìm thấy mã voucher này. Vui lòng thử lại!";
  }
  setTimeout(() => {
    couponMessage.value = null;
  }, 4000);
};

const couponDiscount = computed(() => {
  return Math.round(subtotal.value * (appliedDiscount.value / 100));
});

const shippingFee = computed(() => {
  return subtotal.value > 500000 ? 0 : 35000;
});

const finalTotal = computed(() => {
  return subtotal.value - couponDiscount.value + shippingFee.value;
});

const handleCheckoutClick = () => {
  const discountCodeToPass = appliedDiscount.value > 0 ? couponCode.value : "";
  emit("receiptTrigger", finalTotal.value, props.cartItems, discountCodeToPass);
  emit("close");
  emit("clearCart");
};
</script>

<style scoped>
.hover-gold:hover {
  color: var(--gold) !important;
}
.hover-bg-dark:hover {
  background-color: var(--burgundy-dark);
}
.x-scroll-container::-webkit-scrollbar {
  display: none;
}
.h-slide-drawer {
  animation: slideIn 0.35s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}
@keyframes slideIn {
  from { transform: translateX(100%); }
  to { transform: translateX(0); }
}
</style>
