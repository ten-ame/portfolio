<template>
  <component :is="tag" class="game-window">
    <p v-if="title" class="game-window-title">{{ title }}</p>
    <slot />
  </component>
</template>

<script setup>
// 黒いゲーム風ウィンドウ。title を渡すと上に見出し線つきで表示
defineProps({
  title: { type: String, default: '' },
  tag: { type: String, default: 'div' },
})
</script>

<style scoped lang="scss">
@use '@/styles/tokens' as *;

.game-window {
  @include game-window;
  padding: 28px 32px;

  @include sp {
    padding: 20px 20px;
  }
}

.game-window-title {
  margin: 0 0 16px;
  padding-bottom: 8px;
  border-bottom: 2px solid $c-white;
  font-size: 20px;

  @include sp {
    font-size: 17px;
  }
}
</style>
