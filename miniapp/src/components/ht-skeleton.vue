<template>
  <view class="ht-skeleton">
    <view
      v-for="i in rows"
      :key="i"
      class="ht-skeleton__row"
      :style="{ height: rowHeight + 'px' }"
    >
      <view class="ht-skeleton__block ht-skeleton__block--square"></view>
      <view class="ht-skeleton__lines">
        <view class="ht-skeleton__line" style="width: 70%"></view>
        <view class="ht-skeleton__line" style="width: 45%"></view>
      </view>
    </view>
  </view>
</template>

<script>
export default {
  name: 'ht-skeleton',
  props: {
    rows: {
      type: Number,
      default: 4
    },
    rowHeight: {
      type: Number,
      default: 88
    }
  }
}
</script>

<style scoped lang="scss">
.ht-skeleton {
  padding: 16px;

  &__row {
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 12px;
  }

  &__block {
    background: #e0e0e0;
    border-radius: 12px;

    &--square {
      width: 56px;
      height: 56px;
      flex-shrink: 0;
    }
  }

  &__lines {
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  &__line {
    height: 14px;
    background: #e0e0e0;
    border-radius: 4px;
  }
}

.ht-skeleton__block,
.ht-skeleton__line {
  animation: ht-skeleton-pulse 1.2s ease-in-out infinite;
}

@keyframes ht-skeleton-pulse {
  0%,
  100% {
    opacity: 1;
  }
  50% {
    opacity: 0.5;
  }
}
</style>
