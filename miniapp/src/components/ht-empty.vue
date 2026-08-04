<template>
  <view class="ht-empty">
    <ht-icon
      v-if="type === 'search'"
      name="search"
      :size="48"
      color="#E0E0E0"
    />
    <ht-icon
      v-else
      name="inbox"
      :size="48"
      color="#E0E0E0"
    />
    <text class="ht-empty__title">{{ title }}</text>
    <text v-if="desc" class="ht-empty__desc">{{ desc }}</text>
  </view>
</template>

<script>
export default {
  name: 'ht-empty',
  props: {
    type: {
      type: String,
      default: 'empty'
    },
    title: {
      type: String,
      default: '暂无内容'
    },
    desc: {
      type: String,
      default: ''
    }
  }
}
</script>

<style scoped lang="scss">
.ht-empty {
  padding: 80px 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;

  &__title {
    font-size: 14px;
    color: #757575;
  }

  &__desc {
    font-size: 12px;
    color: #9e9e9e;
  }
}
</style>
