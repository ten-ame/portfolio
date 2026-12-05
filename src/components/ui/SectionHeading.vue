<template>
  <div class="heading">
    <p class="heading-label">
      <PixelIcon name="star" :size="14" color="#f4da49" />{{ no }} / {{ ja }}
    </p>
    <h2 class="heading-title">{{ en }}</h2>
  </div>
</template>

<script setup>
import PixelIcon from '@/components/pixel/PixelIcon.vue'

defineProps({
  no: { type: String, required: true },
  ja: { type: String, required: true },
  en: { type: String, required: true },
})
</script>

<style scoped lang="scss">
@use '@/styles/tokens' as *;

.heading-label {
  margin: 0 0 4px;
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  font-weight: 700;
  color: $c-blue-text;
}

.heading-title {
  margin: 0;
  font-family: $f-en;
  font-size: 64px;
  line-height: 1.1;
  font-weight: 700;
  color: $c-black;
  letter-spacing: 0.02em;

  @include sp {
    font-size: 40px;
  }
}
</style>
