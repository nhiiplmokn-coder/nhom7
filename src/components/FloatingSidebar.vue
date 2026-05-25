<template>
  <div>
    <!-- 1. Floating Sidebar Panel (Right Column) -->
    <div class="position-fixed end-0 bottom-15 me-3 d-flex flex-column gap-3 select-none font-sans float-buttons-group" style="z-index: 1030;">
      
      <!-- Zalo Icon Button (Pulsing Glow) -->
      <div class="position-relative sidebar-btn-wrapper">
        <div class="position-absolute inset-0 bg-primary bg-opacity-35 rounded-circle blur-md ping-animation"></div>
        <button
          @click="toggleTab('zalo')"
          class="btn btn-primary rounded-circle shadow-lg d-flex flex-column align-items-center justify-content-center text-white p-0 position-relative border border-white border-opacity-10 cursor-pointer"
          style="width: 48px; height: 48px; font-size: 11px;"
          id="zalo-sidebar-btn"
        >
          <MessageCircle class="w-5 h-5" />
          <span class="position-absolute text-[8px] fw-bold bg-warning text-dark px-1 rounded-pill" style="font-size: 8px; bottom: 4px; scale: 0.9;">
            Zalo
          </span>
        </button>
      </div>

      <!-- Live Chat Icon Button -->
      <div class="position-relative sidebar-btn-wrapper">
        <div class="position-absolute inset-0 bg-warning bg-opacity-35 rounded-circle blur-md ping-animation"></div>
        <button
          @click="toggleTab('chat')"
          class="btn rounded-circle shadow-lg d-flex align-items-center justify-content-center text-cream p-0 position-relative border border-white border-opacity-10 cursor-pointer"
          :class="activeTab === 'chat' ? 'bg-gold-dark text-white border-gold' : 'bg-burgundy text-gold'"
          style="width: 48px; height: 48px;"
          id="chat-sidebar-btn"
        >
          <MessageCircle class="w-6 h-6 text-gold" />
          <!-- Notification alert dot -->
          <span class="position-absolute top-0 end-0 badge rounded-pill bg-danger border border-white" style="font-size: 8px; padding: 3px 5px;">
            1
          </span>
        </button>
      </div>

      <!-- Hotline Phone Icon Button -->
      <div class="position-relative sidebar-btn-wrapper">
        <button
          @click="toggleTab('phone')"
          class="btn btn-success rounded-circle shadow-lg d-flex align-items-center justify-content-center text-white p-0 position-relative cursor-pointer"
          style="width: 48px; height: 48px;"
          id="phone-sidebar-btn"
        >
          <Phone class="w-5 h-5" />
        </button>
      </div>

    </div>

    <!-- 2. Overlays Popovers -->
    <div v-if="activeTab !== 'none'" class="position-fixed end-0 bottom-18 me-5 pe-4 popover-container" style="z-index: 1020; width: 320px;">
      
      <!-- A. Live Chat popup overlay -->
      <div
        v-if="activeTab === 'chat'"
        class="card bg-cream rounded-3 border-gold-light flex-column overflow-hidden shadow-2xl h-96 animate-zoom-in"
        style="height: 380px;"
        id="chat-popup"
      >
        <!-- Header bar -->
        <div class="bg-burgundy px-3 py-2 border-bottom border-gold d-flex align-items-center justify-content-between text-cream">
          <div class="d-flex align-items-center gap-2">
            <div class="position-relative">
              <span class="position-absolute bg-success rounded-circle border border-cream" style="width: 8px; height: 8px; bottom: 0; right: 0;"></span>
              <div class="rounded-circle d-flex align-items-center justify-content-center border border-gold" style="width: 28px; height: 28px; background-color: rgba(253, 249, 240, 0.1);">
                <span class="font-fuggles text-gold fw-bold h5 mb-0">G</span>
              </div>
            </div>
            <div>
              <h4 class="font-sans text-[11px] fw-bold text-gold text-uppercase mb-0" style="font-size: 11px;">Atelier Givral Assistant</h4>
              <p class="text-[8px] text-cream-deep mb-0" style="font-size: 9px; opacity: 0.8;">Trực tuyến mẻ nướng tự động</p>
            </div>
          </div>
          <button @click="activeTab = 'none'" class="btn-close btn-close-white p-1 text-xs border-0 bg-transparent text-cream cursor-pointer" style="filter: none; color: white;">✕</button>
        </div>

        <!-- Messages Panel area -->
        <div class="flex-grow-1 overflow-auto p-3 d-flex flex-column gap-2 bg-cream-deep bg-opacity-20 chat-messages-box">
          <div
            v-for="(msg, i) in chatMessages"
            :key="i"
            class="d-flex"
            :class="msg.sender === 'user' ? 'justify-content-end' : 'justify-content-start'"
          >
            <div
              class="max-w-[85%] rounded-3 p-2 text-xs"
              style="max-width: 85%;"
              :class="msg.sender === 'user'
                ? 'bg-burgundy text-cream rounded-top-right-0'
                : 'bg-white text-dark shadow-xs border border-gold-light rounded-top-left-0'"
            >
              {{ msg.text }}
            </div>
          </div>
        </div>

        <!-- Suggested Quick buttons -->
        <div class="p-2 border-top border-gold-light bg-cream d-flex gap-1.5 overflow-auto x-scroll-container">
          <button
            v-for="q in quickQuestions"
            :key="q"
            @click="handleQuickQuestion(q)"
            class="badge bg-cream-deep text-burgundy border border-gold border-opacity-25 px-2 py-1 text-[9px] cursor-pointer text-decoration-none whitespace-nowrap"
            style="border: 1px solid rgba(207,164,93,0.25) !important;"
          >
            {{ q }}
          </button>
        </div>

        <!-- Input formulary footer -->
        <form @submit.prevent="handleSendMessage" class="p-2 bg-white border-top border-gold-light d-flex gap-2">
          <input
            type="text"
            v-model="userInput"
            placeholder="Đặt câu hỏi về dâu tây, kem phủ..."
            class="form-control form-control-sm text-xs border-gold-light bg-cream-deep bg-opacity-20"
          />
          <button
            type="submit"
            class="btn btn-luxury d-flex align-items-center justify-content-center p-2"
          >
            <Send class="w-3.5 h-3.5 text-gold-light" />
          </button>
        </form>
      </div>

      <!-- B. Zalo popup QR codes information -->
      <div
        v-if="activeTab === 'zalo'"
        class="card bg-cream rounded-3 border-gold p-4 text-center d-flex flex-column gap-3 animate-zoom-in"
        id="zalo-popup"
      >
        <div class="d-flex align-items-center justify-content-between border-bottom border-gold border-opacity-15 pb-2">
          <h4 class="font-serif text-sm fw-bold text-burgundy mb-0">CHĂM SÓC KHÁCH HÀNG ZALO</h4>
          <button @click="activeTab = 'none'" class="btn-close-dark bg-transparent border-0 text-muted hover-burgundy cursor-pointer">✕</button>
        </div>

        <!-- QR Code container design -->
        <div class="mx-auto bg-white border border-gold border-opacity-35 rounded-3 p-3 position-relative d-flex flex-column align-items-center justify-content-center shadow-inner" style="width: 130px; height: 130px;">
          <div class="position-absolute bg-grid-dots overlay opacity-20" style="background-image: radial-gradient(var(--burgundy) 2px, transparent 2px); background-size: 6px 6px; top: 10px; bottom: 10px; left: 10px; right: 10px;"></div>
          <div class="bg-primary rounded d-flex align-items-center justify-content-center text-white fw-bold shadow position-relative z-1" style="width: 50px; height: 50px;">
            <span>Zalo</span>
          </div>
          <span class="text-muted font-sans position-absolute bottom-2 text-uppercase fw-bold" style="font-size: 8px; letter-spacing: 0.1em;">QUÉT OA CHÍNH CHỦ</span>
        </div>

        <div class="d-flex flex-column gap-1">
          <p class="font-sans fw-bold text-dark mb-0" style="font-size: 11px;">Givral Official Account</p>
          <p class="font-serif text-xs text-muted leading-relaxed mb-0 text-wrap-pretty">
            Kết nối tài khoản Zalo OA để nhận thông báo trạng thái lò bánh bơ Pháp rực lửa và giao bánh kem dâu tây mọng nước tận tay.
          </p>
        </div>

        <button
          @click="openZaloMock"
          class="btn btn-primary btn-sm rounded-3 py-2 text-uppercase font-sans fw-bold tracking-wider cursor-pointer"
        >
          Nhắn Zalo Tư Vấn Gấp
        </button>
      </div>

      <!-- C. Phone Call Requests callback -->
      <div
        v-if="activeTab === 'phone'"
        class="card bg-cream rounded-3 border-gold p-4 d-flex flex-column gap-3 animate-zoom-in"
        id="phone-popup"
      >
        <div class="d-flex align-items-center justify-content-between border-bottom border-gold border-opacity-15 pb-2">
          <h4 class="font-serif text-sm fw-bold text-burgundy mb-0">Yêu Cầu Gọi Lại</h4>
          <button @click="activeTab = 'none'" class="btn-close-dark bg-transparent border-0 text-muted hover-burgundy cursor-pointer">✕</button>
        </div>

        <p class="font-serif text-xs text-muted leading-relaxed mb-0">
          Hãy để lại số điện thoại di động, trợ lý cửa hàng Givral Patisserie Paris sẽ chủ động gọi lại tư vấn đặt dệt mẫu dâu tươi hay phết kem bơ nhạt trong vòng 5 phút!
        </p>

        <div v-if="phoneSubmitted" class="alert alert-success d-flex flex-column align-items-center justify-content-center p-3 text-center gap-1.5 mb-0">
          <ShieldCheck class="w-6 h-6 text-success" />
          <p class="font-sans fw-bold text-xs mb-0">Đã ghi nhận yêu cầu gọi lại!</p>
          <p class="text-xs text-muted mb-0">Trực tổng đài sẽ nhấc máy liên hệ Quý Khách ngay.</p>
        </div>

        <form v-else @submit.prevent="handlePhoneSubmit" class="d-flex flex-column gap-2">
          <input
            type="tel"
            required
            placeholder="Nhập số điện thoại di động..."
            v-model="phoneInput"
            class="form-control text-xs font-sans border-gold-light bg-white py-2.5"
          />
          <button
            type="submit"
            class="btn btn-luxury w-100 py-2.5 text-xs font-sans fw-bold text-uppercase rounded shadow-xs"
          >
            GỌI TƯ VẤN NGAY
          </button>
        </form>
      </div>

    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { MessageCircle, Phone, Send, ShieldCheck } from "lucide-vue-next";

const activeTab = ref("none");
const phoneInput = ref("");
const phoneSubmitted = ref(false);
const userInput = ref("");

const chatMessages = ref([
  { sender: "bot", text: "Xin kính chào Quý Khách! Givral Patisserie Since 1950 rất hân hạnh được lắng nghe ý kiến của bạn." },
  { sender: "bot", text: "Bạn có nhu cầu tìm hiểu về bánh kem bơ Pháp lễ tình nhân, hộp quà bánh mỳ sừng bò ngàn lớp hay tư vấn đặt tiệc cưới sang trọng không ạ?" }
]);

const quickQuestions = [
  "Thời gian giao bánh mất mấy tiếng?",
  "Kem bơ Pháp có dâu tây tươi không?",
  "Cửa hàng Givral gần nhất ở đâu?",
];

const toggleTab = (tab) => {
  activeTab.value = activeTab.value === tab ? "none" : tab;
};

const handleSendMessage = () => {
  if (!userInput.value.trim()) return;
  const userMsg = userInput.value.trim();
  chatMessages.value.push({ sender: "user", text: userMsg });
  userInput.value = "";

  // Simulate automated Parisian butler bot response
  setTimeout(() => {
    let botText = "Cảm ơn Quý Khách đã phản hồi. Trực văn phòng Givral đang bận sấy bột và phết kem bơ Isigny Pháp thượng hạng. Quý Khách vui lòng gửi nhanh số điện thoại tại hộp Thư Gọi Lại để nhận tư vấn trong 5 phút nữa nhé!";
    const textLower = userMsg.toLowerCase();
    if (textLower.includes("giá") || textLower.includes("nhiêu") || textLower.includes("bán")) {
      botText = "Các mẻ bánh kem sương hoa nhúng sữa tươi hoặc cốt chocolate Bỉ của Givral có phổ giá từ 380.000đ đến 680.000đ, nặn mộc tươi dẻo từng mẻ.";
    } else if (textLower.includes("ship") || textLower.includes("giao")) {
      botText = "Hệ thống hỗ trợ MIỄN PHÍ GIAO HÀNG (Freeship) cho các đơn hàng trị giá từ 500.000đ trở lên tại khu vực nội thành Sài Gòn.";
    } else if (textLower.includes("pháp") || textLower.includes("bí quyết") || textLower.includes("nguyên liệu")) {
      botText = "Bí quyết tạo dẻo của Givral là bơ Isigny Pays AOP lừng danh của đồng cỏ nước Pháp, trộn dâu tươi sạch hữu cơ Đà Lạt hái lúc hừng đông.";
    }
    chatMessages.value.push({ sender: "bot", text: botText });
  }, 900);
};

const handleQuickQuestion = (q) => {
  chatMessages.value.push({ sender: "user", text: q });
  setTimeout(() => {
    let botText = "Mẻ dán nặn dâu tây sương hoa trung bình tốn khoảng 4 tiếng nướng và decor để kem bơ tươi giữ form chuẩn nhất.";
    if (q.includes("ở đâu")) {
      botText = "Hệ thống Givral Since 1950 hân hoan có hơn 30 chi nhánh phủ tụ sầm uất tại Sài Gòn, nổi bật nhất vẫn là cơ sở lịch sử Nguyễn Huệ cũ sầm uất hào nhoáng.";
    } else if (q.includes("dâu tây")) {
      botText = "Chúng tôi phối mứt dâu tây miếng ngào mật mía phối kem bơ Isigny nhạt thanh từ trang trại Pháp lừng danh.";
    }
    chatMessages.value.push({ sender: "bot", text: botText });
  }, 800);
};

const openZaloMock = () => {
  alert("Trình duyệt đang điều hướng Quý Khách đến kênh Zalo Chăm Sóc Khách Hàng của Givral Since 1950...");
  activeTab.value = "none";
};

const handlePhoneSubmit = () => {
  if (!phoneInput.value.trim()) return;
  phoneSubmitted.value = true;
  setTimeout(() => {
    phoneSubmitted.value = false;
    phoneInput.value = "";
    activeTab.value = "none";
  }, 4000);
};
</script>

<style scoped>
.bottom-15 {
  bottom: 15% !important;
}
.bottom-18 {
  bottom: 18% !important;
}
.float-buttons-group {
  z-index: 1040;
}
.sidebar-btn-wrapper {
  transition: transform 0.2s ease-in-out;
}
.sidebar-btn-wrapper:hover {
  transform: scale(1.15);
}
.ping-animation {
  animation: bgPulse 2.5s infinite;
}
@keyframes bgPulse {
  0% { transform: scale(1); opacity: 0.7; }
  50% { transform: scale(1.3); opacity: 0; }
  100% { transform: scale(1); opacity: 0; }
}
.chat-messages-box {
  max-height: 250px;
}
.bg-gold-dark {
  background-color: var(--gold-dark);
}
.rounded-top-right-0 {
  border-top-right-radius: 0px !important;
}
.rounded-top-left-0 {
  border-top-left-radius: 0px !important;
}
.text-wrap-pretty {
  text-wrap: pretty;
}
.animate-zoom-in {
  animation: zoomIn 0.25s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}
@keyframes zoomIn {
  from { opacity: 0; transform: scale(0.9) translateY(15px); }
  to { opacity: 1; transform: scale(1) translateY(0); }
}
</style>
