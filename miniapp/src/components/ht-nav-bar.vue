<template>
  <view class="ht-nav" :style="{ background: bg, height: navHeight + 'px' }">
    <view class="ht-nav__status" :style="{ height: statusBarHeight + 'px' }"></view>
    <view class="ht-nav__bar" :style="{ height: '44px' }">
      <view class="ht-nav__left" :style="{ width: leftWidth + 'px' }">
        <view v-if="back" class="ht-nav__back" @click="onBack">
          <uni-icons type="left" :size="22" :color="backColor" />
        </view>
      </view>

      <view
        class="ht-nav__title"
        :class="titleAlign === 'left' ? 'ht-nav__title--left' : 'ht-nav__title--center'"
        :style="{ color: titleColor }"
      >
        {{ title }}
      </view>

      <view class="ht-nav__right" :style="{ width: rightWidth + 'px', paddingRight: rightGap + 'px' }">
        <slot name="right"></slot>
      </view>
    </view>
  </view>
</template>

<script>
import { getStatusBarHeight, getNavBarHeight, getRightSafeGap } from '@/utils/nav.js'

export default {
  name: 'ht-nav-bar',
  props: {
    title: {
      type: String,
      default: ''
    },
    back: {
      type: Boolean,
      default: false
    },
    bg: {
      type: String,
      default: '#FFFFFF'
    },
    titleColor: {
      type: String,
      default: '#212121'
    },
    backColor: {
      type: String,
      default: '#212121'
    },
    titleAlign: {
      type: String,
      default: 'center'
    }
  },
  data() {
    return {
      statusBarHeight: getStatusBarHeight(),
      rightGap: 16,
      leftWidth: 0,
      rightWidth: 0
    }
  },
  computed: {
    navHeight() {
      return getNavBarHeight()
    }
  },
  mounted() {
    this.rightGap = getRightSafeGap()
    this.leftWidth = this.statusBarHeight > 0 ? 44 : 16
    this.rightWidth = this.rightGap + 16
  },
  methods: {
    onBack() {
      this.$emit('back')
    }
  }
}
</script>

<style scoped lang="scss">
.ht-nav {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 999;
  box-shadow: none;

  &__status {
    width: 100%;
  }

  &__bar {
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  &__left {
    display: flex;
    align-items: center;
  }

  &__back {
    width: 44px;
    height: 44px;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  &__title {
    font-size: 18px;
    font-weight: 500;
    line-height: 44px;
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
  }

  &__title--center {
    flex: 1;
    text-align: center;
  }

  &__title--left {
    flex: 1;
    text-align: left;
    padding-left: 12px;
  }

  &__right {
    height: 44px;
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: 12px;
  }
}
</style>
