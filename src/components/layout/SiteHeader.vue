<template>
  <header ref="headerEl" class="header" :class="{ 'is-open': menuOpen || menuClosing }">
    <div class="header-inner">
      <a href="#top" class="logo">
        <PixelSprite name="tuxedo" :width="36" class="logo-cat" />
        <PixelSprite name="gray" :width="36" class="logo-cat logo-cat-2" />
        <span class="logo-text"
          >ねこづれの<br class="sp-only" />
          ぼうけんのしょ</span
        >
      </a>

      <nav class="pc-nav" aria-label="メインメニュー">
        <a v-for="n in pcNav" :key="n.id" :href="'#' + n.id">{{ n.en }}</a>
        <a href="#contact" class="pc-nav-contact">Contact</a>
      </nav>

      <!-- 開く/閉じるは同じボタンでアイコンだけ切りかえ(ロゴとボタンの位置を動かさない) -->
      <button
        ref="menuBtn"
        type="button"
        class="round-btn sp-only"
        :aria-label="menuOpen ? 'メニューを閉じる' : 'メニューを開く'"
        :aria-expanded="menuOpen"
        aria-controls="sp-menu"
        @click="menuOpen = !menuOpen"
      >
        <PixelIcon v-if="menuOpen" name="close" :size="18" color="#ffffff" />
        <PixelIcon v-else name="menu" :size="21" color="#ffffff" />
      </button>
    </div>

    <!-- 背景とバーはパッと出し、「どこへ いく?」の窓だけステータス窓と同じ動きで開閉 -->
    <Transition
      name="menu"
      :duration="menuDuration"
      @before-leave="menuClosing = true"
      @after-leave="menuClosing = false"
    >
      <div v-if="menuOpen" id="sp-menu" class="sp-menu">
        <div class="sp-menu-body">
          <nav class="command" aria-label="メインメニュー">
            <p class="command-title">どこへ いく?</p>
            <a
              v-for="(n, i) in navItems"
              :key="n.id"
              :href="'#' + n.id"
              class="command-item"
              @mouseenter="cur = i"
              @focus="cur = i"
              @click="menuOpen = false"
            >
              <span
                aria-hidden="true"
                class="command-cur blink"
                :style="{ visibility: cur === i ? 'visible' : 'hidden' }"
                >▶&#xFE0E;</span
              >
              <span class="command-en">{{ n.en }}</span>
              <span class="command-ja">{{ n.ja }}</span>
            </a>
          </nav>
        </div>

        <div class="sp-menu-ground">
          <WalkingCats :size="48" :duration="12" class="sp-menu-cats" />
        </div>
      </div>
    </Transition>
  </header>
</template>

<script setup>
import { ref, watch, onMounted, onBeforeUnmount } from 'vue'
import PixelSprite from '@/components/pixel/PixelSprite.vue'
import PixelIcon from '@/components/pixel/PixelIcon.vue'
import WalkingCats from '@/components/pixel/WalkingCats.vue'
import { navItems } from '@/data/profile'

// PC のナビには Making of を出さない(デザインどおり)
const pcNav = navItems.filter((n) => n.id !== 'making' && n.id !== 'contact')

const menuOpen = ref(false)
// 窓が閉じきるまでバーを出しておく(先にバーだけ消えないように)
const menuClosing = ref(false)
// 窓の開閉アニメ(0.28s)のあいだ、メニューを残しておく時間
const reducedMotion =
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
const menuDuration = reducedMotion ? 0 : 280
const cur = ref(0)
const menuBtn = ref(null)
const headerEl = ref(null)

function onKey(e) {
  if (e.key === 'Escape') menuOpen.value = false
}

watch(menuOpen, (open) => {
  document.body.style.overflow = open ? 'hidden' : ''
  if (open) {
    window.addEventListener('keydown', onKey)
  } else {
    window.removeEventListener('keydown', onKey)
    menuBtn.value?.focus()
  }
})

// ヘッダーの高さを --header-h に入れる
// (SPメニューの開始位置 / MVの高さ / ページ内リンクで見出しがヘッダーに隠れない余白 に使う)
let resizeObserver = null
onMounted(() => {
  const setHeight = () =>
    document.documentElement.style.setProperty(
      '--header-h',
      headerEl.value.getBoundingClientRect().height + 'px',
    )
  setHeight()
  resizeObserver = new ResizeObserver(setHeight)
  resizeObserver.observe(headerEl.value)
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKey)
  document.body.style.overflow = ''
  resizeObserver?.disconnect()
})
</script>

<style scoped lang="scss">
@use '@/styles/tokens' as *;

// 重なり順: 作品モーダル(50) > ヘッダー(40) > SPメニュー(30)
// PC: ヘッダー全体が画面上部に追従
// SP: ヘッダーはページ上部に置くだけ。追従するのはメニューボタンのみ(画面を広く使う)
//     メニューを開いたときだけ、ロゴ+背景+下線のバーを画面上部に出す
.header {
  position: relative;
  z-index: 40;
  background: $c-bg;
  border-bottom: 1.5px solid $c-black;

  @include pc {
    position: sticky;
    top: 0;
  }

  // 開いている間はバーを fixed にするので、ページ上の高さはそのまま確保しておく
  @include sp {
    // 下線は fixed のバー側だけに出す(ページ上部で開いたとき、2本が重なって太く見えないように)
    &.is-open {
      height: var(--header-h);
      border-bottom-color: transparent;
    }
  }
}

.header-inner {
  @include container;
  padding-top: 20px;
  padding-bottom: 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;

  // ボタン(48px)が fixed で抜けても高さが変わらないよう 14 + 48 + 14
  @include sp {
    min-height: 76px;
    padding-top: 14px;
    padding-bottom: 14px;

    // メニュー(z-index: 30)はヘッダーの中にあるので、バーはそれより上に
    // 高さはヘッダーと同じ(下線込み)にして、下線をとじているときと同じ位置に引く
    .is-open & {
      position: fixed;
      z-index: 31;
      top: 0;
      left: 0;
      right: 0;
      height: var(--header-h);
      background: $c-bg;
      border-bottom: 1.5px solid $c-black;
    }
  }
}

// SP: メニューボタンだけ画面に固定(ページ上部にあるときと同じ位置)
.header-inner > .round-btn {
  @include sp {
    position: fixed;
    top: 14px;
    right: 20px;
  }
}

.logo {
  display: flex;
  align-items: center;
  gap: 10px;
  color: $c-black;
  text-decoration: none;

  &:hover {
    color: $c-black;
  }
}

.logo-cat-2 {
  margin-left: -8px;
}

.logo-text {
  font-family: $f-dot;
  font-size: 20px;
  letter-spacing: 0.04em;
  line-height: 1.4;

  @include sp {
    font-size: 15px;
    letter-spacing: 0.02em;
  }
}

.logo-cat {
  @include sp {
    width: 30px;
    height: 30px;
  }
}

.sp-only {
  @include pc {
    display: none !important;
  }
}

.pc-nav {
  display: flex;
  align-items: center;
  gap: 28px;
  flex-wrap: wrap;
  font-family: $f-en;
  font-weight: 600;
  font-size: 16px;

  a {
    color: $c-black;
    text-decoration: none;

    &:hover {
      color: $c-blue-text;
    }
  }

  @include sp {
    display: none;
  }
}

// ホバーで「黒の塗り」→「黒い線だけ・背景透明」に
// 線はふだんから付けておき(塗りと同じ黒なので見えない)、ホバーで大きさが変わらないように
.pc-nav-contact {
  display: inline-block;
  padding: 10.5px 22.5px 7.5px;
  background: $c-black;
  color: $c-white !important;
  border: 1.5px solid $c-black;
  border-radius: 999px;
  transition:
    background-color 0.15s ease,
    color 0.15s ease;

  &:hover,
  &:focus-visible {
    background: transparent;
    color: $c-black !important;
  }
}

.round-btn {
  width: 48px;
  height: 48px;
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: $c-black;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

// ===== SP メニュー =====
// ヘッダーのバーの下にメニューを出す(ロゴとボタンは動かさない)
.sp-menu {
  position: fixed;
  inset: 0;
  // 画面の一番上から敷いて、上はヘッダーのバー(z-index が上)で覆う → すき間ができない
  padding-top: var(--header-h, 76px);
  z-index: 30;
  display: flex;
  flex-direction: column;
  overflow-y: auto;
  background-color: $c-bg;
  background-image: radial-gradient(rgba(0, 0, 0, 0.08) 1.2px, transparent 1.4px);
  background-size: 16px 16px;
}

.sp-menu-body {
  padding: 20px 20px 0;
}

.command {
  @include game-window;
  border-radius: 12px;
  padding: 18px 20px 12px;
}

.command-title {
  margin: 0 0 6px;
  padding-bottom: 8px;
  border-bottom: 2px solid $c-white;
  font-size: 18px;
}

.command-item {
  display: flex;
  align-items: center;
  gap: 10px;
  min-height: 52px;
  color: $c-white;
  text-decoration: none;
  border-bottom: 1px dashed #4a4a4a;

  &:last-child {
    border-bottom: 0;
  }

  &:hover {
    color: $c-white;
  }
}

.command-cur {
  flex: 0 0 18px;
  color: $c-gold;
  font-size: 18px;
}

.command-en {
  flex: 1 1 auto;
  font-family: $f-en;
  font-weight: 600;
  font-size: 22px;
  padding-top: 4px;
}

.command-ja {
  flex: 0 0 auto;
  font-size: 13px;
  color: $c-window-sub;
}

.sp-menu-ground {
  margin-top: auto;
  padding: 24px 20px 20px;
}

.sp-menu-cats {
  height: 56px;
  border-bottom: 2px dashed $c-dash;
}

// 開閉: 背景・バーはそのまま、窓だけ縦にカクカク開く/閉じる(global.scss の win-open / win-close)
.menu-enter-active .command {
  transform-origin: center;
  animation: win-open 0.28s steps(4, end) both;
}
.menu-leave-active .command {
  transform-origin: center;
  animation: win-close 0.28s steps(4, end) both;
}

@include reduced {
  .menu-enter-active .command,
  .menu-leave-active .command {
    animation: none;
  }
}
</style>
