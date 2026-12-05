<template>
  <section id="skills" class="skills">
    <div class="skills-inner">
      <div class="skills-text">
        <SectionHeading no="03" ja="スキル" en="Skills" class="skills-heading" />
        <p class="skills-note">{{ skillNote }}</p>
        <p class="skills-focus-label">とくに意識していること</p>
        <ul class="tags">
          <li v-for="t in focusTags" :key="t" class="tag">{{ t }}</li>
        </ul>
      </div>

      <GameWindow title="つよさ" class="power">
        <ul class="power-list">
          <li v-for="(s, i) in skills" :key="s.name" class="power-row">
            <span class="power-name">{{ s.name }}</span>
            <DotBar
              :pct="s.pct"
              :color="s.color"
              :height="16"
              :label="s.name"
              :delay="i * 120"
              class="power-bar"
            />
            <span class="power-level">{{ s.level }}</span>
          </li>
        </ul>
      </GameWindow>
    </div>
  </section>
</template>

<script setup>
import SectionHeading from '@/components/ui/SectionHeading.vue'
import GameWindow from '@/components/ui/GameWindow.vue'
import DotBar from '@/components/ui/DotBar.vue'
import { skills, skillNote, focusTags } from '@/data/status'
</script>

<style scoped lang="scss">
@use '@/styles/tokens' as *;

.skills {
  background: $c-white;
  border-top: 1.5px solid $c-black;
  border-bottom: 1.5px solid $c-black;
}

.skills-inner {
  @include container;
  padding-top: 96px;
  padding-bottom: 96px;
  display: flex;
  gap: 56px;
  flex-wrap: wrap;
  align-items: flex-start;

  @include sp {
    padding-top: 64px;
    padding-bottom: 64px;
    gap: 0;
  }
}

.skills-text {
  flex: 1 1 300px;
  min-width: 0;
}

.skills-heading {
  margin-bottom: 24px;

  @include sp {
    margin-bottom: 16px;
  }
}

.skills-note {
  margin: 0 0 24px;
  font-size: 15px;

  @include sp {
    font-size: 14px;
    margin-bottom: 16px;
  }
}

.skills-focus-label {
  margin: 0 0 10px;
  font-size: 13px;
  font-weight: 700;
  color: $c-black;
}

.tags {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  gap: 8px;
  flex-wrap: wrap;

  @include sp {
    gap: 6px;
    margin-bottom: 24px;
  }
}

// 日本語フォントは字面が下に寄って見えるので、上下の余白で 1px 持ち上げて中央に(目で見た中央はわずかに上)
.tag {
  padding: 3px 14px 5px;
  background: $c-bg;
  border: 1.5px solid $c-black;
  border-radius: 999px;
  font-size: 13px;
  font-weight: 700;
  color: $c-black;

  @include sp {
    padding: 1px 12px 3px;
    font-size: 12px;
  }
}

.power {
  flex: 2 1 560px;
  min-width: 0;
  font-size: 18px;

  :deep(.game-window-title) {
    margin-bottom: 20px;
  }

  @include sp {
    font-size: 15px;
  }
}

.power-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.power-row {
  display: flex;
  align-items: center;
  gap: 14px;

  // SP: 名前とレベルを上に、ゲージを下に
  @include sp {
    display: grid;
    grid-template-columns: 1fr auto;
    gap: 4px 12px;
  }
}

.power-name {
  flex: 0 0 130px;
}

.power-bar {
  flex: 1 1 120px;
  min-width: 0;

  @include sp {
    grid-column: 1 / -1;
    grid-row: 2;
  }
}

.power-level {
  flex: 0 0 84px;
  font-size: 13px;
  text-align: right;
  color: $c-window-sub;

  @include sp {
    font-size: 12px;
  }
}
</style>
