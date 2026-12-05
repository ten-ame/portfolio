<template>
  <section id="about" class="about">
    <div class="about-inner">
      <SectionHeading no="05" ja="わたしについて" en="About" class="about-heading" />

      <div class="profile">
        <div class="avatar">
          <PixelSprite
            name="sageLight"
            :width="168"
            label="杖と黒猫を持ち、頭にグレーの猫をのせた女性賢者のドット絵"
            class="avatar-img"
          />
        </div>
        <div class="profile-name-block">
          <p class="profile-name">{{ profile.nameJa }}</p>
          <p class="profile-role">{{ profile.roleEn }}</p>
        </div>
        <div class="profile-text">
          <p class="profile-about">{{ profile.about }}</p>
          <div class="cards">
            <div class="card">
              <p class="card-title">経歴</p>
              <p class="card-body card-body-pre">{{ profile.career }}</p>
            </div>
            <div class="card">
              <p class="card-title">大事にしていること</p>
              <p class="card-body">{{ profile.values }}</p>
            </div>
          </div>
        </div>
      </div>

      <div class="likes">
        <div class="like">
          <div class="like-pic" style="background: #f7f0a0; flex-direction: row-reverse">
            <PixelSprite name="gray" :width="56" label="ドット絵のグレーのもふもふ猫" />
            <PixelSprite name="tuxedo" :width="56" label="ドット絵のタキシード猫" />
          </div>
          <div class="like-body">
            <p class="like-title">
              すきなもの その1:<br class="sp-br" />
              ねこ
            </p>
            <p class="like-text">{{ profile.likes.cats }}</p>
          </div>
        </div>
        <div class="like">
          <div class="like-pic" style="background: #78bfe3">
            <PixelSprite name="handheld" :width="56" label="ドット絵の携帯ゲーム機" />
            <PixelSprite name="controller" :width="56" label="ドット絵の両手持ちコントローラー" />
          </div>
          <div class="like-body">
            <p class="like-title">
              すきなもの その2:<br class="sp-br" />
              ゲーム
            </p>
            <p class="like-text">{{ profile.likes.games }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import SectionHeading from '@/components/ui/SectionHeading.vue'
import PixelSprite from '@/components/pixel/PixelSprite.vue'
import { profile } from '@/data/profile'
</script>

<style scoped lang="scss">
@use '@/styles/tokens' as *;

.about {
  background: $c-white;
  border-top: 1.5px solid $c-black;
  border-bottom: 1.5px solid $c-black;
}

.about-inner {
  @include container;
  padding-top: 96px;
  padding-bottom: 96px;

  @include sp {
    padding-top: 64px;
    padding-bottom: 64px;
  }
}

.about-heading {
  margin-bottom: 40px;

  @include sp {
    margin-bottom: 24px;
  }
}

// PC: 左にアバター、右に名前+本文 / SP: アバターと名前を横並び、その下に本文
.profile {
  display: grid;
  grid-template-columns: 300px 1fr;
  grid-template-rows: auto 1fr;
  column-gap: 56px;
  margin-bottom: 56px;

  @include sp {
    grid-template-columns: 132px 1fr;
    grid-template-rows: auto auto;
    column-gap: 16px;
    margin-bottom: 28px;
  }
}

.avatar {
  grid-row: 1 / 3;
  width: 300px;
  height: 300px;
  border-radius: 50%;
  background-color: $c-purple;
  background-image: radial-gradient(rgba(0, 0, 0, 0.12) 1.2px, transparent 1.4px);
  background-size: 16px 16px;
  border: 1.5px solid $c-black;
  display: flex;
  align-items: center;
  justify-content: center;

  @include sp {
    grid-row: 1;
    width: 132px;
    height: 132px;
    background-size: 12px 12px;
    margin-bottom: 20px;
  }
}

.avatar-img {
  @include sp {
    width: 72px;
    height: 111px;
  }
}

.profile-name-block {
  align-self: end;

  @include sp {
    align-self: center;
    margin-bottom: 20px;
  }

  p {
    margin: 0;
  }
}

.profile-name {
  margin-bottom: 4px !important;
  font-size: 24px;
  font-weight: 700;
  color: $c-black;

  @include sp {
    margin-bottom: 6px !important;
    font-size: 20px;
  }
}

// SP だけデータ側の改行(\n)で改行する(PC では \n は空白になり1行)
.profile-role {
  font-family: $f-en;
  font-size: 15px;
  font-weight: 600;
  color: $c-blue-text;
  letter-spacing: 0.06em;

  @include sp {
    white-space: pre-line;
    font-size: 13px;
    line-height: 1.5;
  }
}

.profile-text {
  padding-top: 20px;

  @include sp {
    grid-column: 1 / -1;
    padding-top: 0;
  }
}

.profile-about {
  margin: 0 0 32px;
  font-size: 16px;

  @include sp {
    margin-bottom: 20px;
    font-size: 14px;
  }
}

.cards {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 24px;

  @include sp {
    grid-template-columns: 1fr;
    gap: 12px;
  }
}

.card {
  padding: 20px 24px;
  border: 1.5px solid $c-black;
  border-radius: 20px;

  @include sp {
    padding: 16px 20px;
    border-radius: 16px;
  }

  p {
    margin: 0;
  }
}

.card-title {
  margin-bottom: 8px !important;
  font-weight: 700;
  color: $c-black;
}

.card-body {
  font-size: 14px;
}
// データ側の改行をそのまま表示する
.card-body-pre {
  white-space: pre-line;
}

.likes {
  display: flex;
  gap: 32px;
  flex-wrap: wrap;

  @include sp {
    @include game-window;
    flex-direction: column;
    gap: 16px;
    padding: 20px;
  }
}

.like {
  @include game-window;
  flex: 1 1 420px;
  min-width: 0;
  display: flex;
  gap: 24px;
  align-items: center;
  padding: 24px 28px;

  // SP では外側の1つのウィンドウにまとめる
  @include sp {
    background: none;
    border: 0;
    box-shadow: none;
    border-radius: 0;
    padding: 0;
    gap: 14px;
    flex: none;

    // SP: 画像とタイトルを2カラム、エピソードはその下に1カラム
    display: grid;
    grid-template-columns: auto minmax(0, 1fr);
    align-items: center;
    row-gap: 12px;
  }

  p {
    margin: 0;
  }
}

// SP では中身をばらして、タイトルとエピソードを別々にグリッドへ置く
.like-body {
  @include sp {
    display: contents;
  }
}

.like-pic {
  flex: 0 0 auto;
  width: 128px;
  height: 88px;
  border-radius: 12px;
  border: 3px solid $c-white;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 4px;

  @include sp {
    width: 96px;
    height: 64px;
    border-radius: 10px;
    gap: 2px;

    :deep(svg) {
      width: 40px;
      height: 40px;
    }
  }
}

// SP だけ「その1:」のあとで改行
.sp-br {
  @include pc {
    display: none;
  }
}

.like-title {
  margin-bottom: 4px !important;
  font-size: 20px;

  // SP: 画像の横で上下中央にそろえるので下の余白はなし
  @include sp {
    margin-bottom: 0 !important;
    font-size: 16px;
  }
}

.like-text {
  font-size: 15px;
  line-height: 1.8;
  color: #e6e6e6;

  @include sp {
    grid-column: 1 / -1;
    font-size: 13px;
    line-height: 1.7;
  }
}
</style>
