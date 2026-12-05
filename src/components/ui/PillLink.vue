<template>
  <a
    class="pill"
    :href="href"
    :style="{ background: bg }"
    v-bind="external ? { target: '_blank', rel: 'noopener' } : {}"
  >
    <slot />
    <span class="pill-icon" :style="{ background: iconBg }">
      <PixelIcon :name="icon" :size="16" color="#000000" />
    </span>
  </a>
</template>

<script setup>
// 右に丸いアイコンがつく、角丸のボタン型リンク
import PixelIcon from '@/components/pixel/PixelIcon.vue'

defineProps({
  href: { type: String, required: true },
  bg: { type: String, default: '#ffffff' },
  iconBg: { type: String, default: '#ddd2f5' },
  icon: { type: String, default: 'arrowRight' },
  external: { type: Boolean, default: false },
})
</script>

<style scoped lang="scss">
@use '@/styles/tokens' as *;

.pill {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 8px 8px 8px 28px;
  border: 1.5px solid $c-black;
  border-radius: 999px;
  color: $c-black;
  font-weight: 700;
  font-size: 16px;
  text-decoration: none;
  transition:
    transform 0.15s ease,
    box-shadow 0.15s ease;

  &:hover {
    color: $c-black;
    transform: translateY(-2px);
    box-shadow: 0 3px 0 $c-black;
  }

  @include sp {
    padding-left: 24px;
    font-size: 15px;
  }

  @include reduced {
    transition: none;
    &:hover {
      transform: none;
    }
  }
}

.pill-icon {
  flex: 0 0 auto;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  border: 1.5px solid $c-black;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}
</style>
