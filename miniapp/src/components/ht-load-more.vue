<template>
  <view class="ht-load-more">
    <view v-if="status === 'loading'" class="ht-load-more__loading">
      <view class="ht-load-more__spinner"></view>
      <text class="ht-load-more__text">加载中...</text>
    </view>
    <text v-else-if="status === 'end'" class="ht-load-more__text">— 到底了 —</text>
    <view v-else class="ht-load-more__loading">
      <view class="ht-load-more__spinner"></view>
      <text class="ht-load-more__text">加载中...</text>
    </view>
  </view>
</template>

<script>
export default {
  name: 'ht-load-more',
  props: {
    status: {
      type: String,
      default: 'more'
    }
  }
}
</script>

<style scoped lang="scss">
.ht-load-more {
  padding: 20px 0 24px;
  display: flex;
  align-items: center;
  justify-content: center;

  &__loading {
    display: flex;
    align-items: center;
    gap: 8px;
  }

  &__spinner {
    width: 14px;
    height: 14px;
    border: 2px solid #e0e0e0;
    border-top-color: #4caf50;
    border-radius: 50%;
    animation: ht-load-more-rotate 0.8s linear infinite;
  }

  &__text {
    font-size: 12px;
    color: #757575;
  }
}

@keyframes ht-load-more-rotate {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}
</style>
