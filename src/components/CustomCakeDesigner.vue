<template>
  <div 
    v-if="isOpen"
    class="modal show d-block position-fixed w-100 h-100 bg-black bg-opacity-80 d-flex align-items-center justify-content-center p-2 p-md-3"
    style="z-index: 1050; top: 0; left: 0;"
  >
    <div class="modal-dialog modal-xl modal-dialog-centered w-100 max-h-90 overflow-hidden" style="max-width: 960px;">
      <div class="modal-content bg-cream border border-gold shadow-2xl rounded-4 overflow-hidden d-flex flex-column h-100" style="max-height: 85vh;">
        
        <!-- Header: Signature Gold title -->
        <div class="bg-burgundy px-4 py-3 border-bottom border-gold d-flex align-items-center justify-content-between text-cream">
          <div class="d-flex align-items-center gap-2">
            <Sparkles class="w-5 h-5 text-gold" />
            <div>
              <h3 class="font-serif fw-bold text-gold h5 mb-0" style="letter-spacing: 0.05em;">
                GIVRAL CUSTOM CAKE STUDIO
              </h3>
              <p class="font-sans text-uppercase mb-0 tracking-wider text-gold-light" style="font-size: 9px; opacity: 0.85;">
                Nơi cá nhân hóa tuyệt phẩm bánh kem di sản
              </p>
            </div>
          </div>
          <button 
            @click="$emit('close')"
            class="text-cream bg-transparent border-0 hover-gold cursor-pointer text-xs font-sans fw-bold"
            id="close-designer-modal"
          >
            ✕ ĐÓNG
          </button>
        </div>

        <!-- Split Grid for interactive creation -->
        <div class="modal-body p-0 overflow-hidden d-flex flex-column flex-lg-row">
          <div class="row g-0 w-100 h-100 m-0 overflow-auto">
            
            <!-- Left Canvas Panel (Interactive visual Mock setup) -->
            <div class="col-12 col-lg-5 bg-burgundy-dark p-4 d-flex flex-column align-items-center justify-content-between text-cream gap-4 position-relative border-end border-gold border-opacity-20 flex-shrink-0" style="min-height: 320px;">
              <!-- Gold grid overlay decoration -->
              <div class="position-absolute inset-0 bg-grid-dots pointer-events-none" style="background-image: radial-gradient(rgba(207, 164, 93, 0.04) 1px, transparent 1px); background-size: 16px 16px;"></div>

              <div class="text-center position-relative z-1 w-100">
                <span class="font-sans text-gold fw-bold text-uppercase d-block tracking-widest" style="font-size: 9px;">Bản vẽ thiết kế thực tế</span>
                <h4 class="font-fuggles text-gold display-5 mb-0">Cake Atelier Blueprint</h4>
              </div>

              <!-- Simulated rendering visual canvas based on choices -->
              <div class="position-relative d-flex align-items-center justify-content-center z-1" style="width: 220px; height: 180px;">
                <!-- Outer glows -->
                <div class="position-absolute rounded-circle bg-gold-light opacity-10 blur" style="width: 180px; height: 180px;"></div>

                <!-- Silver luxury cake platter stand -->
                <div class="position-absolute bg-silver border border-white border-opacity-20 rounded shadow" style="bottom: 25px; width: 150px; height: 6px;"></div>
                <div class="position-absolute bg-silver rounded-bottom border border-white border-opacity-20" style="bottom: 10px; width: 45px; height: 15px;"></div>

                <!-- Layer Cake Visual Render Stack -->
                <div 
                  class="position-relative d-flex flex-column align-items-center justify-content-end"
                  style="height: 110px; width: 160px;"
                  id="simulated-cake-render"
                >
                  <!-- Cake Sponge / Cream Body Layers -->
                  <div 
                    class="border border-gold border-opacity-40 shadow transition-all duration-300 position-relative d-flex flex-column justify-content-between overflow-hidden"
                    :style="{
                      height: '80px',
                      width: '130px',
                      borderRadius: shape === 'round' ? '16px' : shape === 'heart' ? '50% 50% 0 0' : '6px',
                      backgroundColor: cakeBgColor,
                    }"
                  >
                    <!-- Sub-frosting trim lace decorative effect -->
                    <div class="w-100 h-2 border-bottom border-dashed border-gold border-opacity-30" :style="{ backgroundColor: frosting.includes('Sữa Tươi') ? '#F3EAD8' : 'rgba(0,0,0,0.1)' }"></div>
                    
                    <!-- Intermediate Filling Cream Center line -->
                    <div class="w-100 d-flex align-items-center justify-content-center px-1" style="height: 8px; background-color: rgba(207, 164, 93, 0.15);">
                      <div class="w-100 rounded" :style="{ height: '3px', backgroundColor: fillingColor }"></div>
                    </div>

                    <!-- Cake base background stripe indicator -->
                    <div class="w-100" :style="{ height: '6px', opacity: 0.5, backgroundColor: baseColor }"></div>
                  </div>

                  <!-- Floating dynamic toppings emojis -->
                  <div class="position-absolute d-flex align-items-center justify-content-center gap-1 w-100 px-2 z-3" style="top: -10px;">
                    <span
                      v-for="(top, idx) in toppings"
                      :key="top"
                      class="bg-cream border border-gold text-xs rounded-circle d-flex align-items-center justify-content-center shadow"
                      style="width: 24px; height: 24px; margin-left: -5px;"
                      :title="top"
                    >
                      {{ getToppingEmoji(top) }}
                    </span>
                  </div>

                  <!-- Shape tag overlay -->
                  <span class="position-absolute bottom-4 font-sans text-uppercase text-gold fw-bold bg-burgundy-dark px-2 py-0.5 rounded shadow" style="font-size: 8px; letter-spacing: 0.15em;">
                    {{ shape === 'round' ? 'Tròn' : shape === 'heart' ? 'Trái Tim' : 'Khung Vuông' }} {{ size }}cm
                  </span>
                </div>
              </div>

              <!-- Receipt Specs Summary Column -->
              <div class="w-100 bg-burgundy border border-gold border-opacity-20 p-3 rounded-3 position-relative z-1">
                <h6 class="fw-bold text-gold text-center text-uppercase border-bottom border-gold border-opacity-35 pb-2 font-sans tracking-widest" style="font-size: 11px;">
                  Hóa Đơn Thiết Kế
                </h6>
                <div class="d-flex flex-column gap-1 text-[11px] font-sans text-cream-deep opacity-90 mt-2" style="font-size: 11px;">
                  <div class="d-flex justify-content-between">
                    <span class="text-white-50">Khuôn & Size:</span>
                    <span class="fw-bold text-cream">{{ shape === "round" ? "Tròn" : shape === "heart" ? "Trái Tim" : "Chữ Nhật" }} {{ size }}cm</span>
                  </div>
                  <div class="d-flex justify-content-between">
                    <span class="text-white-50">Cốt bánh:</span>
                    <span class="fw-bold text-cream text-truncate" style="max-width: 140px;" :title="base">{{ base }}</span>
                  </div>
                  <div class="d-flex justify-content-between">
                    <span class="text-white-50">Lớp kem phủ:</span>
                    <span class="fw-bold text-cream text-truncate" style="max-width: 140px;" :title="frosting">{{ frosting }}</span>
                  </div>
                  <div class="d-flex justify-content-between">
                    <span class="text-white-50">Nhân ngọt:</span>
                    <span class="fw-bold text-cream text-truncate" style="max-width: 140px;" :title="filling">{{ filling }}</span>
                  </div>
                  <div class="d-flex justify-content-between">
                    <span class="text-white-50">Toppings:</span>
                    <span class="fw-bold text-cream text-truncate" style="max-width: 140px;" :title="toppings.join(', ')">
                      {{ toppings.length > 0 ? toppings.join(', ') : 'Không hóa trang' }}
                    </span>
                  </div>
                </div>
              </div>

            </div>

            <!-- Right Selection Customizer Panels -->
            <div class="col-12 col-lg-7 p-4 overflow-auto d-flex flex-column justify-content-between h-100 bg-cream" style="max-height: 72vh;">
              <div class="d-flex flex-column gap-4">
                
                <!-- Step 1: Shape / Size selection -->
                <div class="d-flex flex-column gap-2">
                  <h5 class="font-sans text-xs fw-bold text-burgundy text-uppercase tracking-widest d-flex align-items-center gap-2">
                    <span class="badge bg-burgundy rounded-circle">1</span>
                    Chọn khuôn bánh & size:
                  </h5>
                  
                  <!-- Shapes -->
                  <div class="row g-2 mb-1">
                    <div v-for="item in shapes" :key="item.id" class="col-4">
                      <button
                        @click="shape = item.id"
                        class="btn btn-outline w-100 p-2 border rounded text-center d-flex flex-column align-items-center cursor-pointer"
                        :class="shape === item.id ? 'border-burgundy bg-burgundy bg-opacity-10 text-burgundy' : 'border-gold-light text-muted'"
                      >
                        <span class="h4 mb-1 lh-1 text-gold-dark">{{ item.icon }}</span>
                        <span class="text-[10px] fw-bold d-block">{{ item.name }}</span>
                        <span class="text-[9px] text-muted font-normal">{{ item.price }}</span>
                      </button>
                    </div>
                  </div>

                  <!-- Sizes -->
                  <div class="row g-2">
                    <div v-for="item in sizes" :key="item.id" class="col-4">
                      <button
                        @click="size = item.id"
                        class="btn btn-outline w-100 py-2 border rounded text-center d-flex flex-column align-items-center cursor-pointer"
                        :class="size === item.id ? 'border-burgundy bg-burgundy bg-opacity-10 text-burgundy' : 'border-gold-light text-muted'"
                      >
                        <span class="text-xs fw-bold d-block">{{ item.size }} ({{ item.desc }})</span>
                        <span class="text-[9px] text-muted font-normal mt-0.5">{{ item.price }}</span>
                      </button>
                    </div>
                  </div>
                </div>

                <!-- Step 2: Sponge Base selection -->
                <div class="d-flex flex-column gap-2">
                  <h5 class="font-sans text-xs fw-bold text-burgundy text-uppercase tracking-widest d-flex align-items-center gap-2">
                    <span class="badge bg-burgundy rounded-circle">2</span>
                    Chọn cốt bánh (Sponging):
                  </h5>
                  <div class="d-flex flex-column gap-2">
                    <button
                      v-for="item in bases"
                      :key="item.name"
                      @click="base = item.name"
                      class="btn btn-outline text-start border p-2.5 rounded d-flex align-items-center justify-content-between cursor-pointer w-100"
                      :class="base === item.name ? 'border-burgundy bg-burgundy bg-opacity-10 text-burgundy fw-bold' : 'border-gold-light text-muted'"
                    >
                      <div class="font-sans d-flex flex-column">
                        <span class="fw-bold text-sm">{{ item.name }}</span>
                        <span class="text-[10px] text-muted font-normal">{{ item.desc }}</span>
                      </div>
                      <span v-if="item.price > 0" class="text-xs text-burgundy fw-bold">+{{ item.price.toLocaleString("vi-VN") }}đ</span>
                    </button>
                  </div>
                </div>

                <!-- Step 3: Cream Frostings selection -->
                <div class="d-flex flex-column gap-2">
                  <h5 class="font-sans text-xs fw-bold text-burgundy text-uppercase tracking-widest d-flex align-items-center gap-2">
                    <span class="badge bg-burgundy rounded-circle">3</span>
                    Chọn kem phủ thăng hoa (Frostings):
                  </h5>
                  <div class="row g-2">
                    <div v-for="item in frostings" :key="item.name" class="col-6">
                      <button
                        @click="frosting = item.name"
                        class="btn btn-outline text-start border p-2.5 rounded d-flex flex-column justify-content-between cursor-pointer h-100 w-100"
                        :class="frosting === item.name ? 'border-burgundy bg-burgundy bg-opacity-10 text-burgundy fw-bold' : 'border-gold-light text-muted'"
                      >
                        <span class="fw-bold text-[11px]">{{ item.name }}</span>
                        <span class="text-[9px] text-muted font-normal text-truncate mt-1">{{ item.desc }}</span>
                        <span v-if="item.price > 0" class="text-[10px] text-burgundy fw-bold mt-1">+{{ item.price.toLocaleString("vi-VN") }}đ</span>
                      </button>
                    </div>
                  </div>
                </div>

                <!-- Step 4: Fillings Core selection -->
                <div class="d-flex flex-column gap-2">
                  <h5 class="font-sans text-xs fw-bold text-burgundy text-uppercase tracking-widest d-flex align-items-center gap-2">
                    <span class="badge bg-burgundy rounded-circle">4</span>
                    Chọn nhân thơm ngọt (Fillings):
                  </h5>
                  <div class="row g-2">
                    <div v-for="item in fillings" :key="item.name" class="col-6">
                      <button
                        @click="filling = item.name"
                        class="btn btn-outline text-start border p-2.5 rounded d-flex flex-column justify-content-between cursor-pointer h-100 w-100"
                        :class="filling === item.name ? 'border-burgundy bg-burgundy bg-opacity-10 text-burgundy fw-bold' : 'border-gold-light text-muted'"
                      >
                        <span class="fw-bold text-[11px]">{{ item.name }}</span>
                        <span class="text-[9px] text-muted font-normal text-truncate mt-1">{{ item.desc }}</span>
                        <span v-if="item.price > 0" class="text-[10px] text-burgundy fw-bold mt-1">+{{ item.price.toLocaleString("vi-VN") }}đ</span>
                      </button>
                    </div>
                  </div>
                </div>

                <!-- Step 5: Toppings customization -->
                <div class="d-flex flex-column gap-2">
                  <h5 class="font-sans text-xs fw-bold text-burgundy text-uppercase tracking-widest d-flex align-items-center gap-2">
                    <span class="badge bg-burgundy rounded-circle">5</span>
                    Topping trang trí tinh xảo (Nhiều lựa chọn):
                  </h5>
                  <div class="row g-2">
                    <div v-for="item in availableToppings" :key="item.name" class="col-4">
                      <button
                        @click="handleToppingToggle(item.name)"
                        class="btn btn-outline border p-2 text-center rounded d-flex flex-column align-items-center justify-content-between cursor-pointer h-100 w-100"
                        :class="toppings.includes(item.name) ? 'border-burgundy bg-burgundy bg-opacity-10 text-burgundy fw-bold' : 'border-gold-light text-muted'"
                      >
                        <span class="h4 mb-1">{{ item.icon }}</span>
                        <span class="text-[10px] leading-tight text-truncate" style="max-width: 90px;">{{ item.name }}</span>
                        <span class="text-[9px] text-burgundy fw-bold mt-1">+{{ item.price.toLocaleString("vi-VN") }}đ</span>
                      </button>
                    </div>
                  </div>
                </div>

                <!-- Step 6: Custom chocolate text writing -->
                <div class="d-flex flex-column gap-1.5">
                  <h5 class="font-sans text-xs fw-bold text-burgundy text-uppercase tracking-widest d-flex align-items-center gap-2">
                    <span class="badge bg-burgundy rounded-circle">6</span>
                    Sô-cô-la viết chữ tặng sinh nhật (Miễn phí):
                  </h5>
                  <input
                    type="text"
                    className="form-control text-xs font-sans border-gold-light bg-white"
                    placeholder="Chúc Mừng Sinh Nhật Người Thương Vy Vy / Happy Birthday Mama..."
                    maxlength="40"
                    v-model="customWord"
                  />
                </div>

              </div>

              <!-- Subfooter Actions -->
              <div class="border-top border-gold-light pt-3 mt-4 d-flex flex-column flex-sm-row align-items-center justify-content-between gap-3">
                <div class="text-center text-sm-start">
                  <span class="font-sans text-muted text-uppercase fw-semibold d-block" style="font-size: 9px; letter-spacing: 0.1em;">ƯỚC TÍNH PHÍ GIA CÔNG THỦ CÔNG</span>
                  <span class="font-serif text-dark fw-bold text-xl">
                    {{ totalPrice.toLocaleString("vi-VN") }} đ
                  </span>
                </div>

                <button
                  @click="handleAddCustomToCart"
                  class="btn bg-burgundy hover:bg-burgundy-dark text-white px-4 py-2.5 text-xs font-sans font-semibold uppercase d-flex align-items-center gap-2 cursor-pointer border border-gold border-opacity-30 shadow-sm"
                  style="border-radius: 4px; letter-spacing: 0.08em;"
                  id="submit-custom-cake"
                >
                  <ShoppingBag class="w-3.5 h-3.5 text-gold-light" />
                  <span>LÊN ĐƠN THIẾT KẾ</span>
                </button>
              </div>

            </div>

          </div>
        </div>

      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from "vue";
import { Sparkles, ShoppingBag } from "lucide-vue-next";

const props = defineProps({
  isOpen: {
    type: Boolean,
    required: true,
  }
});

const emit = defineEmits(["close", "addToCart", "orderSuccess"]);

const shape = ref("round");
const size = ref("16");
const base = ref("Vani Bourbon Sài Gòn");
const frosting = ref("Kem Sữa Tươi Pháp Đặc Biệt");
const filling = ref("Dâu Tây Đà Lạt Tươi");
const toppings = ref(["Hoa Hồng Kem Bơ Pháp"]);
const customWord = ref("");

const shapes = [
  { id: "round", name: "Khuôn Tròn", icon: "◯", price: "" },
  { id: "heart", name: "Trái Tim", icon: "♥", price: "+40,000đ" },
  { id: "square", name: "Khung Vuông", icon: "❑", price: "+30,000đ" },
];

const sizes = [
  { id: "16", size: "16cm", desc: "4-6 người", price: "Tiêu chuẩn" },
  { id: "20", size: "20cm", desc: "8-10 người", price: "+150.000đ" },
  { id: "24", size: "24cm", desc: "Hội tiệc lớn", price: "+320.000đ" },
];

const bases = [
  { name: "Vani Bourbon Sài Gòn", price: 0, desc: "Cốt vani truyền thống, thơm dịu ngọt" },
  { name: "Sô-cô-la Bỉ Đậm Đà", price: 30000, desc: "Cốt ca cao nguyên chất ẩm mềm vương chút đắng nhẹ" },
  { name: "Nhung Đỏ Red Velvet", price: 50000, desc: "Sắc đỏ burgundy vương giả quý phái nướng xốp ẩm" },
  { name: "Trà Xanh Uji Kyoto", price: 60000, desc: "Mạt mạt trà nguyên chất xách tay từ cố đô Kyoto" },
];

const frostings = [
  { name: "Kem Sữa Tươi Pháp Đặc Biệt", price: 0, desc: "Thơm lành tươi mới, ngọt thanh béo dịu" },
  { name: "Kem Bơ Pays d'Isigny Pháp", price: 40000, desc: "Béo ngậy sánh gỗ, vuốt hoa hồng chuẩn nét" },
  { name: "Cream Cheese Cream Úc", price: 50000, desc: "Kem phô mai béo mặn đầm đà đầy quyến rũ" },
  { name: "Sốt Sô-cô-la Bỉ Ganache", price: 40000, desc: "Phủ bóng chocolate đen láng mịn vương giả" },
];

const fillings = [
  { name: "Dâu Tây Đà Lạt Tươi", price: 0, desc: "Mứt dâu tây miếng tự chưng và lát dâu tươi căng mọng" },
  { name: "Sốt Việt Quất Rừng Đặc Chế", price: 20000, desc: "Vị chua rực rỡ giàu chất chống oxy hóa hảo hạng" },
  { name: "Mật Đào Vàng Sốt Cam", price: 15000, desc: "Thơm mượt thanh tao của lát đào ngâm mật ong vàng" },
  { name: "Chocolate Chip & Hạt Dẻ Giòn", price: 30000, desc: "Độ giòn bùi giòn rã đọng lại nơi vòm họng" },
];

const availableToppings = [
  { name: "Hoa Hồng Kem Bơ Pháp", price: 30000, icon: "🌹" },
  { name: "Dâu Tây Cắt Lát Đại Đóa", price: 40000, icon: "🍓" },
  { name: "Hộp Quà Macaron Mini", price: 60000, icon: "🧁" },
  { name: "Lá Vàng Thực Phẩm 24K Sấy Mỏng", price: 80000, icon: "✨" },
  { name: "Hạt Phỉ Sấy Đường Cara", price: 30000, icon: "🌰" },
  { name: "Bóng Thủy Tinh Khói Châu Âu", price: 20000, icon: "🔮" },
];

const getToppingEmoji = (topName) => {
  const item = availableToppings.find(t => t.name === topName);
  return item ? item.icon : "✨";
};

const handleToppingToggle = (topName) => {
  if (toppings.value.includes(topName)) {
    toppings.value = toppings.value.filter(t => t !== topName);
  } else {
    toppings.value.push(topName);
  }
};

const cakeBgColor = computed(() => {
  const f = frosting.value;
  if (f.includes("Sữa Tươi")) return "#FCF9F3";
  if (f.includes("Bơ")) return "#F7F1D0";
  if (f.includes("Cheese")) return "#F4EBD2";
  return "#3C1F11"; // Choco Ganache
});

const fillingColor = computed(() => {
  const f = filling.value;
  if (f.includes("Dâu")) return "#B11E31";
  if (f.includes("Việt Quất")) return "#292E4F";
  if (f.includes("Đào")) return "#ECA154";
  return "#582D16";
});

const baseColor = computed(() => {
  const b = base.value;
  if (b.includes("Vani")) return "#EAD7B5";
  if (b.includes("Sô-cô-la")) return "#412111";
  if (b.includes("Nhung Đỏ")) return "#871E2D";
  return "#3F5927"; // Matcha
});

const totalPrice = computed(() => {
  let price = 390000;
  
  if (size.value === "20") price += 150000;
  if (size.value === "24") price += 320000;

  if (shape.value === "heart") price += 40000;
  if (shape.value === "square") price += 30000;

  const foundBase = bases.find((b) => b.name === base.value);
  if (foundBase) price += foundBase.price;

  const foundFrosting = frostings.find((f) => f.name === frosting.value);
  if (foundFrosting) price += foundFrosting.price;

  const foundFilling = fillings.find((f) => f.name === filling.value);
  if (foundFilling) price += foundFilling.price;

  toppings.value.forEach((top) => {
    const foundTop = availableToppings.find((t) => t.name === top);
    if (foundTop) price += foundTop.price;
  });

  return price;
});

const handleAddCustomToCart = () => {
  const price = totalPrice.value;
  
  const customCakeProduct = {
    id: `custom-cake-${Date.now()}`,
    name: `Atelier Custom Cake - Custom #${Math.floor(Math.random() * 900 + 100)}`,
    vietnameseName: `Tuyệt Tác Tạo Tác Riêng - Khuôn ${shape.value === "round" ? "Tròn" : shape.value === "heart" ? "Trái Tim" : "Chữ Nhật"} ${size.value}cm`,
    description: `Bánh thiết kế riêng tại Bản vẽ Givral. Cốt: ${base.value}. Lớp phủ: ${frosting.value}. Nhân: ${filling.value}. Phụ kiện trang trí: ${toppings.value.join(", ") || "Hài hòa trơn tinh khiết"}.`,
    price,
    image: shape.value === "heart" 
      ? "/src/assets/images/cake_strawberry_rose_1779600774597.png" 
      : "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&auto=format&fit=crop&q=80",
    category: "banh-kem",
    rating: 5,
    reviewsCount: 1,
    tags: ["Tạo Tác Cá Nhân", "Gia Công Thủ Công"],
  };

  emit("addToCart", {
    product: customCakeProduct,
    quantity: 1,
    selectedCakeSize: `${size.value}cm (${shape.value === "round" ? "Tròn" : shape.value === "heart" ? "Trái Tim" : "Chữ Nhật"})`,
    customMessage: customWord.value.trim() || undefined,
  });

  emit("orderSuccess", `Bắc nhịp hạnh phúc! Tuyệt tác bánh tự thiết kế riêng trị giá ${price.toLocaleString("vi-VN")} đ đã cập bến giỏ hàng.`);
};
</script>

<style scoped>
.bg-silver {
  background: linear-gradient(to right, #ccc, #f5f5f5, #ccc);
}
.hover-gold:hover {
  color: var(--gold) !important;
}
</style>
