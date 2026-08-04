<template>
  <view class="ht-page-fade">
    <ht-nav-bar title="账号与安全" back @back="goBack" />

    <view class="safe" :style="{ paddingTop: navHeight + 'px' }">
      <view class="safe__group">
        <view class="safe__item">
          <text class="safe__label">手机号</text>
          <text class="safe__value">{{ user.phone }}</text>
          <view class="safe__change" @click="changePhone">
            <text class="safe__change-text">更换</text>
          </view>
        </view>
        <view class="safe__item">
          <text class="safe__label">微信绑定</text>
          <text class="safe__value">已绑定</text>
          <uni-icons type="right" :size="12" color="#757575" />
        </view>
        <view class="safe__item" @click="changePwd">
          <text class="safe__label">登录密码</text>
          <text class="safe__value">已设置</text>
          <uni-icons type="right" :size="12" color="#757575" />
        </view>
      </view>

      <view class="safe__logout" @click="logout">
        <text class="safe__logout-text">注销账号</text>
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
    user() {
      return useAppStore().user
    }
  },
  methods: {
    changePhone() {
      uni.showToast({ title: '请联系客服更换手机号', icon: 'none' })
    },
    changePwd() {
      uni.showToast({ title: '修改密码功能开发中', icon: 'none' })
    },
    logout() {
      uni.showModal({
        title: '注销账号',
        content: '注销后账号数据将被清除，确定继续吗？',
        confirmColor: '#F44336',
        success: (res) => {
          if (res.confirm) {
            uni.showToast({ title: '演示环境不支持注销', icon: 'none' })
          }
        }
      })
    },
    goBack() {
      uni.navigateBack()
    }
  }
}
</script>

<style scoped lang="scss">
.safe {
  min-height: 100vh;

  &__group {
    margin: 16px;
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

  &__label {
    flex: 1;
    font-size: 14px;
    color: #212121;
  }

  &__value {
    font-size: 14px;
    color: #757575;
  }

  &__change {
    padding: 4px 12px;
    border: 1px solid #4caf50;
    border-radius: 16px;
  }

  &__change-text {
    font-size: 12px;
    color: #4caf50;
  }

  &__logout {
    margin: 24px 16px;
    background: #ffffff;
    border-radius: 12px;
    padding: 16px;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  &__logout-text {
    font-size: 14px;
    color: #f44336;
  }
}
</style>
