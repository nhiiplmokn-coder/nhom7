<template>
  <div class="py-5 bg-cream">
    
    <!-- Contact Heading -->
    <div class="container-xl mb-5 text-center">
      <div class="max-w-xl mx-auto d-flex flex-column align-items-center gap-1.5">
        <div class="px-3 py-1 bg-burgundy rounded-pill text-cream font-sans text-uppercase fw-bold mb-1.5 d-inline-block shadow-sm" style="font-size: 10px; letter-spacing: 0.15em;">
          ★ ATELIER GIVRAL BOUTIQUE ★
        </div>
        <span class="font-fuggles text-gold block leading-none select-none" style="font-size: 3rem; margin-bottom: -5px;">
          nous contacter
        </span>
        <h1 class="font-serif text-burgundy fw-bold tracking-tight mb-2" style="font-size: 2.8rem;">
          Kết Nối Với Chúng Tôi
        </h1>
        <p class="font-serif text-xs text-muted fst-italic max-w-sm mx-auto mb-0">
          Giao lưu đóng góp ý kiến hương vị hoặc lên lịch đặt tiệc trà cưới, sinh nhật cùng nghệ nhân Givral hoàng gia trong vòng 48 giờ.
        </p>
      </div>
    </div>

    <!-- Contact Splitted Grid Content -->
    <div class="container-xl">
      <div class="row g-5">
        
        <!-- Left: Enquiry Form (Simulated Royal consultation builder) -->
        <div class="col-12 col-lg-6">
          <div class="bg-white p-4 p-md-5 rounded-4 border border-gold border-opacity-35 shadow-sm">
            <h3 class="font-serif text-burgundy fw-bold mb-3" style="font-size: 1.6rem;">
              Thư Yêu Cầu Tư Vấn Mẻ Bánh
            </h3>
            <p class="font-serif text-xs text-muted mb-4 leading-relaxed">
              Quý khách có kế hoạch tổ chức tiệc sinh nhật sang trọng, sự kiện công ty hay tiệc cưới vương giả? Ban thư ký nghệ nhân Givral sẽ hỗ trợ thiết kế thực đơn ngọt ngào dành riêng cho phong cách của bạn.
            </p>

            <form @submit.prevent="submitEnquiry" class="d-flex flex-column gap-3.5 popup-form font-sans">
              <!-- Name input -->
              <div>
                <label class="form-label text-dark fw-bold text-[11px] uppercase tracking-wider mb-1">Họ Tên Quý Khách:</label>
                <input 
                  type="text" 
                  v-model="form.name" 
                  required
                  placeholder="Ví dụ: Nguyễn Khánh Linh" 
                  class="form-control text-xs border-gold-light rounded bg-cream py-2.5 font-serif"
                />
              </div>

              <!-- Phone column -->
              <div class="row g-3">
                <div class="col-12 col-md-6">
                  <label class="form-label text-dark fw-bold text-[11px] uppercase tracking-wider mb-1">Số Điện Thoại:</label>
                  <input 
                    type="tel" 
                    v-model="form.phone" 
                    required
                    placeholder="Ví dụ: 0903123456" 
                    class="form-control text-xs border-gold-light rounded bg-cream py-2.5 font-mono"
                  />
                </div>
                <!-- Boutique selector -->
                <div class="col-12 col-md-6">
                  <label class="form-label text-dark fw-bold text-[11px] uppercase tracking-wider mb-1">Boutique Tiếp Nhận:</label>
                  <select 
                    v-model="form.boutique" 
                    class="form-select text-xs border-gold-light rounded bg-cream py-2.5 font-serif"
                  >
                    <option v-for="shop in shops" :key="shop.name" :value="shop.name">
                      {{ shop.name }}
                    </option>
                  </select>
                </div>
              </div>

              <!-- Type of Event -->
              <div>
                <label class="form-label text-dark fw-bold text-[11px] uppercase tracking-wider mb-1">Loại Hình Sự Kiện:</label>
                <div class="d-flex gap-2 flex-wrap">
                  <button 
                    v-for="evt in eventTypeOptions"
                    :key="evt"
                    type="button"
                    @click="form.eventType = evt"
                    class="btn text-xs px-3 py-2 rounded-pill border transition flex-grow-1"
                    :class="form.eventType === evt ? 'btn-luxury-gold' : 'bg-transparent border-gold-light text-muted hover:border-gold'"
                  >
                    {{ evt }}
                  </button>
                </div>
              </div>

              <!-- Inquiry details note -->
              <div>
                <label class="form-label text-dark fw-bold text-[11px] uppercase tracking-wider mb-1">Mô Tả Ý Tưởng Bánh Chi Tiết (Tùy Chọn):</label>
                <textarea 
                  rows="3"
                  v-model="form.notes"
                  placeholder="Hãy kể cho nghệ nhân về ước mơ mẻ bánh của bạn... (vị sô-cô-la, tone màu đỏ rực rỡ, viết tên bé...)" 
                  class="form-control text-xs border-gold-light rounded bg-cream font-serif"
                ></textarea>
              </div>

              <!-- Submit button -->
              <button 
                type="submit" 
                class="btn btn-luxury w-100 py-3 text-xs font-sans fw-bold uppercase rounded-pill d-flex align-items-center justify-content-center gap-2 cursor-pointer shadow-md mt-2"
                style="letter-spacing: 0.1em;"
              >
                <Mail class="w-4 h-4 text-cream" />
                <span>GỬI YÊU CẦU HOÀNG GIA</span>
              </button>
            </form>
          </div>
        </div>

        <!-- Right: Interactive Shop Directory and simulated visual Map -->
        <div class="col-12 col-lg-6 d-flex flex-column gap-4">
          
          <!-- Mock map card of Sài Gòn boutique -->
          <div class="position-relative bg-cream-deep p-1.5 rounded-4 border border-gold overflow-hidden shadow-sm" style="height: 250px;">
            <div class="w-100 h-100 bg-white rounded-3 d-flex flex-column align-items-center justify-content-center border border-gold-light position-relative" style="background: radial-gradient(circle, #fcfaf3 60%, #eeddbb 100%);">
              
              <!-- Subtle blueprint lines represent grid maps -->
              <div class="position-absolute w-100 h-50 border-bottom border-warning border-opacity-10" style="top: 25%"></div>
              <div class="position-absolute w-100 h-50 border-bottom border-warning border-opacity-10" style="top: 75%"></div>
              <div class="position-absolute h-100 w-50 border-start border-warning border-opacity-10" style="left: 25%"></div>
              <div class="position-absolute h-100 w-50 border-start border-warning border-opacity-10" style="left: 75%"></div>

              <!-- Marker stamp indicator -->
              <div class="d-flex flex-column align-items-center text-center gap-2" style="z-index: 5;">
                <div class="bg-burgundy text-cream rounded-circle border border-gold p-2 shadow-lg animate-bounce animate-duration-1000">
                  <MapPin class="w-6 h-6 text-gold" />
                </div>
                <div>
                  <h4 class="font-serif fw-bold text-burgundy text-xs mb-0 uppercase tracking-wide">Trụ Sở Đồng Khởi Givral Sài Gòn</h4>
                  <p class="font-sans text-[10px] text-muted mb-0">Số 35 Phố Đồng Khởi, Quận 1 • Sài Gòn</p>
                </div>
              </div>

              <span class="position-absolute bottom-2.5 end-3 font-fuggles text-gold text-2xl select-none opacity-60">cartographie</span>
            </div>
          </div>

          <!-- Boutiques Directory List -->
          <div class="d-flex flex-column gap-3">
            <h3 class="font-serif text-burgundy fw-bold h5 mb-1 text-center text-lg-start">
              Thư Viện Địa Chỉ Boutique Sài Gòn
            </h3>

            <div 
              v-for="shop in shops" 
              :key="shop.name"
              class="bg-white p-3.5 rounded-3 border border-gold-light d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center gap-3 shadow-xs"
            >
              <div class="d-flex align-items-start gap-2.5">
                <div class="p-2 bg-cream-deep rounded border border-gold border-opacity-20 text-burgundy d-flex align-items-center justify-content-center">
                  <MapPin class="w-4 h-4 text-gold-dark" />
                </div>
                <div>
                  <h4 class="font-serif fw-bold text-dark text-xs mb-1 uppercase">{{ shop.name }}</h4>
                  <p class="font-serif text-[11px] text-muted mb-0">{{ shop.address }}</p>
                  <span class="text-[9px] text-gold-dark font-sans tracking-wide block mt-1">Giờ nướng bánh: {{ shop.hours }}</span>
                </div>
              </div>

              <div class="d-flex gap-2 w-100 w-md-auto justify-content-end">
                <button 
                  @click="copyAddress(shop)"
                  class="btn btn-outline border-gold-light text-gold-dark text-[10px] font-sans px-2.5 py-1.5 rounded-pill hover-burgundy cursor-pointer"
                >
                  Sao Chép Địa Chỉ
                </button>
                <a 
                  :href="`tel:${shop.phone}`"
                  class="btn btn-luxury-outline text-[10px] font-sans px-3 py-1.5 rounded-pill d-flex align-items-center gap-1 text-decoration-none"
                >
                  <Phone class="w-3 h-3 text-gold" />
                  <span>Gọi Điện</span>
                </a>
              </div>
            </div>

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
import { ref, reactive } from "vue";
import { Mail, MapPin, Phone, CheckCircle2 } from "lucide-vue-next";

const toastMessage = ref(null);

const form = reactive({
  name: "",
  phone: "",
  boutique: "Givral Đồng Khởi Sài Gòn",
  eventType: "Tiệc Sinh Nhật Gia Đình",
  notes: ""
});

const eventTypeOptions = [
  "Tiệc Sinh Nhật Gia Đình",
  "Tiệc Cưới & Hỷ Sự",
  "Hội Nghị & Trà Chiều Công Ty",
  "Đặt Mẫu Bánh Custom Độc Quyền"
];

const shops = [
  {
    name: "Givral Đồng Khởi Sài Gòn",
    address: "Số 35-37 Phố Đồng Khởi, Phường Bến Nghé, Quận 1, Tp. Hồ Chí Minh",
    hours: "06:00 - 22:30",
    phone: "02838220096"
  },
  {
    name: "Givral Hàm Nghi Grand Plaza",
    address: "Số 114 Hàm Nghi, Phường Bến Nghé, Quận 1, Tp. Hồ Chí Minh",
    hours: "06:30 - 22:00",
    phone: "02839152285"
  },
  {
    name: "Givral Lê Văn Sỹ Studio",
    address: "Số 350 Lê Văn Sỹ, Phường 14, Quận 3, Tp. Hồ Chí Minh",
    hours: "06:00 - 21:45",
    phone: "02839318465"
  }
];

const submitEnquiry = () => {
  toastMessage.value = `Kính thưa Quý Khách ${form.name}! Thư yêu cầu tư vấn tiệc cho "${form.eventType}" đã được ban thư ký hoàng gia Givral lưu trữ. Chúng tôi sẽ gọi lại tư vấn trong 2 giờ tới!`;
  
  // Reset form
  form.name = "";
  form.phone = "";
  form.notes = "";
  
  setTimeout(() => {
    toastMessage.value = null;
  }, 6800);
};

const copyAddress = (shop) => {
  navigator.clipboard.writeText(shop.address)
    .then(() => {
      toastMessage.value = `Đã sao chép địa chỉ boutique "${shop.name}" vào bộ nhớ đệm!`;
      setTimeout(() => {
        toastMessage.value = null;
      }, 3000);
    })
    .catch(() => {
      alert(`Sao chép địa chỉ thành công: ${shop.address}`);
    });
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
.hover-burgundy:hover {
  color: var(--burgundy) !important;
}
@keyframes bounce {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-8px); }
}
.animate-bounce {
  animation: bounce 1s infinite;
}
</style>
