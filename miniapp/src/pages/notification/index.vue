<template>
  <view class="ht-page-fade">
    <ht-nav-bar title="消息通知" back @back="goBack" />

    <view class="notice" :style="{ paddingTop: navHeight + 'px' }">
      <ht-empty v-if="!notifications.length" title="暂无通知" />
      <view v-else class="notice__list">
        <view
          v-for="n in notifications"
          :key="n.id"
          class="notice__card"
          @click="onTap(n)"
        >
          <view class="notice__icon" :class="'notice__icon--' + n.type">
            <ht-icon v-if="n.type === 'order'" name="file-text" :size="20" color="#FFFFFF" />
            <uni-icons v-else :type="n.type === 'activity' ? 'gift' : 'info'" :size="20" color="#FFFFFF" />
          </view>
          <view class="notice__info">
            <text class="notice__title">{{ n.title }}</text>
            <text class="notice__content">{{ n.content }}</text>
          </view>
          <text class="notice__time">{{ n.time }}</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script>
import { useAppStore } from '@/stores/index.js'
import { getNavBarHeight } from '@/utils/nav.js'

export default {
  data() {
    return {
      navHeight: getNavBarHeight()
    }
  },
  computed: {
    notifications() {
      return useAppStore().notifications
    }
  },
  methods: {
    onTap(n) {
      useAppStore().markRead(n.id)
      uni.showToast({ title: '已读', icon: 'none' })
    },
    goBack() {
      uni.navigateBack()
    }
  }
}
</script>

<style scoped lang="scss">
.notice {
  min-height: 100vh;

  &__list {
    padding: 16px;
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  &__card {
    background: #ffffff;
    border-radius: 12px;
    padding: 16px;
    display: flex;
    gap: 12px;
    align-items: flex-start;
  }

  &__icon {
    width: 40px;
    height: 40px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;

    &--activity {
      background: #ff9800;
    }

    &--order {
      background: #2196f3;
    }

    &--system {
      background: #4caf50;
    }
  }

  &__info {
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  &__title {
    font-size: 14px;
    font-weight: 500;
    color: #212121;
  }

  &__content {
    font-size: 12px;
    color: #757575;
    line-height: 1.5;
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
    overflow: hidden;
  }

  &__time {
    font-size: 12px;
    color: #757575;
    flex-shrink: 0;
  }
}
</style>
