<template>
  <view class="ht-tabbar">
    <view
      v-for="(item, i) in items"
      :key="item.page"
      class="ht-tabbar__item"
      @click="onTap(i)"
    >
      <ht-icon
        v-if="item.custom"
        :name="item.icon"
        :size="24"
        :color="active === i ? '#4CAF50' : '#9E9E9E'"
      />
      <uni-icons
        v-else
        :type="item.icon"
        :size="24"
        :color="active === i ? '#4CAF50' : '#9E9E9E'"
      />
      <text
        class="ht-tabbar__label"
        :style="{ color: active === i ? '#4CAF50' : '#9E9E9E' }"
      >{{ item.text }}</text>
    </view>
  </view>
</template>

<script>
export default {
  name: 'ht-tab-bar',
  props: {
    active: {
      type: Number,
      default: 0
    }
  },
  data() {
    return {
      items: [
        { text: '首页', icon: 'home', page: '/pages/index/index', custom: false },
        { text: '社区', icon: 'chat', page: '/pages/community/index', custom: false },
        { text: '短剧', icon: 'play', page: '/pages/drama/index', custom: true },
        { text: '教育', icon: 'book', page: '/pages/education/index', custom: true },
        { text: '我的', icon: 'person', page: '/pages/mine/index', custom: false }
      ]
    }
  },
  methods: {
    onTap(i) {
      if (i === this.active) return
      uni.reLaunch({
        url: this.items[i].page
      })
    }
  }
}
</script>

<style scoped lang="scss">
.ht-tabbar {
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 998;
  display: flex;
  background: #ffffff;
  border-top: 1px solid #e0e0e0;
  height: 56px;
  padding-bottom: constant(safe-area-inset-bottom);
  padding-bottom: env(safe-area-inset-bottom);

  &__item {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 2px;
  }

  &__label {
    font-size: 10px;
    font-weight: 400;
    line-height: 1.2;
  }
}
</style>
