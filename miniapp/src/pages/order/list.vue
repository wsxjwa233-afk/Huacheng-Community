<template>
  <view class="ht-page-fade">
    <ht-nav-bar title="我的订单" back @back="goBack">
      <template #right>
        <view class="nav-filter" @click="toggleTypeFilter">
          <uni-icons type="tune" :size="18" color="#212121" />
        </view>
      </template>
    </ht-nav-bar>

    <view class="orders" :style="{ paddingTop: navHeight + 'px' }">
      <!-- 分类 Tab -->
      <scroll-view scroll-x class="orders__tabs" :show-scrollbar="false">
        <view class="orders__tabs-inner">
          <view
            v-for="(t, i) in tabs"
            :key="t"
            class="orders__tab"
            @click="switchTab(i)"
          >
            <text class="orders__tab-text" :class="{ 'orders__tab-text--active': active === i }">{{ t }}</text>
            <view class="orders__tab-line" :class="{ 'orders__tab-line--active': active === i }"></view>
          </view>
        </view>
      </scroll-view>

      <!-- 订单列表 -->
      <ht-skeleton v-if="loading" :rows="4" />

      <view v-else class="orders__list">
        <ht-empty v-if="!list.length" title="暂无订单" />
        <view v-for="o in list" :key="o.id" class="orders__card">
          <view class="orders__card-top">
            <text class="orders__card-name">{{ o.name }}</text>
            <view class="orders__status" :class="'orders__status--' + statusKey(o.status)">
              <text class="orders__status-text">{{ o.status }}</text>
            </view>
          </view>
          <view class="orders__card-info">
            <text class="orders__card-line">{{ o.date }} {{ o.time }}</text>
            <text class="orders__card-line">{{ o.address }}</text>
          </view>
          <view class="orders__card-bottom">
            <text class="orders__card-price">
              <text class="orders__card-symbol">¥</text>{{ o.price }}
            </text>
            <view class="orders__card-actions">
              <view v-if="o.status === '待服务'" class="orders__btn orders__btn--ghost" @click="cancel(o)">
                取消预约
              </view>
              <view v-if="o.status === '待服务' || o.status === '进行中'" class="orders__btn orders__btn--solid" @click="complete(o)">
                确认完成
              </view>
              <view v-if="o.status === '待评价'" class="orders__btn orders__btn--solid" @click="goReview(o)">
                去评价
              </view>
            </view>
          </view>
        </view>
        <ht-load-more status="end" />
      </view>
    </view>
  </view>
</template>

<script>
import { useOrderStore } from '@/stores/index.js'
import { getNavBarHeight } from '@/utils/nav.js'

export default {
  data() {
    return {
      navHeight: getNavBarHeight(),
      tabs: ['全部', '待服务', '进行中', '已完成', '待评价'],
      active: 0,
      typeFilter: 'all',
      loading: true
    }
  },
  computed: {
    list() {
      const store = useOrderStore()
      let list = store.orders
      if (this.typeFilter !== 'all') {
        list = list.filter((o) => o.type === this.typeFilter)
      }
      if (this.active > 0) {
        list = list.filter((o) => o.status === this.tabs[this.active])
      }
      return list
    }
  },
  onLoad(options) {
    if (options && options.type) {
      this.typeFilter = options.type
    }
    if (options && options.tab === 'pending') {
      this.active = 1
    } else if (options && options.tab === 'review') {
      this.active = 4
    }
    setTimeout(() => {
      this.loading = false
    }, 300)
  },
  methods: {
    switchTab(i) {
      this.active = i
    },
    statusKey(status) {
      const map = { '待服务': 'pending', '进行中': 'ongoing', '已完成': 'done', '待评价': 'review' }
      return map[status] || 'pending'
    },
    toggleTypeFilter() {
      const options = ['all', 'community', 'education']
      const labels = ['全部类型', '社区服务订单', '教育服务订单']
      const idx = options.indexOf(this.typeFilter)
      const next = (idx + 1) % options.length
      this.typeFilter = options[next]
      uni.showToast({ title: labels[next], icon: 'none' })
    },
    cancel(o) {
      uni.showModal({
        title: '取消预约',
        content: '确定取消「' + o.name + '」的预约吗？',
        confirmColor: '#F44336',
        success: (res) => {
          if (res.confirm) {
            useOrderStore().cancelOrder(o.id)
            uni.showToast({ title: '已取消', icon: 'success' })
          }
        }
      })
    },
    complete(o) {
      useOrderStore().completeOrder(o.id)
      uni.showToast({ title: '已完成', icon: 'success' })
    },
    goReview(o) {
      uni.navigateTo({ url: '/pages/review/submit?id=' + o.id })
    },
    goBack() {
      uni.navigateBack()
    }
  }
}
</script>

<style scoped lang="scss">
.nav-filter {
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.orders {
  min-height: 100vh;

  &__tabs {
    width: 100%;
    height: 40px;
    border-bottom: 1px solid #e0e0e0;
    background: #ffffff;
  }

  &__tabs-inner {
    display: flex;
    height: 40px;
  }

  &__tab {
    position: relative;
    padding: 0 20px;
    height: 40px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }

  &__tab-text {
    font-size: 14px;
    color: #757575;
    line-height: 1;

    &--active {
      color: #212121;
      font-weight: 500;
    }
  }

  &__tab-line {
    position: absolute;
    bottom: 0;
    width: 16px;
    height: 2px;
    border-radius: 1px;
    background: transparent;

    &--active {
      background: #4caf50;
    }
  }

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
  }

  &__card-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  &__card-name {
    font-size: 14px;
    font-weight: 500;
    color: #212121;
  }

  &__status {
    padding: 2px 8px;
    border-radius: 4px;

    &--pending {
      background: #fff3e0;

      .orders__status-text {
        color: #e65100;
      }
    }

    &--ongoing {
      background: #e3f2fd;

      .orders__status-text {
        color: #2196f3;
      }
    }

    &--done {
      background: #e8f5e9;

      .orders__status-text {
        color: #2e7d32;
      }
    }

    &--review {
      background: #f3e5f5;

      .orders__status-text {
        color: #9c27b0;
      }
    }
  }

  &__status-text {
    font-size: 12px;
  }

  &__card-info {
    margin-top: 12px;
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  &__card-line {
    font-size: 12px;
    color: #757575;
  }

  &__card-bottom {
    margin-top: 12px;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  &__card-price {
    font-size: 14px;
    font-weight: 500;
    color: #f44336;
  }

  &__card-symbol {
    font-size: 12px;
  }

  &__card-actions {
    display: flex;
    gap: 8px;
  }

  &__btn {
    padding: 6px 14px;
    border-radius: 16px;
    font-size: 12px;

    &--ghost {
      border: 1px solid #e0e0e0;
      color: #757575;
    }

    &--solid {
      background: #4caf50;
      color: #ffffff;
    }
  }
}
</style>
