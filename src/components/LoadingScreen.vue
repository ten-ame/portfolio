<template>
  <Transition name="loading">
    <div
      v-if="visible"
      class="loading"
      role="status"
      aria-live="polite"
      aria-label="よみこみ中"
      @click="close"
    >
      <div class="loading-inner">
        <p class="loading-text">
          NOW LOADING<span class="loading-dots" aria-hidden="true"
            ><span>.</span><span>.</span><span>.</span></span
          >
        </p>
        <WalkingCats :size="48" :duration="4" class="loading-cats" />
        <div class="loading-gauge" aria-hidden="true">
          <div class="loading-gauge-fill" />
        </div>
        <p class="loading-skip">
          <span class="pc-only">クリック</span><span class="sp-only">タップ</span>で スキップ
        </p>
      </div>
    </div>
  </Transition>
</template>

<script setup>
// はじめて開いたときだけのローディング画面
// - 同じセッション中は1回だけ(sessionStorage)。ページを再読み込みしても待たせない
// - フォントの読み込みを待ちつつ、最低 1.8秒・最長 2.2秒 で閉じる(ゲージが伸びきったら)
// - クリックかキーでスキップ / 「視差効果を減らす」設定の人には出さない
import { ref, onMounted, onBeforeUnmount } from 'vue'
import WalkingCats from '@/components/pixel/WalkingCats.vue'

const KEY = 'neko-loading-shown'
const MIN_MS = 1800
const MAX_MS = 2200

const reduced =
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
let alreadyShown = false
try {
  alreadyShown = sessionStorage.getItem(KEY) === '1'
} catch {
  // sessionStorage が使えない環境では毎回出す
}

const visible = ref(!reduced && !alreadyShown)
let maxTimer = null

function close() {
  if (!visible.value) return
  visible.value = false
  clearTimeout(maxTimer)
  document.body.style.overflow = ''
  window.removeEventListener('keydown', close)
  try {
    sessionStorage.setItem(KEY, '1')
  } catch {
    // 保存できなくても表示には影響しない
  }
}

onMounted(async () => {
  if (!visible.value) return
  document.body.style.overflow = 'hidden'
  window.addEventListener('keydown', close)
  maxTimer = setTimeout(close, MAX_MS)
  const start = performance.now()
  await document.fonts.ready
  const rest = MIN_MS - (performance.now() - start)
  setTimeout(close, Math.max(0, rest))
})

onBeforeUnmount(() => {
  clearTimeout(maxTimer)
  window.removeEventListener('keydown', close)
})
</script>

<style scoped lang="scss">
@use '@/styles/tokens' as *;

// 背景はヒーローと同じ明るいドット柄(黒ねこのてんが背景に溶けないように / 終わったらトップへ自然につながる)
.loading {
  position: fixed;
  inset: 0;
  z-index: 100;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: $c-bg;
  background-image: radial-gradient(rgba(0, 0, 0, 0.07) 1.2px, transparent 1.4px);
  background-size: 20px 20px;
  color: $c-black;
  font-family: $f-dot;
  cursor: pointer;
}

.pc-only {
  @include sp {
    display: none;
  }
}
.sp-only {
  @include pc {
    display: none;
  }
}

.loading-inner {
  width: min(280px, 80vw);
  text-align: center;
}

.loading-text {
  margin: 0 0 12px;
  font-family: $f-en;
  font-weight: 700;
  font-size: 20px;
  letter-spacing: 0.2em;
}

// 「...」が1つずつ増える
.loading-dots span {
  animation: loading-dot 1.2s steps(1, end) infinite;

  &:nth-child(2) {
    animation-delay: 0.3s;
  }
  &:nth-child(3) {
    animation-delay: 0.6s;
  }
}
@keyframes loading-dot {
  0% {
    opacity: 0;
  }
  25% {
    opacity: 1;
  }
}

// てんとあめが歩く通り道
.loading-cats {
  height: 52px;
  margin-bottom: 8px;
  border-bottom: 2px dashed $c-dash;
}

// ドットのゲージ(1.8秒でカクカク伸びる。MIN_MS とそろえる)
.loading-gauge {
  height: 14px;
  border: 2px solid $c-black;
  background: $c-white;
}
.loading-gauge-fill {
  height: 100%;
  background: repeating-linear-gradient(90deg, $c-blue 0 10px, transparent 10px 12px);
  animation: loading-gauge 1.8s steps(16, end) both;
}
@keyframes loading-gauge {
  from {
    width: 0;
  }
  to {
    width: 100%;
  }
}

.loading-skip {
  margin: 14px 0 0;
  font-size: 12px;
  color: $c-sub;
}

// 閉じるときは、カクカク3段階で消える
.loading-leave-active {
  transition: opacity 0.3s steps(3, end);
}
.loading-leave-to {
  opacity: 0;
}
</style>
