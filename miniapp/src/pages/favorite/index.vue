<template>
  <view class="ht-page-fade">
    <ht-nav-bar title="我的收藏" back @back="goBack" />

    <view class="fav" :style="{ paddingTop: navHeight + 'px' }">
      <ht-empty v-if="!list.length" title="暂无收藏" desc="去短剧页收藏喜欢的剧集吧" />
      <view v-else class="fav__grid">
        <view
          v-for="d in list"
          :key="d.id"
          class="fav__wrap"
          @touchstart="touchStart($event, d.id)"
          @touchmove="touchMove($event, d.id)"
          @touchend="touchEnd(d.id)"
          @touchcancel="touchEnd(d.id)"
        >
          <view
            class="fav__card"
            :class="{ 'fav__card--slide': openId === d.id }"
            :style="{ transform: openId === d.id ? 'translateX(-72px)' : '' }"
            @click="goVideo(d)"
          >
            <view class="fav__cover" :class="'fav__cover--' + d.gradient">
              <ht-icon :name="d.icon" :size="32" color="#FFFFFF" />
              <view class="fav__episodes">{{ d.episodes }}集</view>
            </view>
            <view class="fav__body">
              <text class="fav__name">{{ d.title }}</text>
              <text class="fav__meta">{{ d.category }} · {{ formatCount(d.likes) }}赞</text>
            </view>
          </view>
          <view class="fav__delete" @click="remove(d)">
            <text class="fav__delete-text">删除</text>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script>
import { useServiceStore, useAppStore } from '@/stores/index.js'
import { getNavBarHeight } from '@/utils/nav.js'
import { formatCount } from '@/utils/format.js'

export default {
  data() {
    return {
      navHeight: getNavBarHeight(),
      openId: '',
      startX: 0
    }
  },
  computed: {
    list() {
      const appStore = useAppStore()
      const serviceStore = useServiceStore()
      return appStore.favorites
        .map((id) => serviceStore.dramaById(id))
        .filter(Boolean)
    }
  },
  methods: {
    formatCount,
    touchStart(e, id) {
      this.startX = e.touches[0].clientX
      if (this.openId && this.openId !== id) {
        this.openId = ''
      }
    },
    touchMove(e, id) {
      if (!this.openId) {
        const dx = e.touches[0].clientX - this.startX
        if (dx < -40) {
          this.openId = id
        }
      }
    },
    touchEnd() {},
    remove(d) {
      useAppStore().toggleFavorite(d.id)
      this.openId = ''
      uni.showToast({ title: '已删除', icon: 'none' })
    },
    goVideo(d) {
      if (this.openId === d.id) {
        this.openId = ''
        return
      }
      uni.navigateTo({ url: '/pages/video/index?id=' + d.id })
    },
    goBack() {
      uni.navigateBack()
    }
  }
}
</script>

<style scoped lang="scss">
.fav {
  min-height: 100vh;

  &__grid {
    padding: 16px;
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  &__wrap {
    position: relative;
    overflow: hidden;
    border-radius: 12px;
  }

  &__card {
    background: #ffffff;
    border-radius: 12px;
    padding: 12px;
    display: flex;
    gap: 12px;
    transition: transform 200ms ease-out;
    position: relative;
    z-index: 1;
  }

  &__cover {
    width: 88px;
    height: 66px;
    border-radius: 8px;
    flex-shrink: 0;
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
    top: 4px;
    right: 4px;
    background: #4caf50;
    color: #ffffff;
    font-size: 10px;
    padding: 1px 4px;
    border-radius: 4px;
  }

  &__body {
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 6px;
    justify-content: center;
    overflow: hidden;
  }

  &__name {
    font-size: 14px;
    color: #212121;
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
  }

  &__meta {
    font-size: 12px;
    color: #757575;
  }

  &__delete {
    position: absolute;
    right: 0;
    top: 0;
    bottom: 0;
    width: 72px;
    background: #f44336;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 0 12px 12px 0;
  }

  &__delete-text {
    font-size: 14px;
    color: #ffffff;
  }
}
</style>
