<template>
  <view class="ht-page-fade">
    <ht-nav-bar title="社区服务" :back="showBack" @back="goBack">
      <template #right>
        <view class="nav-search" @click="goSearch">
          <uni-icons type="search" :size="20" color="#212121" />
        </view>
      </template>
    </ht-nav-bar>

    <view class="community" :style="{ paddingTop: navHeight + 'px' }">
      <!-- ② 分类 Tab -->
      <scroll-view scroll-x class="community__tabs" :show-scrollbar="false">
        <view class="community__tabs-inner">
          <view
            v-for="c in categories"
            :key="c.key"
            class="community__tab"
            @click="switchCategory(c)"
          >
            <view class="community__tab-inner">
              <text
                class="community__tab-text"
                :class="{ 'community__tab-text--active': activeKey === c.key }"
              >{{ c.name }}</text>
              <view
                class="community__tab-line"
                :class="{ 'community__tab-line--active': activeKey === c.key }"
              ></view>
            </view>
          </view>
        </view>
      </scroll-view>

      <!-- ③ 服务列表 -->
      <ht-skeleton v-if="loading" :rows="5" />

      <view v-else class="community__list">
        <view
          v-for="s in list"
          :key="s.id"
          class="community__card"
          @click="goDetail(s)"
        >
          <view class="community__icon" :style="{ background: s.iconBg }">
            <ht-icon v-if="isCustomIcon(s.icon)" :name="s.icon" :size="24" color="#FFFFFF" />
            <uni-icons v-else :type="s.icon" :size="24" color="#FFFFFF" />
          </view>
          <view class="community__info">
            <text class="community__name">{{ s.name }}</text>
            <text class="community__desc">{{ s.desc }}</text>
            <text class="community__price">{{ s.price }}</text>
          </view>
        </view>
        <ht-load-more status="end" />
      </view>
    </view>

    <ht-tab-bar :active="1" />
  </view>
</template>

<script>
import { useServiceStore } from '@/stores/index.js'
import { getNavBarHeight } from '@/utils/nav.js'
import { isCustomIcon } from '@/utils/icons.js'

export default {
  data() {
    return {
      navHeight: getNavBarHeight(),
      showBack: false,
      activeKey: 'housekeeping',
      loading: true
    }
  },
  computed: {
    categories() {
      return useServiceStore().serviceCategories
    },
    list() {
      return useServiceStore().servicesByCategory(this.activeKey)
    }
  },
  onLoad(options) {
    this.showBack = options && options.from === 'home'
    if (options && options.cat) {
      this.activeKey = options.cat
    }
    setTimeout(() => {
      this.loading = false
    }, 300)
  },
  onPullDownRefresh() {
    setTimeout(() => {
      uni.stopPullDownRefresh()
    }, 600)
  },
  methods: {
    isCustomIcon,
    switchCategory(c) {
      if (c.key === this.activeKey) return
      this.activeKey = c.key
      this.loading = true
      setTimeout(() => {
        this.loading = false
      }, 150)
    },
    goDetail(s) {
      uni.navigateTo({ url: '/pages/service/detail?id=' + s.id })
    },
    goSearch() {
      uni.navigateTo({ url: '/pages/search/index?scope=community' })
    },
    goBack() {
      const pages = getCurrentPages()
      if (pages.length > 1) {
        uni.navigateBack()
      } else {
        uni.reLaunch({ url: '/pages/index/index' })
      }
    }
  }
}
</script>

<style scoped lang="scss">
.nav-search {
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.community {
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
    padding: 0 24px;
    height: 40px;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }

  &__tab-inner {
    position: relative;
    height: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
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
    left: 0;
    right: 0;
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
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
    display: flex;
    align-items: flex-start;
    gap: 12px;
  }

  &__icon {
    width: 48px;
    height: 48px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    margin-top: 0;
  }

  &__info {
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 4px;
    overflow: hidden;
    min-width: 0;
  }

  &__name {
    font-size: 14px;
    font-weight: 500;
    color: #212121;
  }

  &__desc {
    font-size: 12px;
    color: #757575;
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
  }

  &__price {
    margin-top: 2px;
    font-size: 14px;
    font-weight: 500;
    color: #f44336;
  }
}
</style>
