<template>
  <view class="ht-page-fade">
    <ht-nav-bar title="服务详情" back @back="goBack">
      <template #right>
        <button class="nav-share-btn" open-type="share">
          <ht-icon name="share" :size="18" color="#212121" />
        </button>
      </template>
    </ht-nav-bar>

    <view class="edu-detail" :style="{ paddingTop: navHeight + 'px', paddingBottom: '76px' }">
      <!-- ② 服务展示图区 -->
      <swiper class="edu-detail__gallery" :current="galleryIndex" @change="onGalleryChange">
        <swiper-item v-for="(g, i) in service.gallery" :key="i">
          <view class="edu-detail__gallery-bg">
            <uni-icons type="camera" :size="40" color="#9E9E9E" />
            <text class="edu-detail__gallery-text">服务展示图</text>
          </view>
        </swiper-item>
      </swiper>
      <view class="edu-detail__dots">
        <view
          v-for="(g, i) in service.gallery"
          :key="i"
          class="edu-detail__dot"
          :class="{ 'edu-detail__dot--active': i === galleryIndex }"
        ></view>
      </view>

      <!-- ③ 标题与价格 -->
      <view class="edu-detail__head">
        <text class="edu-detail__name">{{ service.fullName }}</text>
        <view class="edu-detail__price-row">
          <text class="edu-detail__price">{{ service.priceText }}</text>
          <text v-if="service.originalPrice" class="edu-detail__price-original">{{ service.originalPrice }}</text>
        </view>
      </view>

      <!-- ④ 服务介绍 -->
      <view class="edu-detail__section">
        <view class="edu-detail__section-title">
          <view class="edu-detail__bar"></view>
          <text class="edu-detail__section-text">服务介绍</text>
        </view>
        <text class="edu-detail__intro">{{ service.intro }}</text>
      </view>

      <!-- ⑤ 服务特色 -->
      <view class="edu-detail__section">
        <view class="edu-detail__section-title">
          <view class="edu-detail__bar"></view>
          <text class="edu-detail__section-text">服务特色</text>
        </view>
        <view class="edu-detail__tags">
          <view v-for="f in service.features" :key="f" class="edu-detail__tag">
            <text class="edu-detail__tag-text">{{ f }}</text>
          </view>
        </view>
      </view>
    </view>

    <!-- ⑥ 底部操作栏 -->
    <view class="edu-detail__footer">
      <button class="edu-detail__share-btn" open-type="share">
        <ht-icon name="share" :size="20" color="#757575" />
      </button>
      <view class="edu-detail__book-btn" @click="showBooking = true">立即预约</view>
    </view>

    <ht-booking-popup
      :visible="showBooking"
      title="预约参观"
      @close="showBooking = false"
      @submit="onSubmit"
    />
  </view>
</template>

<script>
import { useServiceStore, useOrderStore } from '@/stores/index.js'
import { getNavBarHeight } from '@/utils/nav.js'

export default {
  data() {
    return {
      navHeight: getNavBarHeight(),
      galleryIndex: 0,
      showBooking: false,
      service: {
        gallery: [1, 2, 3],
        features: [],
        priceText: ''
      }
    }
  },
  onLoad(options) {
    const s = useServiceStore().educationById(options.id)
    if (s) {
      this.service = Object.assign({ gallery: [1, 2, 3] }, s)
    }
  },
  onShareAppMessage() {
    return {
      title: this.service.fullName,
      path: '/pages/education/detail?id=' + this.service.id
    }
  },
  methods: {
    goBack() {
      uni.navigateBack()
    },
    onGalleryChange(e) {
      this.galleryIndex = e.detail.current
    },
    onSubmit(form) {
      const orderStore = useOrderStore()
      orderStore.createOrder({
        type: 'education',
        serviceId: this.service.id,
        name: this.service.name,
        date: form.date,
        dateText: form.dateText,
        time: form.time,
        address: form.address,
        phone: form.phone,
        price: this.service.free ? 0 : parseFloat(this.service.priceText) || 0
      })
      this.showBooking = false
      uni.showToast({ title: '预约成功', icon: 'success' })
      setTimeout(() => {
        uni.navigateTo({ url: '/pages/order/list?tab=pending' })
      }, 600)
    }
  }
}
</script>

<style scoped lang="scss">
.nav-share-btn,
.edu-detail__share-btn {
  padding: 0;
  margin: 0;
  background: transparent;
  line-height: normal;
}

.nav-share-btn {
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.edu-detail {
  min-height: 100vh;
  background: #ffffff;

  &__gallery {
    width: 100%;
    height: 200px;
  }

  &__gallery-bg {
    height: 200px;
    background: linear-gradient(135deg, #e3f2fd 0%, #bbdefb 100%);
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 8px;
  }

  &__gallery-text {
    font-size: 12px;
    color: #9e9e9e;
  }

  &__dots {
    display: flex;
    justify-content: center;
    gap: 6px;
    margin-top: 8px;
  }

  &__dot {
    width: 6px;
    height: 6px;
    border-radius: 3px;
    background: #e0e0e0;

    &--active {
      background: #4caf50;
    }
  }

  &__head {
    margin: 16px 16px 0;
  }

  &__name {
    font-size: 18px;
    font-weight: 500;
    color: #212121;
  }

  &__price-row {
    margin-top: 8px;
    display: flex;
    align-items: baseline;
    gap: 8px;
  }

  &__price {
    font-size: 20px;
    font-weight: 700;
    color: #f44336;
  }

  &__price-original {
    font-size: 12px;
    color: #9e9e9e;
    text-decoration: line-through;
  }

  &__section {
    margin: 20px 16px 0;
  }

  &__section-title {
    display: flex;
    align-items: center;
    gap: 8px;
  }

  &__bar {
    width: 4px;
    height: 14px;
    border-radius: 2px;
    background: #4caf50;
  }

  &__section-text {
    font-size: 14px;
    font-weight: 500;
    color: #212121;
  }

  &__intro {
    display: block;
    margin-top: 12px;
    font-size: 14px;
    color: #757575;
    line-height: 1.6;
  }

  &__tags {
    margin-top: 12px;
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }

  &__tag {
    background: #e8f5e9;
    border-radius: 4px;
    padding: 4px 8px;
  }

  &__tag-text {
    font-size: 12px;
    color: #2e7d32;
  }

  &__footer {
    position: fixed;
    left: 0;
    right: 0;
    bottom: 0;
    height: 60px;
    background: #ffffff;
    border-top: 1px solid #e0e0e0;
    padding: 0 16px;
    padding-bottom: constant(safe-area-inset-bottom);
    padding-bottom: env(safe-area-inset-bottom);
    display: flex;
    align-items: center;
    gap: 12px;
    z-index: 990;
  }

  &__share-btn {
    width: 40px;
    height: 40px;
    border-radius: 50%;
    border: 1px solid #e0e0e0;
    background: #ffffff;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }

  &__book-btn {
    flex: 1;
    height: 44px;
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
