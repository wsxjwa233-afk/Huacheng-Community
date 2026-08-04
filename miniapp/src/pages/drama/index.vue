<template>
  <view class="ht-page-fade">
    <ht-nav-bar title="AI短剧" title-align="left" title-color="#212121" bg="#FFFFFF">
      <template #right>
        <view class="nav-bell" @click="goNotification">
          <uni-icons type="notification" :size="20" color="#212121" />
        </view>
      </template>
    </ht-nav-bar>

    <view class="drama" :style="{ paddingTop: navHeight + 'px' }">
      <!-- ② 搜索栏 -->
      <view class="drama__search" @click="goSearch">
        <uni-icons type="search" :size="16" color="#9E9E9E" />
        <text class="drama__search-text">搜索短剧名称或关键词...</text>
      </view>

      <!-- ③ Banner -->
      <view class="drama__banner">
        <text class="drama__banner-title">AI科技短剧</text>
        <text class="drama__banner-sub">用AI讲述身边的温暖故事</text>
        <text class="drama__banner-footer">每周更新，精彩不断</text>
      </view>

      <!-- ④ 分类标签 -->
      <scroll-view scroll-x class="drama__tags" :show-scrollbar="false">
        <view class="drama__tags-inner">
          <view
            v-for="(t, i) in categories"
            :key="t"
            class="drama__tag"
            :class="{ 'drama__tag--active': active === i }"
            @click="switchTag(i)"
          >
            <text class="drama__tag-text">{{ t }}</text>
          </view>
        </view>
      </scroll-view>

      <!-- ⑤ 短剧网格 -->
      <view class="drama__grid">
        <view
          v-for="d in list"
          :key="d.id"
          class="drama__card"
          @click="goVideo(d)"
        >
          <view class="drama__cover" :class="'drama__cover--' + d.gradient">
            <ht-icon :name="d.icon" :size="40" color="#FFFFFF" />
            <view class="drama__episodes">{{ d.episodes }}集</view>
            <view class="drama__plays">
              <ht-icon name="play" :size="8" color="#FFFFFF" />
              <text class="drama__plays-text">{{ formatCount(d.plays) }}</text>
            </view>
          </view>
          <view class="drama__body">
            <text class="drama__name">{{ d.title }}</text>
            <view class="drama__meta">
              <uni-icons type="heart" :size="12" color="#757575" />
              <text class="drama__meta-text">{{ formatCount(d.likes) }}</text>
              <text v-if="d.comments" class="drama__meta-sep">|</text>
              <text v-if="d.comments" class="drama__meta-text">{{ formatCount(d.comments) }}</text>
            </view>
          </view>
        </view>
      </view>

      <ht-load-more status="end" />
      <view style="height: 90px"></view>
    </view>

    <ht-tab-bar :active="2" />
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
      active: 0
    }
  },
  computed: {
    categories() {
      return useServiceStore().dramaCategories
    },
    list() {
      const store = useServiceStore()
      if (this.active === 0) return store.dramas
      const name = store.dramaCategories[this.active]
      return store.dramas.filter((d) => d.category === name)
    }
  },
  methods: {
    formatCount,
    switchTag(i) {
      this.active = i
    },
    goVideo(d) {
      uni.navigateTo({ url: '/pages/video/index?id=' + d.id })
    },
    goSearch() {
      uni.navigateTo({ url: '/pages/search/index?scope=drama' })
    },
    goNotification() {
      uni.navigateTo({ url: '/pages/notification/index' })
    }
  }
}
</script>

<style scoped lang="scss">
.nav-bell {
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.drama {
  min-height: 100vh;

  &__search {
    margin: 16px;
    height: 40px;
    background: #f5f5f5;
    border-radius: 20px;
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 0 16px;
  }

  &__search-text {
    font-size: 14px;
    color: #9e9e9e;
  }

  &__banner {
    margin: 0 16px;
    border-radius: 12px;
    background: linear-gradient(135deg, #66bb6a 0%, #43a047 100%);
    padding: 16px;
    display: flex;
    flex-direction: column;
    gap: 6px;
  }

  &__banner-title {
    font-size: 18px;
    font-weight: 500;
    color: #ffffff;
  }

  &__banner-sub {
    font-size: 14px;
    color: #ffffff;
  }

  &__banner-footer {
    font-size: 12px;
    color: rgba(255, 255, 255, 0.8);
  }

  &__tags {
    margin-top: 16px;
    width: 100%;
  }

  &__tags-inner {
    display: flex;
    gap: 8px;
    padding: 0 16px;
  }

  &__tag {
    padding: 6px 16px;
    border-radius: 16px;
    background: #ffffff;
    border: 1px solid #4caf50;
    flex-shrink: 0;

    &--active {
      background: #4caf50;
      border-color: #4caf50;
    }
  }

  &__tag-text {
    font-size: 12px;
    color: #4caf50;

    .drama__tag--active & {
      color: #ffffff;
    }
  }

  &__grid {
    margin: 16px 16px 0;
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
  }

  &__card {
    width: calc((100% - 12px) / 2);
    background: #ffffff;
    border-radius: 12px;
    overflow: hidden;
  }

  &__cover {
    height: 140px;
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

  &__episodes {
    position: absolute;
    top: 8px;
    right: 8px;
    background: #4caf50;
    color: #ffffff;
    font-size: 10px;
    padding: 2px 6px;
    border-radius: 4px;
  }

  &__plays {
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

  &__plays-text {
    font-size: 10px;
    color: #ffffff;
  }

  &__body {
    padding: 8px;
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  &__name {
    font-size: 14px;
    color: #212121;
    line-height: 1.4;
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
    overflow: hidden;
  }

  &__meta {
    display: flex;
    align-items: center;
    gap: 2px;
  }

  &__meta-text {
    font-size: 12px;
    color: #757575;
  }

  &__meta-sep {
    font-size: 12px;
    color: #757575;
    margin: 0 4px;
  }
}
</style>
