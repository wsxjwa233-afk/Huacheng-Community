<template>
  <view class="ht-page-fade">
    <ht-nav-bar title="个人中心">
      <template #right>
        <view class="nav-gear" @click="goSafe">
          <uni-icons type="gear" :size="20" color="#212121" />
        </view>
      </template>
    </ht-nav-bar>

    <!-- 状态B：滚动 ≥120px 时 ID 上移居中 -->
    <view
      v-if="scrolled"
      class="mine__idbar"
      :style="{ top: navHeight + 'px' }"
    >
      <text class="mine__idbar-text">ID: {{ user.id }}</text>
    </view>

    <view class="mine" :style="{ paddingTop: navHeight + 'px' }">
      <scroll-view scroll-y class="mine__scroll" @scroll="onScroll">
        <!-- ② 用户信息区 -->
        <view v-show="!scrolled" class="mine__user">
          <view class="mine__avatar">
            <ht-icon name="person" :size="36" color="#FFFFFF" />
          </view>
          <text class="mine__nick">{{ user.nick }}</text>
          <text class="mine__id">ID: {{ user.id }}</text>
        </view>

        <!-- ③ 快捷入口区 -->
        <view class="mine__quick">
          <view v-for="q in quickEntries" :key="q.name" class="mine__quick-item" @click="goQuick(q)">
            <view class="mine__quick-icon">
              <ht-icon v-if="isCustomIcon(q.icon)" :name="q.icon" :size="20" :color="q.color" />
              <uni-icons v-else :type="q.icon" :size="20" :color="q.color" />
              <view v-if="q.badge" class="mine__badge">
                <text class="mine__badge-text">{{ q.badge > 99 ? '99+' : q.badge }}</text>
              </view>
            </view>
            <text class="mine__quick-text">{{ q.name }}</text>
          </view>
        </view>

        <!-- ④ 功能列表（分组卡片） -->
        <view class="mine__groups">
          <view class="mine__group">
            <view class="mine__item" @click="goOrders('all')">
              <ht-icon name="file-text" :size="20" color="#4CAF50" />
              <text class="mine__item-text">我的订单</text>
              <text class="mine__item-more">查看全部</text>
              <uni-icons type="right" :size="12" color="#757575" />
            </view>
            <view class="mine__item" @click="goPayment">
              <uni-icons type="wallet" :size="20" color="#2196F3" />
              <text class="mine__item-text">支付记录</text>
              <uni-icons type="right" :size="12" color="#757575" />
            </view>
            <view class="mine__item" @click="goReview">
              <uni-icons type="star" :size="20" color="#FF9800" />
              <text class="mine__item-text">服务评价</text>
              <uni-icons type="right" :size="12" color="#757575" />
            </view>
          </view>

          <view class="mine__group">
            <view class="mine__item" @click="goRemind">
              <ht-icon name="clock" :size="20" color="#4CAF50" />
              <text class="mine__item-text">预约提醒</text>
              <uni-icons type="right" :size="12" color="#757575" />
            </view>
            <view class="mine__item" @click="goSafe">
              <ht-icon name="shield" :size="20" color="#424242" />
              <text class="mine__item-text">账号与安全</text>
              <uni-icons type="right" :size="12" color="#757575" />
            </view>
          </view>

          <view class="mine__group">
            <view class="mine__item" @click="goHelp">
              <uni-icons type="help" :size="20" color="#9E9E9E" />
              <text class="mine__item-text">帮助与反馈</text>
              <uni-icons type="right" :size="12" color="#757575" />
            </view>
            <view class="mine__item" @click="goAbout">
              <uni-icons type="info" :size="20" color="#9E9E9E" />
              <text class="mine__item-text">关于华町</text>
              <text class="mine__item-version">v2.1.0</text>
              <uni-icons type="right" :size="12" color="#757575" />
            </view>
          </view>
        </view>

        <view style="height: 90px"></view>
      </scroll-view>
    </view>

    <ht-tab-bar :active="4" />
  </view>
</template>

<script>
import { useAppStore, useOrderStore } from '@/stores/index.js'
import { getNavBarHeight } from '@/utils/nav.js'
import { isCustomIcon } from '@/utils/icons.js'

export default {
  data() {
    return {
      navHeight: getNavBarHeight(),
      scrolled: false
    }
  },
  computed: {
    user() {
      return useAppStore().user
    },
    quickEntries() {
      const orderStore = useOrderStore()
      return [
        {
          name: '社区订单',
          icon: 'file-text',
          color: '#4CAF50',
          badge: orderStore.communityCount,
          key: 'community'
        },
        {
          name: '教育订单',
          icon: 'book',
          color: '#2196F3',
          badge: orderStore.educationCount,
          key: 'education'
        },
        { name: '短剧收藏', icon: 'heart', color: '#FF9800', badge: 0, key: 'favorite' },
        { name: '联系客服', icon: 'phone', color: '#9C27B0', badge: 0, key: 'service' }
      ]
    }
  },
  methods: {
    isCustomIcon,
    onScroll(e) {
      this.scrolled = e.detail.scrollTop >= 120
    },
    goQuick(q) {
      if (q.key === 'community') {
        uni.navigateTo({ url: '/pages/order/list?type=community' })
      } else if (q.key === 'education') {
        uni.navigateTo({ url: '/pages/order/list?type=education' })
      } else if (q.key === 'favorite') {
        uni.navigateTo({ url: '/pages/favorite/index' })
      } else {
        this.contactService()
      }
    },
    goOrders(tab) {
      uni.navigateTo({ url: '/pages/order/list?tab=' + tab })
    },
    goPayment() {
      uni.navigateTo({ url: '/pages/order/payment' })
    },
    goReview() {
      uni.navigateTo({ url: '/pages/order/list?tab=review' })
    },
    goRemind() {
      uni.navigateTo({ url: '/pages/notification/index' })
    },
    goSafe() {
      uni.navigateTo({ url: '/pages/account/safe' })
    },
    goHelp() {
      uni.navigateTo({ url: '/pages/account/help' })
    },
    goAbout() {
      uni.navigateTo({ url: '/pages/about/index' })
    },
    contactService() {
      // #ifdef MP-WEIXIN
      wx.openCustomerServiceChat({
        extInfo: { url: '' },
        success: () => {},
        fail: () => {
          uni.showToast({ title: '客服功能未配置', icon: 'none' })
        }
      })
      // #endif
      // #ifndef MP-WEIXIN
      uni.showToast({ title: '客服会话需在微信端打开', icon: 'none' })
      // #endif
    }
  }
}
</script>

<style scoped lang="scss">
.nav-gear {
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.mine {
  height: 100vh;

  &__scroll {
    height: 100%;
  }

  &__idbar {
    position: fixed;
    left: 0;
    right: 0;
    z-index: 998;
    background: #ffffff;
    height: 40px;
    display: flex;
    align-items: center;
    justify-content: center;
    animation: mine-idbar-in 200ms ease-out;
  }

  &__idbar-text {
    font-size: 12px;
    color: #757575;
  }

  &__user {
    background: #ffffff;
    padding-top: 24px;
    padding-bottom: 4px;
    display: flex;
    flex-direction: column;
    align-items: center;
  }

  &__avatar {
    width: 80px;
    height: 80px;
    border-radius: 50%;
    background: linear-gradient(135deg, #81c784 0%, #4caf50 100%);
    display: flex;
    align-items: center;
    justify-content: center;
  }

  &__nick {
    margin-top: 12px;
    font-size: 18px;
    font-weight: 500;
    color: #212121;
  }

  &__id {
    margin-top: 4px;
    font-size: 12px;
    color: #757575;
  }

  &__quick {
    margin-top: 24px;
    margin-left: 24px;
    margin-right: 24px;
    display: flex;
    justify-content: space-between;
  }

  &__quick-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 4px;
  }

  &__quick-icon {
    width: 40px;
    height: 40px;
    border-radius: 12px;
    display: flex;
    align-items: center;
    justify-content: center;
    position: relative;
  }

  &__badge {
    position: absolute;
    top: -4px;
    right: -8px;
    min-width: 18px;
    height: 18px;
    border-radius: 9px;
    background: #f44336;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 0 4px;
  }

  &__badge-text {
    font-size: 10px;
    color: #ffffff;
  }

  &__quick-text {
    font-size: 12px;
    color: #212121;
  }

  &__groups {
    margin: 24px 16px 0;
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  &__group {
    background: #ffffff;
    border-radius: 12px;
    overflow: hidden;
  }

  &__item {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 16px;
    border-bottom: 1px solid #e0e0e0;

    &:last-child {
      border-bottom: none;
    }
  }

  &__item-text {
    flex: 1;
    font-size: 14px;
    color: #212121;
  }

  &__item-more {
    font-size: 12px;
    color: #757575;
  }

  &__item-version {
    font-size: 12px;
    color: #757575;
  }
}

@keyframes mine-idbar-in {
  from {
    opacity: 0;
    transform: translateY(-8px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
