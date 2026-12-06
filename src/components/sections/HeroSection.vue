<template>
  <section
    id="top"
    class="hero"
    :class="{ 'is-started': started || !showPress }"
    aria-label="メインビジュアル"
  >
    <PixelIcon
      name="star"
      :size="32"
      color="#f4da49"
      class="deco pc"
      style="top: 56px; left: max(24px, calc(50% - 460px))"
    />
    <PixelIcon
      name="star"
      :size="20"
      color="#78bfe3"
      class="deco pc"
      style="top: 250px; left: min(calc(50% + 420px), calc(100% - 44px))"
    />
    <PixelIcon
      name="star"
      :size="24"
      color="#ddd2f5"
      class="deco pc"
      style="top: 402px; left: max(24px, calc(50% - 470px))"
    />
    <PixelIcon
      name="star"
      :size="16"
      color="#f4da49"
      class="deco pc"
      style="top: 60px; right: max(24px, calc(50% - 360px))"
    />
    <PixelIcon
      name="star"
      :size="20"
      color="#f4da49"
      class="deco sp"
      style="top: 30px; left: 24px"
    />
    <PixelIcon
      name="star"
      :size="14"
      color="#78bfe3"
      class="deco sp"
      style="top: 64px; right: 28px"
    />

    <div class="hero-copy">
      <p class="hero-job">
        <span style="color: #1f6f94">しょくぎょう:</span>デザインがわかる<br
          class="sp"
        />フロントエンドエンジニア
      </p>
      <h1 class="hero-catch">
        <span class="marker">ドット1つまで、</span><br class="sp" /><span class="marker"
          >デザインどおりに。</span
        >
      </h1>
      <p class="hero-intro">
        <template v-for="(line, i) in introLines" :key="i"
          ><br v-if="i" /><span v-for="(phrase, j) in line" :key="j" class="phrase">{{
            phrase
          }}</span></template
        >
      </p>
    </div>

    <div class="hero-box">
      <button v-if="showPress" ref="pressBtn" type="button" class="press" @click="onStart">
        <span aria-hidden="true" class="press-cur">▶&#xFE0E;</span>PRESS START
      </button>

      <Transition name="win" @after-leave="onWindowClosed">
        <div v-if="started" role="dialog" :aria-label="name + 'のステータス'" class="status">
          <p class="status-msg" aria-live="polite">
            <span style="color: #f4da49">{{ nameShown }}</span><span class="ghost">{{
              nameHidden
            }}</span
            ><span>{{ restShown }}</span
            ><span class="ghost">{{ restHidden }}</span>
          </p>

          <div class="status-body">
            <template v-if="done">
              <div class="status-face pop">
                <PixelSprite
                  name="sage"
                  :width="70"
                  label="杖と黒猫を持ち、頭にグレーの猫をのせた女性賢者"
                />
              </div>
              <div class="status-rows pop">
                <div class="row">
                  <span>レベル</span><span style="color: #f4da49">{{ profile.level }}</span>
                </div>
                <div v-for="r in heroStatus.rows" :key="r.label" class="row">
                  <span>{{ r.label }}</span><span>{{ r.value }}</span>
                </div>
              </div>
              <div class="status-bars pop">
                <div class="status-barlist">
                  <div v-for="b in heroStatus.bars" :key="b.label">
                    <span class="sub">{{ b.label }}</span>
                    <DotBar :pct="b.pct" :color="b.color" :label="b.label" />
                  </div>
                </div>
                <p class="status-special">
                  <span class="sub special-label">とくぎ </span>
                  <span v-for="s in heroStatus.specials" :key="s" class="special"
                    ><span aria-hidden="true" style="color: #f4da49">▶&#xFE0E;</span>{{ s }}</span
                  >
                </p>
              </div>
            </template>
          </div>

          <div class="status-foot">
            <nav
              aria-label="コマンド"
              class="status-cmds"
              :style="{ visibility: done ? 'visible' : 'hidden' }"
            >
              <a
                v-for="(c, i) in commands"
                :key="c.href"
                :href="c.href"
                class="cmd"
                @mouseenter="cur = i"
                @focus="cur = i"
              >
                <span
                  aria-hidden="true"
                  class="blink"
                  :style="{ color: '#f4da49', visibility: cur === i ? 'visible' : 'hidden' }"
                  >▶&#xFE0E;</span
                >{{ c.label }}
              </a>
            </nav>
            <button type="button" class="bbtn" @click="onBack">Bボタン:もどる</button>
          </div>
        </div>
      </Transition>
    </div>

    <div class="hero-ground">
      <PixelSprite
        name="sage"
        :width="91"
        label="杖と黒猫を持ち、頭にグレーの猫をのせた女性賢者"
        class="hero-sage"
      />
      <WalkingCats :size="56" :duration="20" class="hero-cats" />
    </div>
  </section>
</template>

<script setup>
import { ref, computed, nextTick } from 'vue'
import PixelSprite from '@/components/pixel/PixelSprite.vue'
import PixelIcon from '@/components/pixel/PixelIcon.vue'
import WalkingCats from '@/components/pixel/WalkingCats.vue'
import DotBar from '@/components/ui/DotBar.vue'
import { profile } from '@/data/profile'
import { heroStatus } from '@/data/status'
import { useTypewriter } from '@/composables/useTypewriter'

const name = profile.name

// 自己紹介: \n で改行し、各行は「、」のあとで区切る
// (区切りごとにかたまりにして、狭い画面でも単語の途中で折り返さない)
const introLines = profile.intro.split('\n').map((line) => line.split(/(?<=、)/))
const message = name + 'が あらわれた!'
const { count, done, start, reset } = useTypewriter(message)

const started = ref(false)
// PRESS START はステータス窓が閉じきってから出す(閉じるアニメ中に横に並ばないように)
const showPress = ref(true)
const cur = ref(0)
const pressBtn = ref(null)

// 表示ずみの文字と、まだの文字(まだの文字は透明にして、行の長さを固定)
const nameShown = computed(() => name.slice(0, count.value))
const nameHidden = computed(() => name.slice(count.value))
const restShown = computed(() => message.slice(name.length, Math.max(count.value, name.length)))
const restHidden = computed(() => message.slice(Math.max(count.value, name.length)))

const commands = [
  { label: 'さくひんを みる', href: '#works' },
  { label: 'つよさを しらべる', href: '#skills' },
  { label: 'れんらくする', href: '#contact' },
]

function onStart() {
  showPress.value = false
  started.value = true
  start()
}

function onBack() {
  reset()
  cur.value = 0
  started.value = false
}

async function onWindowClosed() {
  showPress.value = true
  await nextTick()
  pressBtn.value?.focus()
}
</script>

<style scoped lang="scss">
@use '@/styles/tokens' as *;

.pc {
  @include sp {
    display: none !important;
  }
}
.sp {
  @include pc {
    display: none !important;
  }
}

.hero {
  position: relative;
  height: 822px;
  overflow: hidden;
  background-image: radial-gradient(rgba(0, 0, 0, 0.07) 1.2px, transparent 1.4px);
  background-size: 20px 20px;

  // SP: 画面の高さ - ヘッダーにおさめる。自己紹介・PRESS START・地面が重ならないよう最低 550px
  @include sp {
    height: max(550px, calc(100vh - var(--header-h, 76px)));
    height: max(550px, calc(100svh - var(--header-h, 76px)));
    background-size: 16px 16px;
  }
}

// 星は文字のない段に置く(上2つ: キャッチより上 / 青: 自己紹介の段 / 紫: PRESS START の段)
// 横位置は中央からの距離で決め、狭い画面でも端から 24px より内側に入らないように
.deco {
  position: absolute;
  // 星のチカチカ。速さとタイミングを星ごとにずらして、そろって点滅しないように
  animation: twinkle 2.4s steps(1, end) infinite;

  &:nth-of-type(2) {
    animation-duration: 3s;
    animation-delay: -1.1s;
  }
  &:nth-of-type(3) {
    animation-duration: 2.7s;
    animation-delay: -0.5s;
  }
  &:nth-of-type(4) {
    animation-duration: 2.1s;
    animation-delay: -1.6s;
  }
  &:nth-of-type(5) {
    animation-delay: -0.8s;
  }
  &:nth-of-type(6) {
    animation-duration: 2.8s;
    animation-delay: -1.9s;
  }
}
@keyframes twinkle {
  0% {
    opacity: 1;
  }
  70% {
    opacity: 0.25;
  }
  80% {
    opacity: 1;
  }
  90% {
    opacity: 0.25;
  }
}

.hero-copy {
  position: relative;
  text-align: center;
  padding: 64px 20px 0;

  @include sp {
    padding-top: 40px;
  }
}

.hero-job {
  margin: 0 0 20px;
  font-family: $f-dot;
  font-size: 20px;

  @include sp {
    margin-bottom: 14px;
    font-size: 15px;
    line-height: 1.7;
  }
}

.hero-catch {
  margin: 0 0 40px;
  // 文字間が広い(0.2em)ので、画面幅に合わせて縮めて1行におさめる
  // 1行の幅 ≒ 文字サイズ × 17.6 → 余裕をみて (画面幅 - 左右の余白40px) ÷ 18.5
  font-size: clamp(40px, calc((100vw - 40px) / 18.5), 64px);
  line-height: 1.3;
  font-weight: 700;
  color: $c-black;
  letter-spacing: 0.2em;
  // 「、」などの約物・かなの余白を詰めて、文字の間隔を均一に
  font-feature-settings: 'palt';

  @include sp {
    margin-bottom: 18px;
    font-size: 36px;
    line-height: 1.45;
    letter-spacing: 0;
  }
}

.marker {
  background: linear-gradient(transparent 62%, $c-marker 62%);
}

.hero-intro {
  margin: 0;
  font-size: 16px;

  @include sp {
    font-size: 14px;
  }
}

// 「、」までのかたまり。折り返しはかたまりの間だけ
.phrase {
  display: inline-block;
}

// PRESS START / ステータス窓の置き場所
.hero-box {
  position: absolute;
  left: 0;
  right: 0;
  top: 332px;
  z-index: 2;
  display: flex;
  justify-content: center;
  padding: 0 20px;

  // SP: 自己紹介(4行)の下に置く
  @include sp {
    top: 336px;
    padding: 0 10px;
  }
}
// SP: ステータス窓は上から出して画面内におさめる(コピーの上にかぶせる)
// 閉じるアニメが終わるまで is-started を残し、開くときと同じ位置で閉じる
.is-started .hero-box {
  @include sp {
    top: 12px;
  }
}

// 三角のぶん文字が右に寄って見えるので、少し左に寄せて重心を中央に
.press {
  position: relative;
  left: -10px;
  display: inline-flex;
  align-items: center;
  gap: 16px;
  margin-top: 24px;
  padding: 8px 16px;
  background: none;
  border: 0;
  cursor: pointer;
  font-family: $f-en;
  font-weight: 700;
  font-size: 30px;
  letter-spacing: 0.2em;
  color: $c-black;

  &:focus-visible {
    outline-offset: 4px;
    border-radius: 8px;
  }

  @include sp {
    left: -8px;
    gap: 12px;
    margin-top: 16px;
    font-size: 22px;
  }
}

// 三角はほかと同じドット文字で(英字フォントに ▶ がなく、iPhone で絵文字になるため)
.press-cur {
  display: inline-block;
  // 英字(PRESS START)の字面の中心にそろえる(ドット文字の三角は下に寄るため)
  position: relative;
  top: -6px;
  font-family: $f-dot;
  font-size: 24px;
  animation: press-blink 1.2s steps(1, end) infinite;
  transition: transform 0.1s;

  @include sp {
    top: -4px;
    font-size: 18px;
  }
}
.press:hover .press-cur,
.press:focus-visible .press-cur {
  animation: none;
  opacity: 1;
  transform: translateX(6px);
}
@keyframes press-blink {
  0% {
    opacity: 1;
  }
  60% {
    opacity: 0;
  }
  100% {
    opacity: 0;
  }
}

// ===== ステータス窓 =====
.status {
  @include game-window;
  width: 880px;
  max-width: 100%;
  padding: 16px 26px 10px;

  @include sp {
    width: 350px;
    padding: 18px 16px 10px;
  }
}

.status-msg {
  margin: 0 0 12px;
  padding-bottom: 8px;
  border-bottom: 2px solid $c-white;
  font-size: 20px;
  text-align: left;

  @include sp {
    margin-bottom: 16px;
    padding-bottom: 10px;
    font-size: 16px;
    line-height: 1.7;
    min-height: 54px;
  }
}

.ghost {
  visibility: hidden;
}

.status-body {
  display: flex;
  gap: 24px;
  align-items: center;
  min-height: 130px;

  @include sp {
    display: grid;
    // 1fr だと中身の最小幅でふくらむので minmax(0, 1fr) で窓の幅におさめる
    grid-template-columns: auto minmax(0, 1fr);
    gap: 14px;
    align-items: center;
    align-content: start;
    min-height: 226px;
  }
}

.status-face {
  flex: 0 0 auto;
  width: 100px;
  height: 126px;
  border-radius: 8px;
  background: $c-purple;
  border: 3px solid $c-white;
  display: flex;
  align-items: flex-end;
  justify-content: center;
  padding-bottom: 4px;

  @include sp {
    width: 84px;
    height: 106px;
    padding-bottom: 3px;

    :deep(svg) {
      width: 58px;
      height: 90px;
    }
  }
}

.status-rows {
  flex: 0 0 250px;
  font-size: 16px;
  line-height: 2;
  white-space: nowrap;

  // SP: 入りきらない狭い画面では、値を次の行の右端に折り返す
  @include sp {
    font-size: 14px;
    white-space: normal;
  }
}

.row {
  display: flex;
  justify-content: space-between;
  gap: 16px;

  @include sp {
    flex-wrap: wrap;
    column-gap: 12px;
    row-gap: 0;

    > span:last-child {
      margin-left: auto;
    }
  }
}

.status-bars {
  flex: 1 1 auto;
  min-width: 0;
  font-size: 15px;
  line-height: 1.8;

  @include sp {
    grid-column: 1 / -1;
    font-size: 14px;
    line-height: 1.7;
  }
}

.status-barlist {
  display: flex;
  flex-direction: column;
  gap: 4px;

  @include sp {
    flex-direction: row;
    gap: 12px;

    > div {
      flex: 1 1 0;
    }
  }
}

.sub {
  font-size: 13px;
  color: $c-window-sub;

  @include sp {
    font-size: 12px;
  }
}

// とくぎは1つずつ途中で折り返さない(とくぎの区切りで改行する)
.special {
  white-space: nowrap;
}
// SP: 見出しの「とくぎ」を1行目に、中身は次の行から
.special-label {
  @include sp {
    display: block;
  }
}

.status-special {
  margin: 8px 0 0;
  padding-top: 6px;
  border-top: 2px dashed #8a8a8a;
  font-size: 14px;
  white-space: nowrap;

  @include sp {
    margin-top: 14px;
    padding-top: 10px;
    font-size: 13px;
    white-space: normal;
  }
}

.status-foot {
  display: flex;
  justify-content: space-between;
  align-items: center;
  min-height: 44px;
  margin-top: 10px;
  padding-top: 6px;
  border-top: 2px solid $c-white;

  @include sp {
    position: relative;
    display: block;
    margin-top: 14px;
    padding: 8px 0 4px;
  }
}

.status-cmds {
  display: flex;
  gap: 8px;

  @include sp {
    flex-direction: column;
    gap: 0;
  }
}

.cmd {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 5px 10px 7px; // ドット文字の字面が下に寄るので 1px 持ち上げる
  font-size: 18px;
  color: $c-white;
  text-decoration: none;
  border-radius: 6px;

  &:hover {
    color: $c-white;
  }

  @include sp {
    display: flex;
    gap: 8px;
    min-height: 40px;
    padding: 0 6px;
    font-size: 17px;
  }
}

.bbtn {
  background: none;
  border: 0;
  padding: 8px 6px;
  min-height: 44px;
  cursor: pointer;
  font-family: $f-dot;
  font-size: 14px;
  color: $c-window-sub;

  &:hover {
    color: $c-white;
  }

  @include sp {
    position: absolute;
    right: 0;
    bottom: 0;
  }
}

// ===== 地面 =====
.hero-ground {
  position: absolute;
  left: 140px;
  right: 140px;
  bottom: 60px;
  height: 140px;
  border-bottom: 2px dashed $c-dash;

  @include sp {
    left: 20px;
    right: 20px;
    bottom: 32px;
    height: 112px;
  }
}

.hero-sage {
  position: absolute;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);

  @include sp {
    width: 73px;
    height: 112px;
  }
}

.hero-cats {
  position: absolute;
  inset: 0;

  @include sp {
    --walker-size: 44px !important;

    :deep(svg) {
      width: 44px;
      height: 44px;
    }
  }
}

@include reduced {
  .press-cur,
  .deco {
    animation: none;
  }
}
</style>
