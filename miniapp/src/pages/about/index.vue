<template>
  <view class="ht-page-fade">
    <ht-nav-bar title="关于华町" back @back="goBack" />

    <view class="about" :style="{ paddingTop: navHeight + 'px' }">
      <view class="about__logo">
        <uni-icons type="home" :size="40" color="#FFFFFF" />
      </view>
      <text class="about__name">华町社区</text>
      <text class="about__version">v2.1.0</text>
      <text class="about__slogan">社区生活 · 便民服务 · 内容消费</text>

      <view class="about__links">
        <text class="about__link" @click="onLink">用户协议</text>
        <view class="about__divider"></view>
        <text class="about__link" @click="onLink">隐私政策</text>
      </view>
    </view>
  </view>
</template>

<script>
import { getNavBarHeight } from '@/utils/nav.js'

export default {
  data() {
    return {
      navHeight: getNavBarHeight()
    }
  },
  methods: {
    onLink() {
      uni.showToast({ title: '文档内容待补充', icon: 'none' })
    },
    goBack() {
      uni.navigateBack()
    }
  }
}
</script>

<style scoped lang="scss">
.about {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding-top: 80px;

  &__logo {
    width: 80px;
    height: 80px;
    border-radius: 50%;
    background: linear-gradient(135deg, #81c784 0%, #4caf50 100%);
    display: flex;
    align-items: center;
    justify-content: center;
  }

  &__name {
    margin-top: 16px;
    font-size: 18px;
    font-weight: 500;
    color: #212121;
  }

  &__version {
    margin-top: 8px;
    font-size: 14px;
    color: #757575;
  }

  &__slogan {
    margin-top: 24px;
    font-size: 12px;
    color: #9e9e9e;
  }

  &__links {
    position: fixed;
    bottom: 60px;
    left: 0;
    right: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 12px;
  }

  &__link {
    font-size: 12px;
    color: #757575;
  }

  &__divider {
    width: 1px;
    height: 12px;
    background: #e0e0e0;
  }
}
</style>
