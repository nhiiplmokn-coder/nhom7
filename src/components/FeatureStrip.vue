<template>
  <section class="bg-burgundy text-cream position-relative py-5 px-3 px-md-5 border-top border-bottom border-gold" style="border-width: 2px !important;">
    <!-- Decorative gold background motif -->
    <div class="position-absolute inset-0 bg-motif pointer-events-none" style="background-image: radial-gradient(rgba(207, 164, 93, 0.05) 1px, transparent 1px); background-size: 20px 20px;"></div>
    
    <div class="container-xl position-relative z-1">
      <div class="row g-4 justify-content-center">
        <div 
          v-for="(item, index) in FEATURE_ITEMS" 
          :key="item.id"
          class="col-12 col-sm-6 col-lg-3"
        >
          <div 
            class="d-flex flex-column align-items-center text-center p-3 rounded-3 hover-card cursor-pointer border border-transparent h-100 transition"
            :id="`feature-card-${index}`"
          >
            <!-- Glowing Icon Wrapper -->
            <div class="position-relative mb-3">
              <div class="icon-glow position-absolute inset-0 bg-gold rounded-circle blur opacity-0"></div>
              <div class="icon-circle rounded-circle border border-gold-light d-flex align-items-center justify-content-center bg-burgundy-dark text-cream font-bold" style="width: 56px; height: 56px;">
                <component :is="iconMap[item.iconName] || Award" class="w-6 h-6 stroke-1.5" />
              </div>
            </div>

            <!-- 5-Star Rating Displays -->
            <div class="d-flex align-items-center gap-1 mb-2">
              <Star 
                v-for="i in 5" 
                :key="i" 
                class="w-3.5 h-3.5 fill-gold text-gold" 
              />
            </div>

            <!-- Title & Description -->
            <h3 class="font-serif h5 text-gold tracking-wide mb-2">
              {{ item.title }}
            </h3>
            <p class="font-sans text-xs text-cream-deep leading-relaxed fw-light max-w-sm" style="max-width: 240px; opacity: 0.85;">
              {{ item.description }}
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { Sparkles, ChefHat, Heart, Award, Star } from "lucide-vue-next";
import { FEATURE_ITEMS } from "../data";

const iconMap = {
  Sparkles: Sparkles,
  ChefHat: ChefHat,
  Heart: Heart,
  Award: Award,
};
</script>

<style scoped>
.hover-card:hover {
  background-color: rgba(79, 6, 17, 0.6) !important;
  border-color: rgba(207, 164, 93, 0.35) !important;
  transform: translateY(-5px);
  box-shadow: 0 10px 30px -15px rgba(207, 164, 93, 0.4);
}
.hover-card:hover .icon-circle {
  border-color: var(--gold) !important;
  color: var(--gold) !important;
}
.stroke-1.5 {
  stroke-width: 1.5;
}
</style>
