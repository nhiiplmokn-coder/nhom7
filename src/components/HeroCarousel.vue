<template>
  <section 
    class="position-relative w-100 bg-burgundy-dark overflow-hidden d-flex align-items-center"
    style="height: 550px;"
    @mouseenter="isPlaying = false"
    @mouseleave="isPlaying = true"
    id="hero-carousel"
  >
    <!-- 1. Ken Burns Animated Slides -->
    <div class="position-absolute inset-0 w-100 h-100" style="z-index: 0;">
      <div 
        v-for="(slide, idx) in CAROUSEL_SLIDES" 
        :key="slide.id"
        v-show="idx === activeIndex"
        class="position-absolute inset-0 w-100 h-100"
      >
        <!-- Ken Burns Effect Image container -->
        <div 
          class="w-100 h-100 bg-cover bg-center ken-burns-img"
          :style="{ backgroundImage: `url(${slide.image})`, backgroundSize: 'cover', backgroundPosition: 'center' }"
        ></div>
        <!-- Luxury Vignette and Gradients -->
        <div class="position-absolute inset-0 bg-gradient text-burgundy-dark d-none d-md-block" style="background: linear-gradient(to right, rgba(79, 6, 17, 0.95), rgba(79, 6, 17, 0.5), transparent); z-index: 1;"></div>
        <div class="position-absolute inset-0 bg-gradient text-burgundy-dark d-md-none" style="background: linear-gradient(to top, rgba(79, 6, 17, 0.95), rgba(79, 6, 17, 0.6), rgba(79, 6, 17, 0.2)); z-index: 1;"></div>
        <!-- Delicate bronze grid overlay -->
        <div class="position-absolute inset-0 bg-grid-lines" style="background-image: radial-gradient(rgba(207, 164, 93, 0.08) 1.5px, transparent 1.5px); background-size: 16px 16px; z-index: 2;"></div>
      </div>
    </div>

    <!-- 2. Slide Content Area -->
    <div class="position-relative container-xl px-4 px-md-5 w-100 pt-5 pt-md-0" style="z-index: 10;">
      <div class="max-w-2xl text-cream" style="max-width: 650px;">
        <div v-for="(slide, idx) in CAROUSEL_SLIDES" :key="'content-' + slide.id">
          <div v-if="idx === activeIndex" class="d-flex flex-column gap-3 animate-fade-in">
            <!-- Slide Badge -->
            <div class="d-inline-flex align-items-center gap-2 px-3 py-1 bg-gold-trans border border-gold rounded-pill font-sans text-uppercase text-gold" style="font-size: 11px; width: fit-content;">
              <Compass class="w-3.5 h-3.5 text-gold" />
              <span class="fw-bold tracking-widest">{{ slide.badge }}</span>
            </div>

            <!-- French calligraphic whisper -->
            <span class="font-fuggles text-gold block leading-none select-none" style="font-size: 3rem; margin-bottom: -6px; transform: rotate(-2deg); transform-origin: left;">
              l'art de la pâtisserie depuis 1950
            </span>

            <!-- Majestic Serif Title -->
            <h1 class="font-serif text-cream fw-bold tracking-tight mb-2" style="font-size: 3rem; line-height: 1.15; text-shadow: 0 2px 10px rgba(0,0,0,0.35);">
              {{ slide.title }}
            </h1>

            <!-- Classic Subtitle -->
            <h2 class="font-sans text-gold font-semibold tracking-widest text-uppercase mb-1" style="font-size: 11.5px; letter-spacing: 0.18em;">
              {{ slide.subtitle }}
            </h2>

            <!-- Description -->
            <p class="font-serif text-cream-deep max-w-lg leading-relaxed fw-light text-wrap-pretty" style="font-size: 15px;">
              {{ slide.description }}
            </p>

            <!-- Call to action button -->
            <div class="pt-2">
              <button
                @click="handleActionClick(slide.id)"
                class="btn btn-luxury-gold px-4 py-3 uppercase tracking-wider text-xs fw-extrabold shadow-lg rounded-pill"
              >
                {{ slide.actionText }}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 3. Slide Navigation Controls -->
    <!-- Left Arrow -->
    <button
      @click="handlePrev"
      class="position-absolute start-0 ms-3 p-3 rounded-circle border border-gold bg-dark bg-opacity-50 text-cream hover-gold cursor-pointer"
      style="z-index: 20; top: 50%; transform: translateY(-50%);"
      id="carousel-prev"
      aria-label="Previous Slide"
    >
      <ChevronLeft class="w-5 h-5" />
    </button>

    <!-- Right Arrow -->
    <button
      @click="handleNext"
      class="position-absolute end-0 me-3 p-3 rounded-circle border border-gold bg-dark bg-opacity-50 text-cream hover-gold cursor-pointer"
      style="z-index: 20; top: 50%; transform: translateY(-50%);"
      id="carousel-next"
      aria-label="Next Slide"
    >
      <ChevronRight class="w-5 h-5" />
    </button>

    <!-- 4. Play/Pause and Indicators bar -->
    <div class="position-absolute bottom-4 start-50 translate-middle-x d-flex align-items-center gap-3" style="z-index: 20;">
      <!-- Toggle Play/Pause -->
      <button
        @click="isPlaying = !isPlaying"
        class="text-gold border-0 bg-transparent hover-light cursor-pointer"
        aria-label="isPlaying ? 'Pause Autoflow' : 'Play Autoflow'"
      >
        <Pause v-if="isPlaying" class="w-4 h-4" />
        <Play v-else class="w-4 h-4" />
      </button>

      <!-- Dynamic Pagination dots -->
      <div class="d-flex align-items-center gap-2">
        <button
          v-for="(slide, idx) in CAROUSEL_SLIDES"
          :key="'dot-' + slide.id"
          @click="activeIndex = idx"
          class="indicator-dot rounded-pill overflow-hidden border-0 cursor-pointer"
          :style="{ width: activeIndex === idx ? '36px' : '8px', height: '8px', transition: 'width 0.3s ease' }"
          :class="activeIndex === idx ? 'bg-gold' : 'bg-secondary'"
        ></button>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, onUnmounted, watch } from "vue";
import { ChevronLeft, ChevronRight, Play, Pause, Compass } from "lucide-vue-next";
import { CAROUSEL_SLIDES } from "../data";

const emit = defineEmits(["learnMoreClick"]);

const activeIndex = ref(0);
const isPlaying = ref(true);
let autoPlayInterval = null;

const totalSlides = CAROUSEL_SLIDES.length;

const handleNext = () => {
  activeIndex.value = (activeIndex.value + 1) % totalSlides;
};

const handlePrev = () => {
  activeIndex.value = (activeIndex.value - 1 + totalSlides) % totalSlides;
};

const startAutoPlay = () => {
  stopAutoPlay();
  autoPlayInterval = setInterval(() => {
    handleNext();
  }, 7000);
};

const stopAutoPlay = () => {
  if (autoPlayInterval) {
    clearInterval(autoPlayInterval);
    autoPlayInterval = null;
  }
};

onMounted(() => {
  if (isPlaying.value) {
    startAutoPlay();
  }
});

onUnmounted(() => {
  stopAutoPlay();
});

watch(isPlaying, (newVal) => {
  if (newVal) {
    startAutoPlay();
  } else {
    stopAutoPlay();
  }
});

const handleActionClick = (slideId) => {
  if (slideId === "slide-2") {
    emit("learnMoreClick", "banh-kem");
  } else if (slideId === "slide-1") {
    emit("learnMoreClick", "banh-ngot");
  } else {
    emit("learnMoreClick", "all");
  }
};
</script>

<style scoped>
.bg-gold-trans {
  background-color: rgba(207, 164, 93, 0.15);
}
.ken-burns-img {
  animation: kenburns 15s ease-out infinite alternate;
}
.hover-gold:hover {
  border-color: var(--gold) !important;
  color: var(--gold) !important;
}
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(15px); }
  to { opacity: 1; transform: translateY(0); }
}
.animate-fade-in {
  animation: fadeIn 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}
</style>
