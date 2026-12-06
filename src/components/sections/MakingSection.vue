<template>
  <section id="making" class="making">
    <SectionHeading no="04" ja="このサイトのつくりかた" en="Making of" class="making-heading" />
    <p class="making-lead">{{ makingLead }}</p>

    <ol class="steps">
      <template v-for="(s, i) in makingSteps" :key="s.step">
        <li class="step">
          <div class="step-shot" :style="{ background: s.tint }">
            <img loading="lazy" decoding="async" v-if="s.img" :src="s.img" alt="" />
            <template v-else
              >{{ s.shot }}<br class="pc" /><span class="pc">(スクリーンショット)</span></template
            >
          </div>
          <div class="step-body">
            <p class="step-chip-wrap">
              <span class="step-chip" :style="{ background: s.chip }">{{ s.step }}</span>
            </p>
            <p class="step-title">{{ s.title }}</p>
            <p class="step-text">{{ s.body }}</p>
            <div class="step-tags">
              <span v-for="t in s.tags" :key="t" class="step-tag">{{ t }}</span>
            </div>
          </div>
        </li>
        <li v-if="i < makingSteps.length - 1" class="step-arrow" aria-hidden="true">
          <PixelIcon name="arrowRight" :size="18" color="#000000" />
        </li>
      </template>
    </ol>

    <div class="making-bottom">
      <GameWindow title="こだわりポイント" class="points">
        <ul class="points-list">
          <li v-for="(p, i) in makingPoints" :key="i">
            <span aria-hidden="true" style="color: #f4da49">▶&#xFE0E;</span><span>{{ p }}</span>
          </li>
        </ul>
      </GameWindow>
      <div class="making-links">
        <PillLink :href="profile.links.repo" bg="#78bfe3" icon-bg="#ffffff" external
          >GitHubでコードを見る</PillLink
        >
      </div>
    </div>
  </section>
</template>

<script setup>
import SectionHeading from '@/components/ui/SectionHeading.vue'
import GameWindow from '@/components/ui/GameWindow.vue'
import PillLink from '@/components/ui/PillLink.vue'
import PixelIcon from '@/components/pixel/PixelIcon.vue'
import { makingSteps, makingLead, makingPoints } from '@/data/status'
import { profile } from '@/data/profile'
</script>

<style scoped lang="scss">
@use '@/styles/tokens' as *;

.pc {
  @include sp {
    display: none;
  }
}

.making {
  @include container;
  padding-top: 96px;
  padding-bottom: 96px;

  @include sp {
    padding-top: 64px;
    padding-bottom: 64px;
  }
}

.making-heading {
  margin-bottom: 20px;

  @include sp {
    margin-bottom: 14px;
  }
}

.making-lead {
  margin: 0 0 40px;
  font-size: 16px;
  max-width: 720px;

  @include sp {
    margin-bottom: 24px;
    font-size: 14px;
  }
}

.steps {
  list-style: none;
  margin: 0 0 48px;
  padding: 0;
  display: flex;
  gap: 16px;
  // カードの高さは一番高いものにそろえる
  align-items: stretch;

  @media (max-width: 1024px) {
    flex-direction: column;
    align-items: stretch;
    gap: 10px;
  }

  @include sp {
    margin-bottom: 32px;
  }
}

.step {
  flex: 1 1 300px;
  min-width: 0;
  background: $c-white;
  border: 1.5px solid $c-black;
  border-radius: 24px;
  padding: 14px;
  display: flex;
  flex-direction: column;

  @include sp {
    border-radius: 20px;
    padding: 12px;
  }
}

.step-shot {
  height: 200px;
  border-radius: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  font-size: 14px;
  color: $c-black;
  overflow: hidden;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    // SP は枠が横長で上下が切れるので、上を基準に切り取る
    // (エディタのタブ・ブラウザの枠・アートボードのラベルなど、大事なものが上にあるため)
    object-position: center top;
  }

  @include sp {
    height: 150px;
    border-radius: 12px;
    font-size: 13px;
  }
}

.step-body {
  flex: 1 1 auto;
  display: flex;
  flex-direction: column;
  padding: 18px 8px 4px;

  @include sp {
    padding: 14px 6px 2px;
  }

  p {
    margin: 0;
  }
}

.step-chip-wrap {
  margin-bottom: 10px !important;
}

// 英字の大文字だけなので、上下の余白は 5px / 1px で字面を中央に
.step-chip {
  display: inline-flex;
  align-items: center;
  padding: 5px 12px 1px;
  line-height: 1.4;
  border: 1.5px solid $c-black;
  border-radius: 999px;
  font-family: $f-en;
  font-size: 13px;
  font-weight: 700;
  color: $c-black;

  @include sp {
    font-size: 12px;
  }
}

.step-title {
  margin-bottom: 8px !important;
  font-size: 19px;
  font-weight: 700;
  color: $c-black;

  @include sp {
    font-size: 17px;
  }
}

.step-text {
  margin-bottom: 14px !important;
  font-size: 14px;
}

.step-tags {
  // 本文の長さがちがっても、タグはカードの下にそろえる
  margin-top: auto;
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
}

.step-tag {
  display: inline-flex;
  align-items: center;
  min-height: 24px;
  padding: 2px 12px;
  line-height: 1.4;
  background: $c-bg;
  border: 1px solid $c-line;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 500;
  color: $c-ink;
}

.step-arrow {
  flex: 0 0 auto;
  align-self: center;
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: $c-yellow;
  border: 1.5px solid $c-black;
  display: flex;
  align-items: center;
  justify-content: center;

  @media (max-width: 1024px) {
    transform: rotate(90deg);
  }

  @include sp {
    width: 40px;
    height: 40px;
  }
}

// こだわりポイントを横いっぱいに、GitHub のボタンはその下に中央寄せ
.making-bottom {
  display: flex;
  flex-direction: column;
  gap: 32px;

  @include sp {
    gap: 20px;
  }
}

.points {
  min-width: 0;
}

.points-list {
  margin: 0;
  padding: 0;
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 10px;

  // PC: 横いっぱいのウィンドウなので2列に
  @include pc {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 10px 40px;
  }

  font-size: 18px;
  line-height: 1.6;

  li {
    display: flex;
    gap: 10px;
    // 「ドットえは ぜんぶ SVG で…」のように空白で区切ってあるので、空白の位置でだけ折り返す
    word-break: keep-all;
    overflow-wrap: anywhere;
  }

  @include sp {
    gap: 8px;
    font-size: 15px;

    li {
      gap: 8px;
    }
  }
}

.making-links {
  display: flex;
  justify-content: center;

  > * {
    flex: 0 1 360px;
  }
}
</style>
