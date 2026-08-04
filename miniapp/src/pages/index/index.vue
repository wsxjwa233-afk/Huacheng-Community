<template>
  <view class="ht-page-fade">
    <ht-nav-bar bg="#4CAF50" title="华町社区" title-color="#FFFFFF" title-align="left" />

    <view class="home" :style="{ paddingTop: navHeight + 'px' }">
      <scroll-view scroll-y class="home__scroll" @scroll="onScroll">
        <!-- ② 轮播 Banner -->
        <swiper
          class="home__banner"
          autoplay
          interval="5000"
          circular
          :current="bannerIndex"
          @change="onBannerChange"
        >
          <swiper-item v-for="b in banners" :key="b.id" @click="goBanner(b)">
            <view class="home__banner-card">
              <view class="home__banner-text">
                <text class="home__banner-title">{{ b.title }}</text>
                <text class="home__banner-desc">{{ b.desc }}</text>
              </view>
              <view class="home__banner-icon">
                <ht-icon name="person" :size="60" color="#FFFFFF" />
              </view>
            </view>
          </swiper-item>
        </swiper>
        <view class="home__dots">
          <view
            v-for="(b, i) in banners"
            :key="b.id"
            class="home__dot"
            :class="{ 'home__dot--active': i === bannerIndex }"
          ></view>
        </view>

        <!-- ③ 快捷入口区（滚动 ≥80px 变形） -->
        <view class="home__quick" :class="{ 'home__quick--morph': morphed }">
          <view
            v-for="q in quickEntries"
            :key="q.name"
            class="home__quick-item"
            :class="{ 'home__quick-item--morph': morphed }"
            @click="goQuick(q)"
          >
            <view class="home__quick-icon" :style="{ background: q.softColor }">
              <ht-icon v-if="q.custom" :name="q.icon" :size="24" :color="q.color" />
              <uni-icons v-else :type="q.icon" :size="24" :color="q.color" />
            </view>
            <text class="home__quick-text">{{ q.name }}</text>
          </view>
        </view>

        <!-- ④ 福利活动 Banner -->
        <view class="home__welfare" @click="goWelfare">
          <view class="home__welfare-tag">福利</view>
          <text class="home__welfare-text">社区家政服务节，首单立减30元</text>
          <uni-icons type="right" :size="14" color="#E65100" />
        </view>

        <!-- ⑤ 最新推荐 -->
        <view class="home__rec-head">
          <text class="home__rec-title">最新推荐</text>
          <view class="home__rec-more" @click="goMore">
            <text class="home__rec-more-text">更多</text>
            <uni-icons type="right" :size="12" color="#757575" />
          </view>
        </view>
        <view class="home__rec-grid">
          <view
            v-for="r in recommendations"
            :key="r.id"
            class="home__rec-card"
            @click="goRec(r)"
          >
            <view class="home__rec-cover" :class="'home__rec-cover--' + r.gradient">
              <ht-icon :name="r.icon" :size="36" color="#FFFFFF" />
              <view v-if="r.plays" class="home__rec-play">
                <ht-icon name="play" :size="8" color="#FFFFFF" />
                <text class="home__rec-play-text">{{ formatCount(r.plays) }}</text>
              </view>
            </view>
            <view class="home__rec-body">
              <text class="home__rec-name">{{ r.title }}</text>
              <text class="home__rec-footer">{{ r.footer }}</text>
            </view>
          </view>
        </view>

        <view style="height: 90px"></view>
      </scroll-view>
    </view>

    <ht-tab-bar :active="0" />
  </view>
</template>

<script>
import { useServiceStore } from '@/stores/index.js'
import { getNavBarHeight } from '@/utils/nav.js'
import { formatCount } from '@/utils/format.js'

export default {
  data() {
    return {
      navHeight: getNavBarHeight(),
      morphed: false,
      bannerIndex: 0,
      quickEntries: [
        { name: '民生康养', icon: 'home', color: '#4CAF50', softColor: '#E8F5E9', custom: false, target: 'community' },
        { name: '教育服务', icon: 'book', color: '#2196F3', softColor: '#E3F2FD', custom: true, target: 'education' },
        { name: 'AI短剧', icon: 'play', color: '#FF9800', softColor: '#FFF3E0', custom: true, target: 'drama' }
      ]
    }
  },
  computed: {
    banners() {
      return useServiceStore().banners
    },
    recommendations() {
      return useServiceStore().recommendations
    }
  },
  methods: {
    formatCount,
    onScroll(e) {
      const top = e.detail.scrollTop
      this.morphed = top >= 80
    },
    onBannerChange(e) {
      this.bannerIndex = e.detail.current
    },
    goBanner(b) {
      uni.reLaunch({
        url: '/pages/community/index?cat=' + b.category + '&from=home'
      })
    },
    goWelfare() {
      uni.reLaunch({
        url: '/pages/community/index?cat=housekeeping&from=home'
      })
    },
    goQuick(q) {
      if (q.target === 'community') {
        uni.reLaunch({ url: '/pages/community/index?cat=housekeeping&from=home' })
      } else if (q.target === 'education') {
        uni.reLaunch({ url: '/pages/education/index' })
      } else {
        uni.reLaunch({ url: '/pages/drama/index' })
      }
    },
    goMore() {
      uni.navigateTo({ url: '/pages/search/index?scope=global' })
    },
    goRec(r) {
      if (r.type === 'drama') {
        uni.navigateTo({ url: '/pages/video/index?id=' + r.dramaId })
      } else {
        uni.navigateTo({ url: '/pages/article/index?id=' + r.id })
      }
    }
  }
}
</script>

<style scoped lang="scss">
.home {
  height: 100vh;

  &__scroll {
    height: 100%;
  }

  /* ② 轮播 Banner */
  &__banner {
    margin: 16px 16px 0;
    height: 140px;
  }

  &__banner-card {
    height: 140px;
    border-radius: 16px;
    background: linear-gradient(135deg, #e8f5e9 0%, #c8e6c9 100%);
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 24px;
    overflow: hidden;
  }

  &__banner-text {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  &__banner-title {
    font-size: 16px;
    font-weight: 500;
    color: #212121;
  }

  &__banner-desc {
    font-size: 12px;
    color: #757575;
    max-width: 220px;
  }

  &__banner-icon {
    width: 60px;
    height: 60px;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  &__dots {
    display: flex;
    justify-content: center;
    gap: 6px;
    margin-top: 8px;
  }

  &__dot {
    width: 6px;
    height: 6px;
    border-radius: 3px;
    background: #e0e0e0;
    transition: background 200ms;

    &--active {
      background: #4caf50;
    }
  }

  /* ③ 快捷入口 */
  &__quick {
    margin: 16px;
    height: 80px;
    display: flex;
    align-items: center;
    justify-content: space-around;
    border-radius: 12px;
    background: transparent;
    transition: all 200ms ease-out;
  }

  &__quick--morph {
    background: transparent;
  }

  &__quick-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 4px;
    width: calc((100% - 24px) / 3);
    height: 80px;
    justify-content: center;
    background: #ffffff;
    border-radius: 12px;
    transition: all 200ms ease-out;
  }

  &__quick-item--morph {
    flex-direction: row;
    gap: 6px;
    width: 30%;
    height: 44px;
    justify-content: center;
    background: #ffffff;
    border: 1px solid #e0e0e0;
    border-radius: 12px;
    padding: 14px 0;
  }

  &__quick-icon {
    width: 48px;
    height: 48px;
    border-radius: 12px;
    background: transparent;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 200ms ease-out;
  }

  &__quick-item--morph &__quick-icon {
    width: 20px;
    height: 20px;
    background: transparent;
  }

  &__quick-text {
    font-size: 12px;
    color: #212121;
    line-height: 1;
  }

  /* ④ 福利 Banner */
  &__welfare {
    margin: 0 16px;
    height: 44px;
    border-radius: 12px;
    background: linear-gradient(135deg, #fff3e0 0%, #ffe0b2 100%);
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 0 12px;
  }

  &__welfare-tag {
    background: #ff9800;
    color: #ffffff;
    font-size: 10px;
    padding: 2px 6px;
    border-radius: 4px;
    flex-shrink: 0;
  }

  &__welfare-text {
    flex: 1;
    font-size: 14px;
    color: #e65100;
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
  }

  /* ⑤ 最新推荐 */
  &__rec-head {
    margin: 16px 16px 0;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  &__rec-title {
    font-size: 16px;
    font-weight: 500;
    color: #212121;
  }

  &__rec-more {
    display: flex;
    align-items: center;
    gap: 2px;
  }

  &__rec-more-text {
    font-size: 12px;
    color: #757575;
  }

  &__rec-grid {
    margin: 12px 16px 0;
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
  }

  &__rec-card {
    width: calc((100% - 12px) / 2);
    border-radius: 12px;
    background: #ffffff;
    overflow: hidden;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
  }

  &__rec-cover {
    height: 100px;
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;

    &--green-strong {
      background: linear-gradient(135deg, #66bb6a 0%, #43a047 100%);
    }

    &--blue {
      background: linear-gradient(135deg, #64b5f6 0%, #2196f3 100%);
    }

    &--yellow {
      background: linear-gradient(135deg, #ffd54f 0%, #ffb300 100%);
    }

    &--pink {
      background: linear-gradient(135deg, #f06292 0%, #ec407a 100%);
    }
  }

  &__rec-play {
    position: absolute;
    left: 8px;
    bottom: 8px;
    background: rgba(0, 0, 0, 0.5);
    border-radius: 4px;
    padding: 2px 6px;
    display: flex;
    align-items: center;
    gap: 2px;
  }

  &__rec-play-text {
    font-size: 10px;
    color: #ffffff;
  }

  &__rec-body {
    padding: 8px;
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  &__rec-name {
    font-size: 14px;
    color: #212121;
    line-height: 1.4;
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
    overflow: hidden;
  }

  &__rec-footer {
    font-size: 12px;
    color: #757575;
  }
}
</style>
