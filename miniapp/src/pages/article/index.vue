<template>
  <view class="ht-page-fade">
    <ht-nav-bar :title="article.title" back @back="goBack" />

    <view class="article" :style="{ paddingTop: navHeight + 'px' }">
      <view class="article__head">
        <text class="article__title">{{ article.title }}</text>
        <text class="article__meta">{{ article.time }} · {{ article.footer }}</text>
      </view>
      <view class="article__cover" :class="'article__cover--' + article.gradient">
        <ht-icon :name="article.icon" :size="44" color="#FFFFFF" />
      </view>
      <view class="article__body">
        <text v-for="(p, i) in article.paragraphs" :key="i" class="article__para">{{ p }}</text>
      </view>
    </view>
  </view>
</template>

<script>
import { getNavBarHeight } from '@/utils/nav.js'
import { articles } from '@/mock/data.js'

export default {
  data() {
    return {
      navHeight: getNavBarHeight(),
      article: {
        title: '',
        footer: '',
        time: '',
        gradient: 'blue',
        icon: 'file-text',
        paragraphs: []
      }
    }
  },
  onLoad(options) {
    const a = articles[options.id]
    if (a) {
      this.article = a
    }
  },
  methods: {
    goBack() {
      uni.navigateBack()
    }
  }
}
</script>

<style scoped lang="scss">
.article {
  min-height: 100vh;
  background: #ffffff;

  &__head {
    padding: 20px 16px 0;
  }

  &__title {
    display: block;
    font-size: 18px;
    font-weight: 500;
    color: #212121;
    line-height: 1.4;
  }

  &__meta {
    display: block;
    margin-top: 8px;
    font-size: 12px;
    color: #757575;
  }

  &__cover {
    margin: 16px;
    height: 160px;
    border-radius: 12px;
    display: flex;
    align-items: center;
    justify-content: center;

    &--blue {
      background: linear-gradient(135deg, #64b5f6 0%, #2196f3 100%);
    }

    &--pink {
      background: linear-gradient(135deg, #f06292 0%, #ec407a 100%);
    }
  }

  &__body {
    padding: 0 16px 40px;
    display: flex;
    flex-direction: column;
    gap: 16px;
  }

  &__para {
    font-size: 14px;
    color: #757575;
    line-height: 1.6;
  }
}
</style>
