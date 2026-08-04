<template>
  <view class="ht-page-fade">
    <ht-nav-bar title="帮助与反馈" back @back="goBack" />

    <view class="help" :style="{ paddingTop: navHeight + 'px', paddingBottom: '100px' }">
      <view class="help__group">
        <view
          v-for="(f, i) in faqs"
          :key="i"
          class="help__faq"
          @click="toggle(i)"
        >
          <view class="help__faq-head">
            <text class="help__faq-q">{{ f.q }}</text>
            <uni-icons
              :type="open === i ? 'up' : 'down'"
              :size="14"
              color="#757575"
            />
          </view>
          <view v-if="open === i" class="help__faq-body">
            <text class="help__faq-a">{{ f.a }}</text>
          </view>
        </view>
      </view>
    </view>

    <!-- 底部固定按钮 -->
    <view class="help__footer">
      <view class="help__btn" @click="showFeedback = true">意见反馈</view>
    </view>

    <!-- 意见反馈弹窗 -->
    <view v-if="showFeedback" class="help__mask" @click="showFeedback = false"></view>
    <view v-if="showFeedback" class="help__sheet">
      <view class="help__sheet-handle"></view>
      <text class="help__sheet-title">意见反馈</text>
      <view class="help__sheet-body">
        <view class="help__field">
          <text class="help__label">问题类型</text>
          <picker :range="types" :value="typeIndex" @change="onTypeChange">
            <view class="help__picker">
              <text class="help__picker-text">{{ types[typeIndex] }}</text>
              <uni-icons type="arrow-down" :size="14" color="#9E9E9E" />
            </view>
          </picker>
        </view>
        <view class="help__field">
          <text class="help__label">问题描述</text>
          <textarea
            v-model="desc"
            class="help__textarea"
            maxlength="500"
            placeholder="请详细描述您遇到的问题或建议"
            placeholder-class="help__placeholder"
          ></textarea>
        </view>
        <view class="help__field">
          <text class="help__label">联系方式</text>
          <view class="help__picker">
            <input
              v-model="contact"
              class="help__contact-input"
              placeholder="手机号或微信号（选填）"
              placeholder-class="help__placeholder"
            />
          </view>
        </view>
        <view class="help__submit" @click="submitFeedback">提交反馈</view>
      </view>
    </view>
  </view>
</template>

<script>
import { getNavBarHeight } from '@/utils/nav.js'
import { faqs } from '@/mock/data.js'

export default {
  data() {
    return {
      navHeight: getNavBarHeight(),
      faqs,
      open: 0,
      showFeedback: false,
      types: ['使用问题', '功能建议', '内容反馈', '其他'],
      typeIndex: 0,
      desc: '',
      contact: ''
    }
  },
  methods: {
    toggle(i) {
      this.open = this.open === i ? -1 : i
    },
    onTypeChange(e) {
      this.typeIndex = Number(e.detail.value)
    },
    submitFeedback() {
      if (!this.desc.trim()) {
        uni.showToast({ title: '请填写问题描述', icon: 'none' })
        return
      }
      this.showFeedback = false
      this.desc = ''
      uni.showToast({ title: '反馈已提交', icon: 'success' })
    },
    goBack() {
      uni.navigateBack()
    }
  }
}
</script>

<style scoped lang="scss">
.help {
  min-height: 100vh;

  &__group {
    margin: 16px;
    background: #ffffff;
    border-radius: 12px;
    overflow: hidden;
  }

  &__faq {
    padding: 16px;
    border-bottom: 1px solid #e0e0e0;

    &:last-child {
      border-bottom: none;
    }
  }

  &__faq-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
  }

  &__faq-q {
    flex: 1;
    font-size: 14px;
    font-weight: 500;
    color: #212121;
  }

  &__faq-body {
    margin-top: 12px;
  }

  &__faq-a {
    font-size: 14px;
    color: #757575;
    line-height: 1.6;
  }

  &__footer {
    position: fixed;
    left: 0;
    right: 0;
    bottom: 0;
    padding: 12px 16px;
    padding-bottom: calc(12px + constant(safe-area-inset-bottom));
    padding-bottom: calc(12px + env(safe-area-inset-bottom));
    background: #ffffff;
    border-top: 1px solid #e0e0e0;
    z-index: 990;
  }

  &__btn {
    height: 48px;
    background: #4caf50;
    border-radius: 24px;
    color: #ffffff;
    font-size: 16px;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  &__mask {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.5);
    z-index: 1000;
  }

  &__sheet {
    position: fixed;
    left: 0;
    right: 0;
    bottom: 0;
    background: #ffffff;
    border-radius: 16px 16px 0 0;
    z-index: 1001;
    padding-bottom: constant(safe-area-inset-bottom);
    padding-bottom: env(safe-area-inset-bottom);
  }

  &__sheet-handle {
    width: 36px;
    height: 4px;
    border-radius: 2px;
    background: #e0e0e0;
    margin: 12px auto 0;
  }

  &__sheet-title {
    display: block;
    text-align: center;
    font-size: 16px;
    font-weight: 500;
    color: #212121;
    margin-top: 12px;
  }

  &__sheet-body {
    padding: 16px 24px 24px;
  }

  &__field {
    margin-bottom: 16px;
  }

  &__label {
    display: block;
    font-size: 12px;
    color: #757575;
    margin-bottom: 8px;
  }

  &__picker {
    height: 44px;
    background: #f5f5f5;
    border-radius: 8px;
    padding: 0 12px;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  &__picker-text {
    font-size: 14px;
    color: #212121;
  }

  &__textarea {
    width: 100%;
    height: 120px;
    background: #f5f5f5;
    border-radius: 8px;
    padding: 12px;
    font-size: 14px;
    color: #212121;
    box-sizing: border-box;
  }

  &__placeholder {
    font-size: 14px;
    color: #9e9e9e;
  }

  &__contact-input {
    flex: 1;
    height: 100%;
    font-size: 14px;
    color: #212121;
  }

  &__submit {
    height: 48px;
    background: #4caf50;
    border-radius: 24px;
    color: #ffffff;
    font-size: 16px;
    display: flex;
    align-items: center;
    justify-content: center;
  }
}
</style>
