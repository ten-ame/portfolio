<template>
  <section id="works" class="works">
    <div class="works-inner">
      <div class="works-head">
        <SectionHeading no="01" ja="制作実績" en="Works" />
        <div role="group" aria-label="カテゴリで絞り込み" class="tabs">
          <button
            v-for="t in filterTabs"
            :key="t.id"
            type="button"
            class="tab"
            :class="{ 'is-on': filter === t.id }"
            :aria-pressed="filter === t.id"
            @click="filter = t.id"
          >
            {{ t.label }}
          </button>
        </div>
      </div>

      <TransitionGroup tag="ul" name="card" class="grid">
        <li v-for="w in list" :key="w.id">
          <button type="button" class="card" aria-haspopup="dialog" @click="open(w, $event)">
            <span
              class="card-shot"
              :class="{ 'card-shot-border': w.thumbBorder }"
              :style="{ background: w.tint }"
            >
              <img loading="lazy" decoding="async" v-if="w.thumb" :src="w.thumb" :alt="''" />
              <template v-else>{{ w.shot }}</template>
            </span>
            <span class="card-body">
              <span class="card-chip" :style="{ background: w.chip }">{{ w.tag }}</span>
              <span class="card-title">{{ w.title }}</span>
              <span class="card-meta">担当: {{ w.role }}</span>
              <span class="card-meta">{{ w.tech }}</span>
              <span class="card-more">
                <span class="card-more-text"
                  ><span aria-hidden="true" class="card-cur blink">▶&#xFE0E;</span
                  >くわしく見る</span
                >
                <span class="card-plus"><PixelIcon name="plus" :size="14" color="#000000" /></span>
              </span>
            </span>
          </button>
        </li>
      </TransitionGroup>
    </div>

    <WorkModal
      v-if="selected"
      :item="selected"
      :counter="`${selIndex + 1} / ${list.length}`"
      @close="close"
      @prev="go(-1)"
      @next="go(1)"
    />
  </section>
</template>

<script setup>
import { ref, computed } from 'vue'
import SectionHeading from '@/components/ui/SectionHeading.vue'
import PixelIcon from '@/components/pixel/PixelIcon.vue'
import WorkModal from '@/components/WorkModal.vue'
import { works, filterTabs } from '@/data/works'

const filter = ref('all')
const selId = ref(null)
let opener = null

const list = computed(() => works.filter((w) => filter.value === 'all' || w.kind === filter.value))
const selIndex = computed(() => list.value.findIndex((w) => w.id === selId.value))
const selected = computed(() => list.value[selIndex.value] ?? null)

function open(w, e) {
  opener = e.currentTarget
  selId.value = w.id
}
function close() {
  selId.value = null
  opener?.focus()
}
function go(d) {
  const n = list.value.length
  selId.value = list.value[(selIndex.value + d + n) % n].id
}
</script>

<style scoped lang="scss">
@use '@/styles/tokens' as *;

.works {
  background: $c-white;
  border-top: 1.5px solid $c-black;
  border-bottom: 1.5px solid $c-black;
}

.works-inner {
  @include container;
  padding-top: 96px;
  padding-bottom: 96px;

  @include sp {
    padding-top: 64px;
    padding-bottom: 64px;
  }
}

.works-head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 24px;
  flex-wrap: wrap;
  margin-bottom: 40px;

  @include sp {
    display: block;
    margin-bottom: 24px;

    .heading {
      margin-bottom: 20px;
    }
  }
}

.tabs {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;

  // SP: 横スクロール。左右ともコンテナの余白(20px)をこえて画面の端まで突き抜ける
  //     スクロール前といちばん右まで行ったときは、左右に 20px の余白を残す
  @include sp {
    flex-wrap: nowrap;
    gap: 8px;
    overflow-x: auto;
    padding-bottom: 6px;
    margin-top: 20px;
    margin-left: -20px;
    margin-right: -20px;
    padding-left: 20px;
    padding-right: 20px;
  }
}

.tab {
  flex: 0 0 auto;
  min-height: 44px;
  padding: 8px 22px;
  background: $c-white;
  color: $c-black;
  border: 1.5px solid $c-black;
  border-radius: 999px;
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;

  &.is-on {
    background: $c-black;
    color: $c-white;
  }

  @include sp {
    padding: 6px 18px;
    font-size: 13px;
  }
}

.grid {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 32px;

  @media (max-width: 1024px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @include sp {
    grid-template-columns: 1fr;
    gap: 20px;
  }

  li {
    display: flex;
  }
}

.card {
  display: flex;
  flex-direction: column;
  width: 100%;
  text-align: left;
  line-height: inherit;
  cursor: pointer;
  color: $c-ink;
  background: $c-white;
  border: 1.5px solid $c-black;
  border-radius: 24px;
  padding: 14px;
  // ゲームらしく、なめらかではなくカクッと浮く
  transition:
    transform 0.12s steps(2, end),
    box-shadow 0.12s steps(2, end);

  &:hover,
  &:focus-visible {
    transform: translateY(-4px);
    box-shadow: 0 6px 0 $c-black;
  }

  @include sp {
    border-radius: 20px;
    padding: 12px;
  }

  @include reduced {
    transition: none;
    &:hover,
    &:focus-visible {
      transform: none;
    }
  }
}

.card-shot {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 210px;
  border-radius: 14px;
  font-size: 14px;
  font-weight: 500;
  color: $c-black;
  overflow: hidden;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  @include sp {
    height: 180px;
    border-radius: 12px;
    font-size: 13px;
  }
}

// 白っぽい画像は、カードの白と見分けがつくよう薄い線で囲む(データで thumbBorder: true)
.card-shot-border {
  box-shadow: inset 0 0 0 1px $c-line;

  img {
    // 線の内側に画像を収める
    padding: 1px;
    border-radius: inherit;
  }
}

.card-body {
  padding: 18px 8px 4px;
  flex: 1 1 auto;
  display: flex;
  flex-direction: column;
  align-items: flex-start;

  @include sp {
    padding: 14px 6px 2px;
  }
}

// 日本語の字面が下に寄って見えるので、上下の余白で 1px 持ち上げる
.card-chip {
  display: inline-block;
  margin-bottom: 10px;
  padding: 1px 12px 3px;
  border: 1.5px solid $c-black;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 700;
  color: $c-black;
}

.card-title {
  margin-bottom: 8px;
  font-size: 19px;
  font-weight: 700;
  line-height: 1.5;
  color: $c-black;

  @include sp {
    font-size: 17px;
  }
}

.card-meta {
  font-size: 13px;
  color: $c-sub;
}

.card-more {
  align-self: stretch;
  margin-top: auto;
  padding-top: 14px;
  border-top: 1px dashed $c-line;
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 14px;
  font-weight: 700;
  color: $c-black;

  .card-meta + & {
    margin-top: 16px;
  }
}

// 「▶」カーソル: ふだんは出さず、ホバー/フォーカスで点滅しながら「くわしく見る」を押し出す
.card-more-text {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}
.card-cur {
  display: none;
  color: $c-black;

  .card:hover &,
  .card:focus-visible & {
    display: inline;
  }
}

.card-plus {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: $c-purple;
  border: 1.5px solid $c-black;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.card-enter-active {
  animation: pop 0.2s steps(2, end) both;
}
.card-leave-active {
  display: none;
}
</style>
