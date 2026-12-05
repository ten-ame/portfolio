<template>
  <section id="contact" class="contact">
    <div class="contact-box">
      <div class="contact-text">
        <SectionHeading no="06" ja="お問い合わせ" en="Contact" class="contact-heading" />
        <p class="contact-lead">{{ profile.contactLead }}</p>
      </div>

      <GameWindow title="どうする?" class="menu">
        <nav aria-label="れんらく方法">
          <a
            v-for="(o, i) in options"
            :key="o.label"
            :href="o.href"
            class="menu-item"
            v-bind="o.external ? { target: '_blank', rel: 'noopener' } : {}"
            @mouseenter="cur = i"
            @focus="cur = i"
          >
            <span
              aria-hidden="true"
              class="menu-cur"
              :style="{ visibility: cur === i ? 'visible' : 'hidden' }"
              >▶</span
            >{{ o.label }}
          </a>
        </nav>
        <PixelSprite name="gray" :width="72" class="menu-cat" />
      </GameWindow>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import SectionHeading from '@/components/ui/SectionHeading.vue'
import GameWindow from '@/components/ui/GameWindow.vue'
import PixelSprite from '@/components/pixel/PixelSprite.vue'
import { profile } from '@/data/profile'

const cur = ref(0)
const options = [
  { label: 'メールで れんらくする', href: profile.links.email },
  { label: 'しょくむけいれきしょを もらう', href: profile.links.resume },
  { label: 'GitHub を みる', href: profile.links.github, external: true },
]
</script>

<style scoped lang="scss">
@use '@/styles/tokens' as *;

.contact {
  @include container;
  padding-top: 96px;
  padding-bottom: 96px;

  @include sp {
    padding-top: 64px;
    padding-bottom: 64px;
  }
}

.contact-box {
  background: $c-white;
  border: 1.5px solid $c-black;
  border-radius: 40px;
  padding: 56px;
  display: flex;
  gap: 56px;
  flex-wrap: wrap;
  align-items: center;

  @include sp {
    border-radius: 24px;
    padding: 32px 20px 24px;
    gap: 64px;
  }
}

.contact-text {
  flex: 1 1 380px;
  min-width: 0;
}

.contact-heading {
  margin-bottom: 20px;

  @include sp {
    margin-bottom: 12px;
  }
}

.contact-lead {
  margin: 0;
  font-size: 16px;

  @include sp {
    font-size: 14px;
  }
}

.menu {
  flex: 1 1 380px;
  min-width: 0;
  position: relative;
  padding: 28px 36px 24px;

  :deep(.game-window-title) {
    margin-bottom: 10px;
  }

  @include sp {
    padding: 20px 20px 16px;
  }
}

.menu-item {
  display: flex;
  align-items: center;
  min-height: 44px;
  padding: 6px 0;
  color: $c-white;
  font-size: 18px;
  text-decoration: none;

  &:hover {
    color: $c-white;
  }

  @include sp {
    font-size: 15px;
  }
}

.menu-cur {
  flex: 0 0 1.4em;
  color: $c-gold;
}

.menu-cat {
  position: absolute;
  right: 20px;
  top: -60px;

  @include sp {
    width: 56px;
    height: 56px;
    top: -48px;
  }
}
</style>
