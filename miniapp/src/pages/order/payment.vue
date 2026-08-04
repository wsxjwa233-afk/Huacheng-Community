<template>
  <view class="ht-page-fade">
    <ht-nav-bar title="支付记录" back @back="goBack" />

    <view class="pay" :style="{ paddingTop: navHeight + 'px' }">
      <view v-if="!list.length" class="pay__empty-wrap">
        <ht-empty title="暂无支付记录" />
      </view>
      <view v-else class="pay__list">
        <view
          v-for="p in list"
          :key="p.id"
          class="pay__card"
          @click="toggle(p.id)"
        >
          <view class="pay__row">
            <view class="pay__icon">
              <uni-icons type="wallet" :size="20" color="#2196F3" />
            </view>
            <view class="pay__info">
              <text class="pay__name">{{ p.name }}</text>
              <text class="pay__time">{{ p.time }}</text>
            </view>
            <text class="pay__amount" :class="p.type === 'refund' ? 'pay__amount--refund' : 'pay__amount--expense'">
              {{ p.type === 'refund' ? '+' : '-' }}¥{{ p.amount }}
            </text>
          </view>
          <view v-if="expanded === p.id" class="pay__detail">
            <view class="pay__detail-line">
              <text class="pay__detail-label">支付方式</text>
              <text class="pay__detail-value">{{ p.method }}</text>
            </view>
            <view class="pay__detail-line">
              <text class="pay__detail-label">订单号</text>
              <text class="pay__detail-value">{{ p.orderNo }}</text>
            </view>
            <view class="pay__detail-line">
              <text class="pay__detail-label">交易时间</text>
              <text class="pay__detail-value">{{ p.tradeTime }}</text>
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
      expanded: ''
    }
  },
  computed: {
    list() {
      return useOrderStore().payments
    }
  },
  methods: {
    toggle(id) {
      this.expanded = this.expanded === id ? '' : id
    },
    goBack() {
      uni.navigateBack()
    }
  }
}
</script>

<style scoped lang="scss">
.pay {
  min-height: 100vh;

  &__empty-wrap {
    padding-top: 40px;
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

  &__row {
    display: flex;
    align-items: center;
    gap: 12px;
  }

  &__icon {
    width: 40px;
    height: 40px;
    border-radius: 50%;
    background: #e3f2fd;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }

  &__info {
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  &__name {
    font-size: 14px;
    font-weight: 500;
    color: #212121;
  }

  &__time {
    font-size: 12px;
    color: #757575;
  }

  &__amount {
    font-size: 16px;
    font-weight: 500;

    &--expense {
      color: #f44336;
    }

    &--refund {
      color: #4caf50;
    }
  }

  &__detail {
    margin-top: 12px;
    padding-top: 12px;
    border-top: 1px solid #e0e0e0;
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  &__detail-line {
    display: flex;
    justify-content: space-between;
    gap: 16px;
  }

  &__detail-label {
    font-size: 12px;
    color: #757575;
    flex-shrink: 0;
  }

  &__detail-value {
    font-size: 12px;
    color: #212121;
    word-break: break-all;
    text-align: right;
  }
}
</style>
