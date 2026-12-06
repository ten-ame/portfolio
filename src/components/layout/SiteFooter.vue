<template>
  <footer class="footer">
    <PixelIcon
      v-for="(t, i) in twinkles"
      :key="i"
      name="star"
      :size="t.size"
      :color="t.color"
      class="deco twinkle"
      :class="{ 'twinkle-late': t.late }"
      :style="t.style"
    />
    <PixelSprite name="cloud" :width="64" class="deco cloud" style="top: 28px; left: 6%" />
    <PixelSprite name="cloud" :width="96" class="deco cloud" style="top: 64px; left: 78%" />
    <PixelIcon name="star" :size="16" color="#f4da49" class="deco" style="top: 120px; left: 24%" />
    <PixelIcon name="star" :size="20" color="#ffffff" class="deco" style="top: 24px; right: 12%" />

    <div class="footer-stage">
      <div class="ending">
        <p class="ending-msg">
          ここまで みてくれて ありがとう!<br />
          この ぼうけんは まだ つづく…<span class="blink" aria-hidden="true" style="color: #78bfe3">
            ▼</span
          >
        </p>
        <ul class="ending-cmds">
          <li>
            <a :href="profile.links.email" class="ending-cmd">
              <PixelIcon name="cursor" :size="12" color="#f4da49" class="ending-cur" />れんらくする
            </a>
          </li>
          <li>
            <a href="#top" class="ending-cmd">
              <PixelIcon name="cursor" :size="12" color="#f4da49" class="ending-cur" />もういちど
              ぼうけんする
            </a>
          </li>
        </ul>
      </div>

      <p class="staff">
        <!-- 区切りごとにかたまりにして、折り返すときは「/」のあとで改行。「/」のあとの半角スペースは {{ ' ' }} で入れる(改行だけの空白は Vue が消すため) -->
        <span class="staff-part"
          ><span style="color: #1f6f94">STAFF</span> デザイン・コーディング
          {{ profile.name }} /</span
        >{{ ' ' }}<span class="staff-part">ねこ {{ profile.catNames }}</span>
      </p>

      <div class="curtain-call" aria-hidden="true">
        <PixelSprite name="hill" :width="180" class="curtain-call-hill" />
        <PixelSprite name="tuxedo" :width="32" class="bow" />
        <PixelSprite name="sage" :width="49" class="bow bow-late" />
        <PixelSprite name="gray" :width="32" class="bow" />
      </div>
    </div>

    <div class="footer-bar">
      <span class="tag">© {{ profile.year }} {{ profile.copyrightName }}</span>
      <span class="tag" style="letter-spacing: 0.06em">TO BE CONTINUED…</span>
    </div>
  </footer>
</template>

<script setup>
// エンディング画面風のフッター
import PixelSprite from '@/components/pixel/PixelSprite.vue'
import PixelIcon from '@/components/pixel/PixelIcon.vue'
import { profile } from '@/data/profile'

const twinkles = [
  { size: 10, style: 'top: 18px; left: 40%', color: '#ffffff' },
  { size: 8, style: 'top: 96px; left: 14%', color: '#ffffff', late: true },
  { size: 12, style: 'top: 70px; right: 30%', color: '#f4da49', late: true },
  { size: 8, style: 'top: 150px; right: 6%', color: '#ffffff' },
]
</script>

<style scoped lang="scss">
@use '@/styles/tokens' as *;

.footer {
  position: relative;
  overflow: hidden;
  background: linear-gradient(180deg, $c-blue 0%, $c-purple 58%, $c-yellow 100%);
  border-top: 1.5px solid $c-black;
  color: $c-black;
}

.deco {
  position: absolute;
}

.twinkle {
  animation: twinkle 1.6s steps(1, end) infinite;
}

.twinkle-late {
  animation-delay: -0.8s;
}

@keyframes twinkle {
  0% {
    opacity: 1;
  }
  50% {
    opacity: 0.25;
  }
  100% {
    opacity: 0.25;
  }
}

.cloud {
  animation: cloud 40s linear infinite;
}

@keyframes cloud {
  0% {
    transform: translateX(0);
  }
  100% {
    transform: translateX(-120px);
  }
}

.footer-stage {
  position: relative;
  padding: 64px 40px 0;
  display: flex;
  flex-direction: column;
  align-items: center;

  @include sp {
    padding: 40px 20px 0;
  }
}

.ending {
  @include game-window;
  width: 560px;
  max-width: 100%;
  padding: 22px 28px 14px;

  @include sp {
    padding: 18px 18px 10px;
  }
}

.ending-msg {
  margin: 0 0 10px;
  padding-bottom: 8px;
  border-bottom: 2px solid $c-white;
  font-size: 18px;
  line-height: 1.7;

  @include sp {
    font-size: 15px;
  }
}

.ending-cmds {
  margin: 0;
  padding: 0;
  list-style: none;
  font-size: 18px;
  line-height: 1.4;

  @include sp {
    font-size: 15px;
  }
}

.ending-cmd {
  display: flex;
  align-items: center;
  gap: 10px;
  min-height: 44px;
  padding: 1px 6px 3px; // ドット文字の字面が下に寄るので 1px 持ち上げる
  color: $c-white;
  text-decoration: none;
  border-radius: 6px;

  &:hover {
    color: $c-white;
  }
}

// カーソルはホバー中の項目に。何も触っていないときは1つ目に
.ending-cur {
  flex: 0 0 auto;
  visibility: hidden;
}
.ending-cmd:hover .ending-cur,
.ending-cmd:focus-visible .ending-cur,
.ending-cmds:not(:hover):not(:focus-within) li:first-child .ending-cur {
  visibility: visible;
}

.staff {
  margin: 20px 0 28px;
  font-family: $f-dot;
  font-size: 14px;
  line-height: 1.8;
  text-align: center;

  // SP: うしろの丘が下の段より高くはみ出すので、PC と同じくらい(約28px)すき間をあける
  @include sp {
    margin-bottom: 58px;
    font-size: 12px;
  }
}

.staff-part {
  display: inline-block;
}

.curtain-call {
  position: relative;
  width: min(1160px, 100%);
  height: 90px;
  display: flex;
  align-items: flex-end;
  justify-content: center;
  gap: 8px;

  @include sp {
    height: 60px;
    gap: 4px;
  }
}

.curtain-call-hill {
  position: absolute;
  left: 50%;
  bottom: 0;
  transform: translateX(-50%);
  opacity: 0.85;
}

.bow {
  position: relative;
  flex: 0 0 auto;
  transform-origin: 50% 100%;
  animation: bow 2.8s steps(1, end) infinite;
}
.bow-late {
  animation-delay: 0.15s;
}
@keyframes bow {
  0% {
    transform: none;
  }
  72% {
    transform: translateY(2px) scaleY(0.9);
  }
  92% {
    transform: none;
  }
  100% {
    transform: none;
  }
}

.footer-bar {
  position: relative;
  border-top: 2px solid $c-black;
  background-color: $c-yellow;
  background-image:
    linear-gradient(rgba(0, 0, 0, 0.18) 2px, transparent 2px),
    linear-gradient(90deg, rgba(0, 0, 0, 0.18) 2px, transparent 2px);
  background-size: 32px 16px;
  background-position:
    0 -2px,
    0 0;
  padding: 14px 40px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
  font-family: $f-dot;
  font-size: 14px;

  @include sp {
    padding: 14px 20px;
    font-size: 12px;
  }
}

.tag {
  padding: 2px 10px;
  background: $c-white;
  border: 1.5px solid $c-black;
  border-radius: 6px;

  // SP: ドット文字の字面が下に寄って見えるので 1px 持ち上げる
  @include sp {
    padding: 1px 10px 3px;
  }
}

@include reduced {
  .twinkle,
  .cloud,
  .bow {
    animation: none;
  }
}
</style>
