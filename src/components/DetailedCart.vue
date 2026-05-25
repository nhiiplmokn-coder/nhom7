<template>
  <div class="py-5 bg-cream">
    <div class="container-xl">
      
      <!-- Cart Header Title -->
      <div class="text-center max-w-xl mx-auto mb-5">
        <div class="px-3 py-1 bg-burgundy rounded-pill text-cream font-sans text-uppercase fw-bold mb-1.5 d-inline-block shadow-sm" style="font-size: 10px; letter-spacing: 0.15em;">
          ★ ATELIER GIVRAL HOÁ ĐƠN ★
        </div>
        <span class="font-fuggles text-gold block leading-none select-none" style="font-size: 3rem; margin-bottom: -5px;">
          votre panier royal
        </span>
        <h1 class="font-serif text-burgundy fw-bold tracking-tight mb-2" style="font-size: 2.8rem;">
          Chi Tiết Giỏ Bánh & Tính Toán Giá Trị
        </h1>
        <p class="font-serif text-xs text-muted fst-italic max-w-sm mx-auto mb-0">
          Hãy cùng rà soát các mẻ bánh đang đợi sấy nhiệt nung lò, áp dụng ưu đãi giảm giá và lên thông tin thời khóa giao nhận hỏa tốc.
        </p>
      </div>

      <!-- Empty Cart Flow -->
      <div v-if="cartItems.length === 0" class="d-flex flex-column align-items-center justify-content-center py-5 text-center gap-3 bg-white rounded-4 border border-gold border-opacity-20 p-5 shadow-sm max-w-md mx-auto">
        <div class="rounded-circle d-flex align-items-center justify-content-center border border-gold bg-cream-deep" style="width: 72px; height: 72px;">
          <ShoppingBag class="w-8 h-8 text-burgundy" />
        </div>
        <div>
          <h3 class="font-serif fw-bold text-burgundy h5">Giỏ Bánh Trống Trải</h3>
          <p class="font-sans text-xs text-muted max-w-xs mb-0">
            Hiện tại chưa có chiếc bánh sừng bò hay ổ kem tươi dâu tây nào được sấy lò nướng của bạn. Hãy quay lại menu để gieo vị ngọt ngào nhé!
          </p>
        </div>
        <button 
          @click="$emit('go-home')"
          class="btn btn-luxury-gold px-4 py-2.5 rounded-pill text-xs font-sans uppercase font-bold cursor-pointer"
        >
          Khám Phá Menu Ngay
        </button>
      </div>

      <!-- Real Cart Flow -->
      <div v-else class="row g-5">
        
        <!-- Left: Cart Items break list -->
        <div class="col-12 col-lg-7 d-flex flex-column gap-3.5">
          <div class="d-flex align-items-center justify-content-between border-bottom border-gold border-opacity-35 pb-2.5">
            <h3 class="font-serif text-burgundy fw-bold mb-0 text-uppercase h5">Mâm hàng đợi sấy nướng</h3>
            <span class="font-sans text-xs text-muted">Có {{ cartItems.length }} hạng mục bánh</span>
          </div>

          <div 
            v-for="(item, idx) in cartItems" 
            :key="idx"
            class="bg-white p-3.5 rounded-4 border border-gold-light d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center gap-3.5 shadow-xs transition hover:border-gold position-relative"
          >
            <!-- Product detail banner -->
            <div class="d-flex align-items-center gap-3 flex-grow-1">
              <div class="rounded-3 overflow-hidden bg-cream-deep border border-gold-light" style="width: 76px; height: 76px;">
                <img :src="item.product.image" :alt="item.product.vietnameseName" class="w-100 h-100 object-fit-cover" />
              </div>
              <div class="d-flex flex-column gap-1 max-w-md text-nowrap-pretty">
                <span class="text-[9px] text-gold-dark font-sans uppercase tracking-widest fw-bold">
                  {{ item.product.category === 'banh-kem' ? 'Bánh Kem Kỷ Niệm' : item.product.category === 'banh-ngot' ? 'Bếp Bánh Ngọt' : 'Đồ Uống' }}
                </span>
                <h4 class="font-serif fw-bold text-burgundy text-sm mb-0">
                  {{ item.VietnameseName || item.product.vietnameseName }}
                </h4>
                <div class="d-flex gap-2 flex-wrap text-[9px] mt-0.5">
                  <span v-if="item.selectedCakeSize" class="badge bg-gold bg-opacity-10 text-gold-dark border border-gold border-opacity-20 uppercase font-sans">
                    Khuôn: {{ item.selectedCakeSize }}
                  </span>
                  <span v-if="item.customMessage" class="font-serif text-muted fst-italic">
                    "Scription: {{ item.customMessage }}"
                  </span>
                </div>
              </div>
            </div>

            <!-- Pricing and counter controls -->
            <div class="d-flex align-items-center justify-content-between justify-content-md-end gap-4 w-100 w-md-auto border-top border-gold-light border-opacity-10 pt-2 pt-md-0">
              
              <!-- Quantity count controls -->
              <div class="d-flex align-items-center border border-gold border-opacity-35 rounded bg-cream-deep px-1 py-0.5" style="border-radius: 4px; height: 26px;">
                <button 
                  @click="updateQty(idx, item.quantity - 1)"
                  class="bg-transparent border-0 text-gold-dark px-1.5 py-0 cursor-pointer transition hover-gold font-sans text-xs font-semibold"
                  style="line-height: 1;"
                >
                  -
                </button>
                <span class="px-1.5 font-mono text-dark fw-medium text-[11px] select-none">{{ item.quantity }}</span>
                <button 
                  @click="updateQty(idx, item.quantity + 1)"
                  class="bg-transparent border-0 text-gold-dark px-1.5 py-0 cursor-pointer transition hover-gold font-sans text-xs font-semibold"
                  style="line-height: 1;"
                >
                  +
                </button>
              </div>

              <!-- Item base final Cost -->
              <div class="d-flex flex-column text-end" style="min-width: 100px;">
                <span class="font-serif fw-bold text-dark text-sm">
                  {{ (getSinglePrice(item) * item.quantity).toLocaleString("vi-VN") }} đ
                </span>
                <span class="text-[9px] text-muted font-sans font-medium uppercase">
                  {{ getSinglePrice(item).toLocaleString("vi-VN") }}đ / chiếc
                </span>
              </div>

              <!-- Delete trigger -->
              <button 
                @click="$emit('removeItem', idx)"
                class="btn bg-transparent border-0 text-muted hover-burgundy cursor-pointer p-1"
                title="Loại bỏ món bánh"
              >
                <Trash2 class="w-4.5 h-4.5 text-danger opacity-75 hover-opacity-100" />
              </button>
            </div>
          </div>

          <!-- Total clearing option -->
          <div class="d-flex justify-content-between align-items-center mt-2.5">
            <button 
              @click="$emit('go-home')"
              class="btn btn-link text-xs text-gold-dark font-sans fw-bold text-decoration-underline p-0 cursor-pointer uppercase hover-burgundy"
            >
              ← THÊM BÁNH KHÁC VÀO GIỎ
            </button>
            
            <button 
              @click="$emit('clearCart')"
              class="btn text-xs text-muted font-sans font-bold uppercase cursor-pointer hover-burgundy p-0 bg-transparent border-0"
            >
              Loại bỏ tất cả mâm bánh
            </button>
          </div>
        </div>

        <!-- Right: Real-time checkout parameters order calculator -->
        <div class="col-12 col-lg-5">
          <div class="bg-white p-4 rounded-4 border border-gold border-opacity-35 shadow-sm d-flex flex-column gap-4">
            <h3 class="font-serif text-burgundy fw-bold h5 mb-1 text-uppercase text-center border-bottom border-gold-light pb-2">
              Thông Tin Bàn nướng & Đặt bánh
            </h3>

            <!-- Recipient Information Input forms -->
            <form @submit.prevent="handleCheckoutSubmit" class="d-flex flex-column gap-3.5 font-sans">
              
              <!-- Recipient Name -->
              <div>
                <label class="form-label text-dark fw-bold text-[10px] uppercase tracking-wider mb-1">Tên Người Nhận Bánh:</label>
                <input 
                  type="text" 
                  v-model="customer.name" 
                  required
                  placeholder="Ví dụ: Nguyễn Khánh Linh" 
                  class="form-control text-xs border-gold-light rounded bg-cream py-2.5 font-serif"
                />
              </div>

              <!-- Recipient Phone -->
              <div>
                <label class="form-label text-dark fw-bold text-[10px] uppercase tracking-wider mb-1">Điện Thoại Người Nhận:</label>
                <input 
                  type="tel" 
                  v-model="customer.phone" 
                  required
                  placeholder="Ví dụ: 0903123456" 
                  class="form-control text-xs border-gold-light rounded bg-cream py-2.5 font-mono"
                />
              </div>

              <!-- Deliver Address -->
              <div>
                <label class="form-label text-dark fw-bold text-[10px] uppercase tracking-wider mb-1">Địa Chỉ Nhà Nhận Bánh Hỏa Tốc:</label>
                <input 
                  type="text" 
                  v-model="customer.address" 
                  required
                  placeholder="Số nhà, Tên đường, Quận Huyện, Tp-Hồ Chí Minh" 
                  class="form-control text-xs border-gold-light rounded bg-cream py-2.5 font-serif"
                />
              </div>

              <!-- Date Hour Delivery and event notes selection -->
              <div class="row g-2">
                <div class="col-6">
                  <label class="form-label text-dark fw-bold text-[10px] uppercase tracking-wider mb-1">Ngày Giao:</label>
                  <input 
                    type="date" 
                    v-model="customer.date" 
                    required
                    class="form-control text-xs border-gold-light rounded bg-cream py-2.5 font-sans"
                  />
                </div>
                <div class="col-6">
                  <label class="form-label text-dark fw-bold text-[10px] uppercase tracking-wider mb-1">Giờ giao hỏa tốc:</label>
                  <select v-model="customer.time" class="form-select text-xs border-gold-light rounded bg-cream py-2.5 font-sans">
                    <option value="Hỏa tốc 4h hôm nay">Hỏa tốc 4h hôm nay</option>
                    <option value="Sáng sớm (07:30 - 11:30)">Sáng (07:30 - 11:30)</option>
                    <option value="Chiều tối (13:30 - 17:30)">Chiều (13:30 - 17:30)</option>
                    <option value="Đêm tối hoàng hôn (18:00 - 21:00)">Tối (18:00 - 21:00)</option>
                  </select>
                </div>
              </div>

              <!-- Payment Method selection -->
              <div>
                <label class="form-label text-dark fw-bold text-[10px] uppercase tracking-wider mb-1">Hình Thức Chi Trả:</label>
                <div class="row g-2">
                  <div class="col-6">
                    <button 
                      type="button"
                      @click="customer.paymentMethod = 'COD'"
                      class="btn text-xs w-100 py-2.5 rounded border font-sans d-flex align-items-center justify-content-center gap-1.5 transition"
                      :class="customer.paymentMethod === 'COD' ? 'btn-luxury-gold' : 'bg-transparent border-gold-light text-muted'"
                    >
                      <Truck class="w-3.5 h-3.5" />
                      <span>COD Giao Bánh</span>
                    </button>
                  </div>
                  <div class="col-6">
                    <button 
                      type="button"
                      @click="customer.paymentMethod = 'BANK'"
                      class="btn text-xs w-100 py-2.5 rounded border font-sans d-flex align-items-center justify-content-center gap-1.5 transition"
                      :class="customer.paymentMethod === 'BANK' ? 'btn-luxury-gold' : 'bg-transparent border-gold-light text-muted'"
                    >
                      <CreditCard class="w-3.5 h-3.5" />
                      <span>Chuyển Khoản QR</span>
                    </button>
                  </div>
                </div>
              </div>

              <!-- Promo Code Block -->
              <div class="bg-cream p-3 rounded border border-gold border-opacity-25 mt-1" style="border-radius: 4px;">
                <label class="form-label text-dark fw-bold text-[10px] uppercase tracking-wider mb-1.5 block">Nhập mã ưu đãi di sản (Nếu có):</label>
                <div class="d-flex gap-2">
                  <input 
                    type="text" 
                    v-model="promoInput" 
                    placeholder="Ví dụ: GIVRAL1950" 
                    class="form-control text-xs border-gold-light bg-white text-uppercase"
                    style="height: 32px; padding: 0 12px; font-size: 11px; border-radius: 4px;"
                  />
                  <button 
                    @click="applyCode"
                    type="button"
                    class="btn bg-burgundy hover:bg-burgundy-dark text-white text-[10px] uppercase font-sans font-medium tracking-wider border-0 d-flex align-items-center justify-content-center cursor-pointer"
                    style="border-radius: 4px; padding: 0 16px; height: 32px; font-weight: 500;"
                  >
                    Áp dụng
                  </button>
                </div>
                <div class="text-[9px] text-success mt-1.5 d-flex align-items-center gap-1" v-if="codeApplied">
                  <span>✓ Ưu đãi di sản đã đính kèm: Giảm 15% mộc mạc giá trị hóa đơn bánh!</span>
                </div>
                <!-- Mini hint of working codes for savy validation -->
                <div class="text-[8px] text-muted mt-1 fst-italic font-sans">
                  * Mẹo: Nhập <strong>GIVRAL1950</strong> để giảm giá 15% chào Tết.
                </div>
              </div>

              <hr class="border-gold border-opacity-25 my-2" />

              <!-- Price breaking structures -->
              <div class="d-flex flex-column gap-2 text-xs font-serif text-dark border-bottom border-gold border-opacity-15 pb-3">
                <div class="d-flex justify-content-between">
                  <span class="text-muted text-[11px] font-sans">Hóa đơn mộc mạc:</span>
                  <span class="fw-semibold">{{ subtotalPrice.toLocaleString("vi-VN") }} đ</span>
                </div>
                <div v-if="discountValue > 0" class="d-flex justify-content-between text-success fw-bold">
                  <span class="text-[11px] font-sans">Khấu trừ ưu đãi di sản (15%):</span>
                  <span>-{{ discountValue.toLocaleString("vi-VN") }} đ</span>
                </div>
                <div class="d-flex justify-content-between">
                  <span class="text-muted text-[11px] font-sans">Phí vận chuyển hỏa tốc:</span>
                  <span class="text-success fw-bold uppercase">MIỄN PHÍ VẬN CHUYỂN</span>
                </div>
                <div class="d-flex justify-content-between">
                  <span class="text-muted text-[11px] font-sans">Phí thuế nội địa VAT (8%):</span>
                  <span>{{ Math.round((subtotalPrice - discountValue) * 0.08).toLocaleString("vi-VN") }} đ</span>
                </div>
                
                <hr class="border-gold border-opacity-10 my-1" />
                
                <div class="d-flex justify-content-between align-items-center text-burgundy font-serif fw-bold text-base">
                  <span class="text-dark font-sans fw-extrabold text-xs uppercase" style="letter-spacing: 0.05em;">TỔNG CON SỐ CHI TRẢ:</span>
                  <span class="bg-burgundy text-cream px-3 py-1.5 rounded font-serif fw-bold text-sm">
                    {{ totalPrice.toLocaleString("vi-VN") }} đ
                  </span>
                </div>
              </div>

              <!-- Main Checkout Submission button triggers receipt modal dynamically! -->
              <button 
                type="submit" 
                class="btn bg-burgundy hover:bg-burgundy-dark text-white w-100 py-2.5 text-xs font-sans font-semibold uppercase d-flex align-items-center justify-content-center gap-2 cursor-pointer shadow-sm mt-1.5 border border-gold border-opacity-30"
                style="letter-spacing: 0.08em; border-radius: 4px;"
              >
                <Sparkles class="w-3.5 h-3.5 text-gold-light animate-pulse" />
                <span>NỔI LỬA LÒ NƯỚNG & ĐẶT KIỆT TÁC</span>
              </button>

              <p class="text-[8px] text-muted text-center mb-0 leading-normal font-sans text-wrap-pretty mt-1">
                * Sau khi nhấn đặt hàng, lò nướng Givral bắt đầu nâng nhiệt độ và chuẩn bị mẻ bánh tươi hỏa tốc. Trân trọng tri ân!
              </p>

            </form>
          </div>
        </div>

      </div>
    </div>

    <!-- Alert Success Prompt simulated -->
    <div 
      v-if="toastMessage"
      class="position-fixed bg-burgundy text-cream border border-gold px-4 py-3 rounded-pill shadow-2xl d-flex align-items-center gap-2"
      style="top: 100px; left: 50%; transform: translateX(-50%); z-index: 2000; font-size: 11px;"
    >
      <CheckCircle2 class="w-4.5 h-4.5 text-gold" />
      <span class="fw-bold tracking-widest">{{ toastMessage }}</span>
    </div>

  </div>
</template>

<script setup>
import { ref, reactive, computed } from "vue";
import { ShoppingBag, Trash2, Truck, CreditCard, Sparkles, CheckCircle2 } from "lucide-vue-next";

const props = defineProps({
  cartItems: {
    type: Array,
    required: true
  }
});

const emit = defineEmits(["removeItem", "clearCart", "updateQuantity", "receiptTrigger", "go-home"]);

const toastMessage = ref(null);
const promoInput = ref("");
const codeApplied = ref(null);

const customer = reactive({
  name: "",
  phone: "",
  address: "",
  date: new Date().toISOString().substring(0, 10),
  time: "Hỏa tốc 4h hôm nay",
  paymentMethod: "COD"
});

const getSinglePrice = (item) => {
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

const updateQty = (idx, newQty) => {
  if (newQty < 1) {
    emit("removeItem", idx);
  } else {
    emit("updateQuantity", idx, newQty);
  }
};

const subtotalPrice = computed(() => {
  return props.cartItems.reduce((acc, current) => {
    return acc + getSinglePrice(current) * current.quantity;
  }, 0);
});

const discountValue = computed(() => {
  return codeApplied.value ? Math.round(subtotalPrice.value * 0.15) : 0;
});

const totalPrice = computed(() => {
  const taxable = subtotalPrice.value - discountValue.value;
  const vat = Math.round(taxable * 0.08);
  return taxable + vat;
});

const applyCode = () => {
  if (promoInput.value.trim().toUpperCase() === "GIVRAL1950") {
    codeApplied.value = "GIVRAL1950";
    toastMessage.value = "Mã ưu đãi di sản Givral 15% đã được áp dụng thành công!";
    setTimeout(() => {
      toastMessage.value = null;
    }, 3200);
  } else {
    alert("Mã ưu đãi không hợp lệ. Quý khách vui lòng thử lại bằng mật khẩu 'GIVRAL1950' để mở giỏ giảm giá di sản.");
  }
};

const handleCheckoutSubmit = () => {
  // Fire the Central App.vue receipt creator with the final checkout items
  emit("receiptTrigger", totalPrice.value, props.cartItems, codeApplied.value);
};
</script>

<style scoped>
.text-[11px] {
  font-size: 11px;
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
.hover-gold:hover {
  color: var(--gold) !important;
}
.hover-burgundy:hover {
  color: var(--burgundy) !important;
}
</style>
