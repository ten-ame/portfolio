<template>
  <Teleport to="body">
    <div class="overlay" @click.self="emit('close')">
      <div ref="dialog" class="wm" role="dialog" aria-modal="true" aria-labelledby="wm-title">
        <!-- Top bar -->
        <div class="wm-bar">
          <p class="wm-bar-text">
            <span aria-hidden="true" style="color: #f4da49">▶ </span>{{ item.title }}
            <span class="nowrap">を しらべた!</span>
          </p>
          <button type="button" class="wm-close wm-btn" aria-label="閉じる" @click="emit('close')">
            <PixelIcon name="close" :size="16" color="#000000" />
          </button>
        </div>

        <div class="wm-body" :class="{ 'is-lp': item.kind === 'lp' }">
          <div class="wm-head">
            <div class="wm-meta">
              <span class="chip" :style="{ background: item.chip }">{{ item.tag }}</span>
              <span class="wm-counter">{{ counter }}</span>
            </div>
            <h2 id="wm-title" class="wm-title">{{ item.title }}</h2>
          </div>

          <div class="wm-col wm-col-media">
            <!-- コーディング: OGP画像 -->
            <div v-if="item.kind === 'code'" class="media">
              <img
                loading="lazy"
                decoding="async"
                v-if="item.ogp"
                class="ogp-img"
                :src="item.ogp"
                :alt="`${item.title} のOGP画像`"
              />
              <div v-else class="ogp-img dummy" :style="{ background: item.tint }">
                <span class="dummy-label">OGP画像(1200×630)</span>
              </div>
            </div>

            <!-- LPデザイン: 縦長画像をスクロール -->
            <div v-else-if="item.kind === 'lp'" class="media">
              <div class="screen screen-lp">
                <p class="screen-label">
                  <span aria-hidden="true" style="color: #f4da49">▶ </span>LP の ぜんたい(SP)
                </p>
                <div class="screen-view" style="background: #f2f2f2">
                  <div
                    class="screen-scroll"
                    tabindex="0"
                    aria-label="LPの全体画像(スクロールできます)"
                    @scroll="onScroll('lp', $event)"
                  >
                    <img
                      loading="lazy"
                      decoding="async"
                      v-if="item.shots?.lp"
                      :src="item.shots.lp"
                      alt=""
                    />
                    <template v-else>
                      <div
                        v-for="b in lpBlocks"
                        :key="b.label"
                        class="dummy"
                        :style="{ height: b.h + 'px', background: b.bg }"
                      >
                        <span class="dummy-label">{{ b.label }}</span>
                        <span class="dummy-line" />
                        <span class="dummy-line dummy-line-short" />
                      </div>
                    </template>
                  </div>
                  <div class="screen-fade screen-fade-gray" aria-hidden="true" />
                  <div v-if="!scrolled.lp" class="scroll-hint" aria-hidden="true">
                    <span class="bob">▲▼</span>なかを スクロール
                  </div>
                </div>
              </div>
            </div>

            <!-- バナー: 一覧 + 拡大 -->
            <div v-else class="media">
              <div v-if="bSel" class="banner-big pop">
                <div class="banner-big-head">
                  <p>バナー {{ bannerSel + 1 }} / {{ n }}</p>
                  <button type="button" class="wm-btn ghost-btn" @click="bannerSel = null">
                    Bボタン:いちらんへ
                  </button>
                </div>
                <div class="banner-big-stage">
                  <div
                    class="banner-big-img"
                    :style="{
                      aspectRatio: bSel.ratio,
                      width: bigW(bSel.ratio),
                      background: bSel.bg,
                    }"
                  >
                    <img
                      loading="lazy"
                      decoding="async"
                      v-if="bSel.src"
                      :src="bSel.src"
                      :alt="bSel.media + ' ' + bSel.size"
                    />
                    <template v-else>{{ bSel.size }}</template>
                  </div>
                </div>
                <dl class="banner-big-info">
                  <div>
                    <dt>サイズ</dt>
                    <dd>{{ bSel.size }}</dd>
                  </div>
                  <div>
                    <dt>ばいたい</dt>
                    <dd>
                      {{ bSel.media
                      }}<span v-if="bSel.self" class="self-tag self-tag-dark">自主制作</span>
                    </dd>
                  </div>
                  <div>
                    <dt>もくてき</dt>
                    <dd>{{ bSel.purpose }}</dd>
                  </div>
                </dl>
                <div class="banner-big-nav">
                  <button
                    type="button"
                    class="wm-btn ghost-btn"
                    aria-label="前のバナー"
                    @click="bannerSel = (bannerSel - 1 + n) % n"
                  >
                    <span style="color: #f4da49">◀</span> まえ
                  </button>
                  <button
                    type="button"
                    class="wm-btn ghost-btn"
                    aria-label="次のバナー"
                    @click="bannerSel = (bannerSel + 1) % n"
                  >
                    つぎ <span style="color: #f4da49">▶</span>
                  </button>
                </div>
              </div>
              <template v-else>
                <div class="banner-grid">
                  <button
                    v-for="(b, i) in banners"
                    :key="i"
                    type="button"
                    class="wm-thumb"
                    :aria-label="`バナー ${i + 1}: ${b.media} ${b.size} を拡大して見る`"
                    @click="bannerSel = i"
                  >
                    <span class="wm-thumb-box" :class="{ 'is-wide': ratioOf(b.ratio) > 2 }">
                      <span
                        class="wm-thumb-img"
                        :style="{ aspectRatio: b.ratio, width: thumbW(b.ratio), background: b.bg }"
                      >
                        <img loading="lazy" decoding="async" v-if="b.src" :src="b.src" alt="" />
                        <template v-else>{{ b.size }}</template>
                      </span>
                    </span>
                    <!-- 媒体名は「(」の手前でだけ折り返す(例: Webサイト / (キャンペーン))。自主制作はその横に -->
                    <span class="wm-thumb-label"
                      ><span v-for="(part, k) in b.media.split(/(?=\()/)" :key="k" class="phrase">{{
                        part
                      }}</span
                      ><span v-if="b.self" class="self-tag">自主制作</span></span
                    >
                  </button>
                </div>
                <p class="banner-hint">クリックで おおきく みられます</p>
              </template>
            </div>
            <div v-if="item.kind === 'code'" class="wm-links">
              <a :href="item.url" class="site-link" target="_blank" rel="noopener">
                サイトを見る
                <span class="site-link-icon"
                  ><PixelIcon name="arrowRight" :size="14" color="#000000"
                /></span>
              </a>
            </div>

            <!-- 担当範囲など + 目的
                 コーディング: 左カラム(画像の下) / LP・バナー: 画像が高いので右カラム(工夫したポイントの上) -->
            <div v-if="item.kind === 'code'" class="wm-about">
              <!-- Facts -->
              <div class="facts">
                <div
                  v-for="f in facts"
                  :key="f.label"
                  class="fact"
                  :class="{ 'fact-wide': f.label === '担当範囲' }"
                >
                  <p class="fact-label">{{ f.label }}</p>
                  <p class="fact-value">
                    <template v-for="(part, k) in splitSlash(f.value)" :key="k"
                      ><span class="fact-part">{{ part }}</span
                      >{{ ' ' }}</template
                    >
                  </p>
                </div>
              </div>

              <!-- 目的: 書いてある作品だけ(コーディングは書かない) -->
              <template v-if="item.purpose">
                <h3 class="wm-h3">
                  {{ item.kind === 'banner' ? '制作の目的' : '制作の目的・ターゲット' }}
                </h3>
                <p class="wm-purpose">{{ item.purpose }}</p>
              </template>
            </div>
          </div>

          <div class="wm-col wm-col-info">
            <div v-if="item.kind !== 'code'" class="wm-about">
              <!-- Facts -->
              <div class="facts">
                <div v-for="f in facts" :key="f.label" class="fact">
                  <p class="fact-label">{{ f.label }}</p>
                  <p class="fact-value">
                    <template v-for="(part, k) in splitSlash(f.value)" :key="k"
                      ><span class="fact-part">{{ part }}</span
                      >{{ ' ' }}</template
                    >
                  </p>
                </div>
              </div>

              <!-- 目的: 書いてある作品だけ(コーディングは書かない) -->
              <template v-if="item.purpose">
                <h3 class="wm-h3">
                  {{ item.kind === 'banner' ? '制作の目的' : '制作の目的・ターゲット' }}
                </h3>
                <p class="wm-purpose">{{ item.purpose }}</p>
              </template>
            </div>

            <h3 class="wm-h3">工夫したポイント</h3>
            <div class="points">
              <div v-for="(p, i) in item.points" :key="i" class="point">
                <p class="point-no" :style="{ background: item.chip }">POINT {{ i + 1 }}</p>
                <p class="point-title">{{ p.title }}</p>
                <p class="point-body">{{ p.body }}</p>
              </div>
            </div>
          </div>
        </div>

        <div class="wm-pager">
          <button
            type="button"
            class="wm-btn pager-btn"
            aria-label="前の作品"
            @click="emit('prev')"
          >
            ◀ まえ
          </button>
          <button
            type="button"
            class="wm-btn pager-btn"
            aria-label="次の作品"
            @click="emit('next')"
          >
            つぎ ▶
          </button>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script setup>
import { ref, computed, watch, onMounted, onBeforeUnmount, nextTick } from 'vue'
import PixelIcon from '@/components/pixel/PixelIcon.vue'
import { banners } from '@/data/works'

const props = defineProps({
  item: { type: Object, required: true },
  counter: { type: String, default: '' },
})
const emit = defineEmits(['close', 'prev', 'next'])

const dialog = ref(null)
const bannerSel = ref(null)
const scrolled = ref({})

// 作品が切りかわったら、拡大表示やスクロール状態をリセット
watch(
  () => props.item.id,
  () => {
    bannerSel.value = null
    scrolled.value = {}
    dialog.value?.parentElement?.scrollTo?.(0, 0)
    dialog.value?.querySelectorAll('.wm-col').forEach((el) => el.scrollTo?.(0, 0))
  },
)

// 「HTML / SCSS / jQuery」のような値は「 / 」ごとにかたまりにして、区切りの位置で折り返す
const splitSlash = (v) =>
  String(v ?? '')
    .split(' / ')
    .map((part, i, arr) => (i < arr.length - 1 ? part + ' /' : part))

const facts = computed(() => {
  const it = props.item
  const base = [{ label: '担当範囲', value: it.role }]
  if (it.kind === 'code')
    return [...base, { label: '使用技術', value: it.tech }, { label: '制作期間', value: it.period }]
  if (it.kind === 'lp')
    return [
      ...base,
      { label: '使用ツール', value: it.tech },
      { label: '制作期間', value: it.period },
    ]
  return [...base, { label: '使用ツール', value: it.tech }]
})

const lpBlocks = computed(() => [
  { label: 'ファーストビュー', h: 460, bg: props.item.tint },
  { label: 'お悩み・共感', h: 340, bg: '#ffffff' },
  { label: '特徴 1・2・3', h: 520, bg: '#f2f2f2' },
  { label: 'お客様の声', h: 380, bg: '#ffffff' },
  { label: 'よくある質問', h: 360, bg: '#f2f2f2' },
  { label: 'CTA(お申し込み)', h: 260, bg: props.item.chip },
  { label: 'フッター', h: 160, bg: '#333333' },
])

const ratioOf = (r) => {
  const [a, b] = r.split('/').map(parseFloat)
  return a / b
}
const thumbW = (r) => (ratioOf(r) >= 1 ? '88%' : Math.round(88 * ratioOf(r)) + '%')
// 拡大表示の枠: 高さ(--big-h) × 比率で、バナーの大きさぴったりに(横にはみ出すときは 92% まで)
// こうすると枠の余白に背景色が見えず、どのサイズも暗いステージにバナーだけが乗る
const bigW = (r) => `min(92%, calc(var(--big-h) * ${ratioOf(r).toFixed(4)}))`
const bSel = computed(() => (bannerSel.value === null ? null : banners[bannerSel.value]))
const n = banners.length

function onScroll(key, e) {
  if (e.target.scrollTop > 8) scrolled.value = { ...scrolled.value, [key]: true }
}

function onKey(e) {
  if (e.key === 'Escape') emit('close')
  if (e.key === 'Tab') trapFocus(e)
}

// モーダルの中だけで Tab が回るように
function trapFocus(e) {
  const els = dialog.value?.querySelectorAll('button, a[href], [tabindex="0"]')
  if (!els?.length) return
  const first = els[0]
  const last = els[els.length - 1]
  if (e.shiftKey && document.activeElement === first) {
    e.preventDefault()
    last.focus()
  } else if (!e.shiftKey && document.activeElement === last) {
    e.preventDefault()
    first.focus()
  }
}

onMounted(async () => {
  document.body.style.overflow = 'hidden'
  window.addEventListener('keydown', onKey)
  await nextTick()
  dialog.value?.querySelector('.wm-close')?.focus()
})
onBeforeUnmount(() => {
  document.body.style.overflow = ''
  window.removeEventListener('keydown', onKey)
})
</script>

<style scoped lang="scss">
@use '@/styles/tokens' as *;

.overlay {
  position: fixed;
  inset: 0;
  z-index: 50;
  background: rgba(0, 0, 0, 0.55);
  overflow-y: auto;
  padding: 48px 24px;
  animation: pop 0.2s steps(2, end) both;

  @include sp {
    padding: 24px 10px;
  }
}

.wm {
  max-width: 720px;
  margin: 0 auto;
  background: $c-white;
  border: 1.5px solid $c-black;
  border-radius: 28px;
  overflow: hidden;
  color: $c-ink;
  line-height: 1.8;

  @include sp {
    border-radius: 20px;
  }
}

.wm-btn {
  cursor: pointer;
}

.wm-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 14px 14px 14px 24px;
  background: $c-window;
  color: $c-white;
  font-family: $f-dot;

  @include sp {
    padding-left: 18px;
  }
}

// 「を しらべた!」は途中で折り返さない(折り返すときは丸ごと次の行へ)
.nowrap {
  white-space: nowrap;
}

.wm-bar-text {
  margin: 0;
  min-width: 0;
  font-size: 18px;
  line-height: 1.5;

  @include sp {
    font-size: 15px;
  }
}

.wm-close {
  flex: 0 0 auto;
  width: 44px;
  height: 44px;
  padding: 0;
  border-radius: 50%;
  background: $c-white;
  border: 1.5px solid $c-black;
  display: flex;
  align-items: center;
  justify-content: center;
}

.wm-body {
  padding: 28px 24px 24px;

  @include sp {
    padding: 20px 18px 18px;
  }
}

.wm-meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 8px;
}

// 日本語の字面が下に寄って見えるので、上下の余白で 1px 持ち上げる
.chip {
  display: inline-block;
  padding: 1px 12px 3px;
  border: 1.5px solid $c-black;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 700;
  color: $c-black;
}

.wm-counter {
  font-family: $f-en;
  font-size: 14px;
  font-weight: 600;
  color: $c-sub;
}

.wm-title {
  margin: 0 0 20px;
  font-size: 28px;
  line-height: 1.4;
  font-weight: 700;
  color: $c-black;

  @include sp {
    font-size: 22px;
  }
}

// ===== メディア =====
.media {
  margin-bottom: 24px;
}

.screen {
  @include game-window;
  padding: 0 8px 8px;
}
.media .ogp-img {
  display: block;
  &.dummy {
    display: flex;
  }
  width: 100%;
  max-width: 640px;
  margin: 0 auto;
  border: 1.5px solid $c-black;
  aspect-ratio: 1200 / 630;
  object-fit: cover;
}

.screen-lp {
  width: 300px;
  max-width: 100%;
  margin: 0 auto;

  @include sp {
    width: 260px;
  }

  .screen-scroll {
    aspect-ratio: 9 / 16;
  }
}

.screen-label {
  margin: 0;
  padding: 6px 4px;
  font-size: 14px;
  line-height: 1.5;
}

.screen-view {
  position: relative;
  border-radius: 6px;
  overflow: hidden;
  background: $c-white;
}

.screen-scroll {
  overflow-y: auto;
  scrollbar-width: thin;
  scrollbar-color: $c-dash $c-bg;

  img {
    display: block;
    width: 100%;
    height: auto;
  }
}

.screen-fade {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 40px;
  background: linear-gradient(rgba(255, 255, 255, 0), rgba(255, 255, 255, 0.95));
  pointer-events: none;
}
.screen-fade-gray {
  height: 56px;
  background: linear-gradient(rgba(242, 242, 242, 0), rgba(242, 242, 242, 1));
}

.dummy {
  border-bottom: 1px dashed $c-line;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 6px;
  text-align: center;
  font-size: 13px;
  color: $c-black;
}
.dummy-label {
  font-weight: 700;
}
.dummy-line {
  display: block;
  width: 55%;
  height: 8px;
  border-radius: 999px;
  background: rgba(0, 0, 0, 0.12);
}
.dummy-line-short {
  width: 40%;
  background: rgba(0, 0, 0, 0.08);
}

.scroll-hint {
  position: absolute;
  left: 50%;
  bottom: 10px;
  transform: translateX(-50%);
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 10px;
  background: rgba(31, 31, 31, 0.9);
  border: 2px solid $c-white;
  border-radius: 999px;
  box-shadow: 0 0 0 1.5px $c-black;
  color: $c-white;
  font-family: $f-dot;
  font-size: 12px;
  line-height: 1.4;
  white-space: nowrap;
  pointer-events: none;
}
.bob {
  display: inline-block;
  color: $c-gold;
  animation: bob 1s steps(2, end) infinite;
}
@keyframes bob {
  0% {
    transform: translateY(-1px);
  }
  100% {
    transform: translateY(1px);
  }
}

// ===== バナー =====
.banner-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;

  @include sp {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

.wm-thumb {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 6px;
  padding: 8px;
  background: $c-white;
  border: 1.5px solid $c-black;
  border-radius: 14px;
  text-align: left;
  cursor: pointer;
  transition:
    transform 0.15s ease,
    box-shadow 0.15s ease;

  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 4px 0 $c-black;
  }

  @include reduced {
    transition: none;
    &:hover {
      transform: none;
    }
  }
}
// 横長バナーは枠も横長に(正方形だと上下が空いて小さく見える)
.wm-thumb-box.is-wide {
  aspect-ratio: 9 / 4;
}
.wm-thumb-box {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  aspect-ratio: 1 / 1;
  border-radius: 8px;
  background: $c-yellow-tint;
}
.wm-thumb-img {
  display: flex;
  align-items: center;
  justify-content: center;
  max-height: 88%;
  border: 1px solid $c-black;
  font-size: 11px;
  color: $c-black;
  overflow: hidden;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
}
// 自主制作のラベル(実案件と見分けられるように。目立ちすぎないよう控えめに)
.self-tag {
  display: inline-block;
  margin-left: 6px;
  // 日本語の字面が下に寄るので、高さ(17px)はそのままで文字を少し持ち上げる
  padding: 0 7px 1px;
  border-radius: 999px;
  background: rgba(0, 0, 0, 0.06);
  color: $c-sub;
  font-family: $f-body;
  font-size: 10px;
  font-weight: 500;
  line-height: 1.6;
  vertical-align: 1px;
  white-space: nowrap;
}
// 拡大表示(黒いウィンドウ)の「ばいたい」の横に置くとき
.self-tag-dark {
  background: rgba(255, 255, 255, 0.12);
  color: $c-window-sub;
}
.phrase {
  display: inline-block;
}

.wm-thumb-label {
  font-size: 12px;
  font-weight: 700;
  color: $c-black;
  line-height: 1.4;
}
.banner-hint {
  margin: 8px 0 0;
  text-align: center;
  font-size: 13px;
  color: $c-sub;
}

.banner-big {
  @include game-window;
  padding: 16px;
  --big-h: 300px;

  @include sp {
    --big-h: 220px;
  }
}
.banner-big-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 12px;
  padding-bottom: 8px;
  border-bottom: 2px solid $c-white;

  p {
    margin: 0;
    font-size: 16px;
    white-space: nowrap;
  }
}
.banner-big-stage {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 320px;
  margin-bottom: 12px;
  background: #2c2c2c;
  border-radius: 8px;

  @include sp {
    height: 240px;
  }
}
.banner-big-img {
  position: relative;
  max-height: 100%;
  max-width: 92%;
  border: 1.5px solid $c-black;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  font-family: $f-body;
  font-size: 13px;
  color: $c-black;
  overflow: hidden;

  img {
    width: 100%;
    height: 100%;
    object-fit: contain;
  }
}
.banner-big-info {
  margin: 0 0 12px;
  font-size: 15px;
  line-height: 1.9;

  div {
    display: flex;
    gap: 12px;
  }
  dt {
    flex: 0 0 4.5em;
    color: $c-window-sub;
  }
  dd {
    margin: 0;
  }
}
.banner-big-nav {
  display: flex;
  justify-content: space-between;
  gap: 8px;
  padding-top: 8px;
  border-top: 2px dashed #8a8a8a;
}
.ghost-btn {
  min-height: 40px;
  padding: 4px 10px;
  background: none;
  border: 0;
  color: $c-white;
  font-family: $f-dot;
  font-size: 15px;

  .banner-big-head & {
    color: $c-window-sub;
    font-size: 14px;
    white-space: nowrap; // 「Bボタン:いちらんへ」を途中で折り返さない
  }

  // まえ / つぎ: ドット文字の字面が下に寄るので 1px 持ち上げる
  .banner-big-nav & {
    padding: 3px 10px 5px;
  }
}

// ===== テキスト =====
.facts {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-bottom: 28px;
}
// コーディング作品の担当範囲は、横いっぱいにして1行で見せる
.fact.fact-wide {
  flex-basis: 100%;
}
.fact {
  flex: 1 1 130px;
  min-width: 0;
  padding: 12px 16px;
  border: 1.5px solid $c-black;
  border-radius: 16px;

  p {
    margin: 0;
  }
}
.fact-label {
  font-size: 12px;
  font-weight: 700;
  color: $c-blue-text;
}
.fact-part {
  display: inline-block;
}
.fact-value {
  font-size: 14px;
  color: $c-black;
}

.wm-h3 {
  margin: 0 0 8px;
  font-size: 18px;
  color: $c-black;
}
.wm-purpose {
  margin: 0 0 28px;
  font-size: 15px;
}

.points {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-bottom: 28px;
}
// 「POINT 1」とタイトルを同じ行に並べ、説明はその下に全幅で
.point {
  flex: 1 1 180px;
  min-width: 0;
  padding: 16px 18px;
  background: $c-bg;
  border-radius: 16px;
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  column-gap: 10px;
  align-items: center;

  // SP: ラベルの下でタイトルを改行
  @include sp {
    grid-template-columns: minmax(0, 1fr);
  }

  p {
    margin: 0;
  }
}
// 「POINT 1」は、作品のカテゴリ色のピル型ラベルに(Making of の STEP チップと同じ形)
.point-no {
  justify-self: start;
  margin-bottom: 4px !important;
  // 英字の大文字と数字だけなので、上の余白を多めにして字面を中央に
  padding: 4px 10px 0;
  border: 1.5px solid $c-black;
  border-radius: 999px;
  font-family: $f-en;
  font-size: 12px;
  font-weight: 700;
  line-height: 1.4;
  color: $c-black;
  white-space: nowrap;
}
.point-title {
  margin-bottom: 4px !important;
  font-size: 15px;
  font-weight: 700;
  color: $c-black;
}
.point-body {
  grid-column: 1 / -1;
  font-size: 13px;
}

.wm-links {
  display: flex;
  justify-content: center;
  margin-bottom: 24px;
}
.site-link {
  flex: 0 1 360px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 8px 8px 8px 24px;
  background: $c-blue;
  border: 1.5px solid $c-black;
  border-radius: 999px;
  color: $c-black;
  font-weight: 700;
  font-size: 15px;
  text-decoration: none;

  // ほかのピル型リンク(PillLink)と同じく、ホバーで少し浮かせる
  transition:
    transform 0.15s ease,
    box-shadow 0.15s ease;

  &:hover,
  &:focus-visible {
    color: $c-black;
    transform: translateY(-2px);
    box-shadow: 0 3px 0 $c-black;
  }

  @include reduced {
    transition: none;

    &:hover,
    &:focus-visible {
      transform: none;
    }
  }
}
.site-link-icon {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: $c-white;
  border: 1.5px solid $c-black;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.wm-pager {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  margin: 0 24px;
  padding: 16px 0 24px;
  border-top: 1px dashed $c-line;

  @include sp {
    margin: 0 18px;
    padding-bottom: 18px;
  }
}
// ドット文字は字面が下に寄るので、上下の余白で 1px 持ち上げて中央に
.pager-btn {
  min-height: 44px;
  padding: 5px 16px 7px;
  background: $c-white;
  border: 1.5px solid $c-black;
  border-radius: 999px;
  font-family: $f-dot;
  font-size: 15px;
  color: $c-black;
}

// ===== PC: 画面の高さにおさめる 2カラム =====
// 左に画像、右に説明。はみ出すときは各カラムの中だけスクロール
@include pc {
  .overlay {
    display: flex;
    align-items: center;
    padding: 32px;
  }

  .wm {
    display: flex;
    flex-direction: column;
    width: 100%;
    max-width: 1080px;
    max-height: calc(100dvh - 64px);
  }

  .wm-bar {
    flex: 0 0 auto;
    padding-top: 10px;
    padding-bottom: 10px;
  }

  .wm-body {
    flex: 1 1 auto;
    min-height: 0;
    display: grid;
    grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr);
    grid-template-rows: auto minmax(0, 1fr);
    column-gap: 32px;
    padding: 20px 32px 0;
  }

  // LP: 左はスマホ枠(300px)ぴったりにして、そのぶん右の文章を広く(行数を減らして画面におさめる)
  .wm-body.is-lp {
    grid-template-columns: 340px minmax(0, 1fr);
  }

  .wm-head {
    grid-column: 1 / -1;
  }

  .wm-title {
    margin-bottom: 16px;
    font-size: 24px;
  }

  .wm-col {
    min-height: 0;
    overflow-y: auto;
    // 枠の外側の線(box-shadow)がスクロール領域で切れないよう、内側に余白をとって位置はそのまま
    margin: -4px -4px 0;
    padding: 4px 4px 16px;
    scrollbar-width: thin;
    scrollbar-color: $c-dash $c-bg;
  }

  .media {
    margin-bottom: 0;
  }

  .media .ogp-img {
    max-width: none;
  }

  // LP: 縦長スクショは画面の高さに合わせる
  .screen-lp .screen-scroll {
    aspect-ratio: auto;
    height: clamp(240px, calc(100dvh - 374px), 533px);
  }

  // バナー拡大: 画面が低いときはステージを縮める
  .banner-big {
    --big-h: calc(clamp(180px, calc(100dvh - 616px), 320px) - 20px);
  }
  .banner-big-stage {
    height: clamp(180px, calc(100dvh - 616px), 320px);
  }

  .facts {
    margin-bottom: 16px;
  }
  .fact {
    padding-top: 10px;
    padding-bottom: 10px;
  }
  .wm-col-media .wm-about {
    margin-top: 24px;
  }
  // 左カラムの最後の要素は下の余白なし
  .wm-col-media > :last-child {
    margin-bottom: 0;
  }
  .wm-purpose {
    margin-bottom: 16px;
  }

  .points {
    flex-direction: column;
    gap: 8px;
    margin-bottom: 20px;
  }
  .point {
    flex: 0 0 auto;
    padding: 10px 16px;
  }

  .wm-links {
    margin: 20px 0 0;
  }

  .wm-pager {
    flex: 0 0 auto;
    margin: 0 32px;
    padding: 12px 0 16px;
  }
}

@include reduced {
  .overlay,
  .bob {
    animation: none;
  }
}
</style>
