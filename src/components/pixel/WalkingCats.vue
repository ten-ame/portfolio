<template>
  <div class="walking-cats" :style="{ '--walker-size': size + 'px' }">
    <PixelSprite
      name="tuxedo"
      :width="size"
      class="walker"
      :style="{ '--walker-duration': duration + 's' }"
    />
    <PixelSprite
      name="gray"
      :width="size"
      class="walker is-second"
      :style="{ '--walker-duration': duration + 's', '--walker-delay': -duration / 2 + 's' }"
    />
  </div>
</template>

<script setup>
// 地面の上を黒ねことグレーねこが行ったり来たりする
import PixelSprite from './PixelSprite.vue'

defineProps({
  size: { type: Number, default: 48 },
  duration: { type: Number, default: 14 },
})
</script>

<style scoped>
.walking-cats {
  position: relative;
}
</style>
