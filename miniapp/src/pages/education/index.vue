<template>
  <view class="ht-page-fade">
    <ht-nav-bar title="教育服务" back @back="goBack">
      <template #right>
        <view class="nav-search" @click="goSearch">
          <uni-icons type="search" :size="20" color="#212121" />
        </view>
      </template>
    </ht-nav-bar>

    <view class="edu" :style="{ paddingTop: navHeight + 'px' }">
      <!-- ② 热门报名 Banner -->
      <view class="edu__banner" @click="goHot">
        <view class="edu__banner-tag">热门报名</view>
        <text class="edu__banner-title">华町配套幼儿园秋季招生</text>
        <text class="edu__banner-desc">2026年秋季学期小班/中班/大班同步招生，名额有限，欢迎家长咨询报名</text>
      </view>

      <!-- ③ 幼儿园服务区 -->
      <view class="edu__section-title">
        <view class="edu__bar"></view>
        <text class="edu__section-text">幼儿园服务</text>
      </view>
      <view class="edu__list">
        <view
          v-for="s in kindergartenList"
          :key="s.id"
          class="edu__card"
          @click="goDetail(s)"
        >
          <view class="edu__ring" :style="{ borderColor: s.ringColor }">
            <ht-icon :name="s.icon" :size="24" :color="s.iconColor" />
          </view>
          <view class="edu__info">
            <text class="edu__name">{{ s.name }}</text>
            <text class="edu__desc">{{ s.desc }}</text>
            <text class="edu__time">{{ s.time }}</text>
          </view>
          <view class="edu__right">
            <view v-if="s.free" class="edu__free">免费</view>
            <text v-else class="edu__price">{{ s.price }}</text>
          </view>
        </view>
      </view>

      <!-- ④ 继续教育区 -->
      <view class="edu__section-title">
        <view class="edu__bar"></view>
        <text class="edu__section-text">继续教育</text>
      </view>
      <view class="edu__list">
        <view
          v-for="s in adultList"
          :key="s.id"
          class="edu__card"
          @click="goDetail(s)"
        >
          <view class="edu__ring" :style="{ borderColor: s.ringColor }">
            <ht-icon :name="s.icon" :size="24" :color="s.iconColor" />
          </view>
          <view class="edu__info">
            <text class="edu__name">{{ s.name }}</text>
            <text class="edu__desc">{{ s.desc }}</text>
            <text class="edu__time">{{ s.time }}</text>
          </view>
          <view class="edu__right">
            <text class="edu__price" :class="{ 'edu__price--black': s.blackPrice }">{{ s.price }}</text>
          </view>
        </view>
      </view>

      <view style="height: 90px"></view>
    </view>

    <ht-tab-bar :active="3" />
  </view>
</template>

<script>
import { useServiceStore } from '@/stores/index.js'
import { getNavBarHeight } from '@/utils/nav.js'

export default {
  data() {
    return {
      navHeight: getNavBarHeight()
    }
  },
  computed: {
    kindergartenList() {
      return useServiceStore().educationServices.filter((s) => s.id <= 2)
    },
    adultList() {
      return useServiceStore().educationServices.filter((s) => s.id > 2)
    }
  },
  methods: {
    goDetail(s) {
      uni.navigateTo({ url: '/pages/education/detail?id=' + s.id })
    },
    goHot() {
      uni.navigateTo({ url: '/pages/education/detail?id=1' })
    },
    goSearch() {
      uni.navigateTo({ url: '/pages/search/index?scope=education' })
    },
    goBack() {
      const pages = getCurrentPages()
      if (pages.length > 1) {
        uni.navigateBack()
      } else {
        uni.reLaunch({ url: '/pages/index/index' })
      }
    }
  }
}
</script>

<style scoped lang="scss">
.nav-search {
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.edu {
  min-height: 100vh;

  &__banner {
    margin: 16px 16px 0;
    border-radius: 12px;
    background: linear-gradient(135deg, #e8f5e9 0%, #c8e6c9 100%);
    padding: 16px;
    display: flex;
    flex-direction: column;
    gap: 8px;
    align-items: flex-start;
  }

  &__banner-tag {
    background: #4caf50;
    color: #ffffff;
    font-size: 10px;
    padding: 2px 8px;
    border-radius: 4px;
  }

  &__banner-title {
    font-size: 16px;
    font-weight: 500;
    color: #212121;
  }

  &__banner-desc {
    font-size: 12px;
    color: #757575;
    line-height: 1.5;
  }

  &__section-title {
    margin: 24px 16px 12px;
    display: flex;
    align-items: center;
    gap: 8px;
  }

  &__bar {
    width: 4px;
    height: 16px;
    border-radius: 2px;
    background: #4caf50;
  }

  &__section-text {
    font-size: 14px;
    font-weight: 500;
    color: #212121;
  }

  &__list {
    padding: 0 16px;
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  &__card {
    background: #ffffff;
    border-radius: 12px;
    padding: 16px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
    display: flex;
    align-items: center;
    gap: 12px;
  }

  &__ring {
    width: 48px;
    height: 48px;
    border-radius: 50%;
    border: 2px solid #4caf50;
    background: #ffffff;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }

  &__info {
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 2px;
    overflow: hidden;
  }

  &__name {
    font-size: 14px;
    font-weight: 500;
    color: #212121;
  }

  &__desc {
    font-size: 12px;
    color: #757575;
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
  }

  &__time {
    font-size: 12px;
    color: #757575;
  }

  &__right {
    flex-shrink: 0;
  }

  &__free {
    background: #fff3e0;
    color: #e65100;
    font-size: 12px;
    padding: 2px 6px;
    border-radius: 4px;
  }

  &__price {
    font-size: 14px;
    color: #f44336;

    &--black {
      color: #212121;
    }
  }
}
</style>
