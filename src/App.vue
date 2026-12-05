<template>
  <LoadingScreen />
  <SiteHeader />
  <main>
    <HeroSection />
    <WorksSection />
    <AchievementsSection />
    <SkillsSection />
    <MakingSection />
    <AboutSection />
    <ContactSection />
  </main>
  <SiteFooter />
</template>

<script setup>
import LoadingScreen from '@/components/LoadingScreen.vue'
import SiteHeader from '@/components/layout/SiteHeader.vue'
import SiteFooter from '@/components/layout/SiteFooter.vue'
import HeroSection from '@/components/sections/HeroSection.vue'
import WorksSection from '@/components/sections/WorksSection.vue'
import AchievementsSection from '@/components/sections/AchievementsSection.vue'
import SkillsSection from '@/components/sections/SkillsSection.vue'
import MakingSection from '@/components/sections/MakingSection.vue'
import AboutSection from '@/components/sections/AboutSection.vue'
import ContactSection from '@/components/sections/ContactSection.vue'
</script>
