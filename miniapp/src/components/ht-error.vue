<template>
  <view class="ht-error">
    <ht-icon name="wifi" :size="48" color="#E0E0E0" />
    <text class="ht-error__text">网络开小差了</text>
    <view class="ht-error__btn" @click="$emit('retry')">重新加载</view>
  </view>
</template>

<script>
export default {
  name: 'ht-error'
}
</script>

<style scoped lang="scss">
.ht-error {
  padding: 80px 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;

  &__text {
    font-size: 14px;
    color: #757575;
  }

  &__btn {
    margin-top: 4px;
    padding: 10px 32px;
    background: #4caf50;
    color: #ffffff;
    font-size: 14px;
    border-radius: 24px;
  }
}
</style>
