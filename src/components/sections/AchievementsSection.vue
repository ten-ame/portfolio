<template>
  <section id="achievements" class="achievements">
    <SectionHeading no="02" ja="実績" en="Achievements" class="achievements-heading" />

    <div class="achievements-row">
      <GameWindow title="ステータス" class="status">
        <div class="kv">
          <span>なまえ</span><span>{{ profile.name }}</span>
        </div>
        <div class="kv"><span>しょくぎょう</span><span>フロントエンド</span></div>
        <div class="kv">
          <span>レベル</span><span style="color: #f4da49">{{ profile.level }}</span>
        </div>
        <div class="status-next">
          <p>つぎのレベルまで</p>
          <DotBar :pct="statusCard.nextLevelPct" :height="14" label="つぎのレベルまで" />
        </div>
        <div class="status-sep" />
        <div v-for="c in statusCard.counts" :key="c.label" class="kv">
          <span>{{ c.label }}</span><span>{{ c.value }}</span>
        </div>
      </GameWindow>

      <GameWindow title="とった じっせき" class="trophies">
        <ul class="trophies-list">
          <li
            v-for="(a, i) in achievements"
            :key="i"
            class="trophy"
            :class="{ 'is-locked': a.locked }"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 8 8"
              shape-rendering="crispEdges"
              aria-hidden="true"
              class="trophy-icon"
            >
              <template v-if="a.locked">
                <path
                  fill="#6a6a6a"
                  d="M1 0h6v3H1zM0 1h1v2H0zM7 1h1v2H7zM2 3h4v1H2zM3 4h2v2H3zM2 6h4v1H2zM1 7h6v1H1z"
                />
              </template>
              <template v-else>
                <path fill="#f4da49" d="M1 0h6v3H1zM0 1h1v2H0zM7 1h1v2H7zM2 3h4v1H2zM3 4h2v2H3z" />
                <path fill="#c9a227" d="M2 6h4v1H2zM1 7h6v1H1z" />
                <path fill="#ffffff" d="M2 1h1v1H2z" />
              </template>
            </svg>
            <div>
              <p class="trophy-title">
                <template v-if="a.locked"
                  ><span aria-hidden="true">？？？？？</span
                  ><span class="visually-hidden">まだ とっていない じっせき</span></template
                >
                <template v-else>{{ a.title }}</template>
              </p>
              <p class="trophy-note">{{ a.note }}</p>
            </div>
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
import { profile } from '@/data/profile'
import { achievements, statusCard } from '@/data/status'
</script>

<style scoped lang="scss">
@use '@/styles/tokens' as *;

.achievements {
  @include container;
  padding-top: 96px;
  padding-bottom: 96px;

  @include sp {
    padding-top: 64px;
    padding-bottom: 64px;
  }
}

.achievements-heading {
  margin-bottom: 40px;

  @include sp {
    margin-bottom: 24px;
  }
}

.achievements-row {
  display: flex;
  gap: 32px;
  flex-wrap: wrap;
  align-items: stretch;

  @include sp {
    gap: 20px;
  }
}

.status {
  flex: 1 1 340px;
  min-width: 0;
  font-size: 18px;
  line-height: 2.1;

  @include sp {
    font-size: 15px;
    line-height: 2;
  }
}

.kv {
  display: flex;
  justify-content: space-between;
  gap: 16px;
}

.status-next {
  margin: 6px 0 10px;

  p {
    margin: 0;
    font-size: 14px;
    line-height: 1.6;
  }
}

.status-sep {
  border-top: 2px dashed #8a8a8a;
  margin: 8px 0;
}

.trophies {
  flex: 2 1 560px;
  min-width: 0;

  :deep(.game-window-title) {
    margin-bottom: 20px;
  }
}

.trophies-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 20px 32px;

  @include sp {
    grid-template-columns: 1fr;
    gap: 14px;
  }
}

.trophy {
  display: flex;
  gap: 14px;
  align-items: flex-start;

  @include sp {
    gap: 10px;
  }

  p {
    margin: 0;
    line-height: 1.55;
  }
}

.trophy-icon {
  flex: 0 0 auto;
  margin-top: 2px;
}

.trophy-title {
  font-size: 17px;

  @include sp {
    font-size: 15px;
  }
}

.trophy-note {
  font-size: 13px;
  color: $c-window-sub;

  @include sp {
    font-size: 12px;
  }
}

.is-locked p {
  color: #b0b0b0;
}
</style>
