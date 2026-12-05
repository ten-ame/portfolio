<template>
  <div
    ref="el"
    class="dotbar"
    :style="{ height: height + 'px' }"
    role="meter"
    :aria-label="label || undefined"
    aria-valuemin="0"
    aria-valuemax="100"
    :aria-valuenow="pct"
  >
    <div
      class="dotbar-fill"
      :style="{
        width: (shown ? pct : 0) + '%',
        transitionDelay: delay + 'ms',
        background: `repeating-linear-gradient(90deg, ${color} 0 10px, transparent 10px 12px)`,
      }"
    />
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'

// ドットで区切られたゲージ。画面に入ったら 0 → pct までのびる
defineProps({
  pct: { type: Number, required: true },
  color: { type: String, default: '#78bfe3' },
  height: { type: Number, default: 12 },
  label: { type: String, default: '' },
  // のびはじめるまでの待ち(ms)。ならんだゲージを順番に動かすとき用
  delay: { type: Number, default: 0 },
})

const el = ref(null)
const shown = ref(false)
let observer = null

onMounted(() => {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (reduced || !('IntersectionObserver' in window)) {
    shown.value = true
    return
  }
  // 一度画面に入ったら、それきり(スクロールで戻っても動かしなおさない)
  observer = new IntersectionObserver(
    ([entry]) => {
      if (!entry.isIntersecting) return
      shown.value = true
      observer.disconnect()
    },
    { threshold: 0.6 },
  )
  observer.observe(el.value)
})

onBeforeUnmount(() => observer?.disconnect())
</script>

<style scoped>
.dotbar {
  border: 2px solid #ffffff;
}
.dotbar-fill {
  height: 100%;
  /* カクカク進むゲームのゲージ風 */
  transition: width 1s steps(16, end);
}

@media (prefers-reduced-motion: reduce) {
  .dotbar-fill {
    transition: none;
  }
}
</style>
