<template>
  <view class="ht-page-fade">
    <ht-nav-bar title="发表评价" back @back="goBack" />

    <view class="review" :style="{ paddingTop: navHeight + 'px' }">
      <!-- 星级评分 -->
      <view class="review__card">
        <text class="review__label">服务评分</text>
        <view class="review__stars">
          <uni-icons
            v-for="i in 5"
            :key="i"
            :type="i <= score ? 'star-filled' : 'star'"
            :size="36"
            :color="i <= score ? '#FFB300' : '#E0E0E0'"
            @click="score = i"
          />
        </view>
      </view>

      <!-- 评价输入 -->
      <view class="review__card">
        <textarea
          v-model="content"
          class="review__textarea"
          maxlength="500"
          placeholder="说说您的服务体验..."
          placeholder-class="review__placeholder"
        ></textarea>
        <text class="review__count">{{ content.length }}/500</text>
      </view>

      <!-- 图片上传 -->
      <view class="review__card">
        <view class="review__upload">
          <view
            v-for="(img, i) in images"
            :key="i"
            class="review__img-wrap"
          >
            <image class="review__img" :src="img" mode="aspectFill" @click="preview(i)" />
            <view class="review__img-del" @click.stop="remove(i)">
              <uni-icons type="closeempty" :size="12" color="#FFFFFF" />
            </view>
          </view>
          <view v-if="images.length < 6" class="review__add" @click="addImage">
            <uni-icons type="plusempty" :size="28" color="#9E9E9E" />
          </view>
        </view>
        <text class="review__hint">最多上传6张图片</text>
      </view>
    </view>

    <!-- 提交 -->
    <view class="review__footer">
      <view class="review__submit" @click="submit">提交评价</view>
    </view>
  </view>
</template>

<script>
import { useOrderStore } from '@/stores/index.js'
import { getNavBarHeight } from '@/utils/nav.js'

export default {
  data() {
    return {
      navHeight: getNavBarHeight(),
      orderId: '',
      score: 0,
      content: '',
      images: []
    }
  },
  onLoad(options) {
    this.orderId = options.id || ''
  },
  methods: {
    addImage() {
      if (this.images.length >= 6) return
      uni.chooseImage({
        count: 6 - this.images.length,
        success: (res) => {
          this.images = this.images.concat(res.tempFilePaths)
        }
      })
    },
    remove(i) {
      this.images.splice(i, 1)
    },
    preview(i) {
      uni.previewImage({
        current: this.images[i],
        urls: this.images
      })
    },
    submit() {
      if (!this.score) {
        uni.showToast({ title: '请选择评分', icon: 'none' })
        return
      }
      if (!this.content.trim()) {
        uni.showToast({ title: '请填写评价内容', icon: 'none' })
        return
      }
      if (this.orderId) {
        useOrderStore().markReviewed(this.orderId)
      }
      uni.showToast({ title: '评价成功', icon: 'success' })
      setTimeout(() => {
        uni.navigateBack()
      }, 600)
    },
    goBack() {
      uni.navigateBack()
    }
  }
}
</script>

<style scoped lang="scss">
.review {
  min-height: 100vh;
  padding-bottom: 100px;

  &__card {
    margin: 16px 16px 0;
    background: #ffffff;
    border-radius: 12px;
    padding: 16px;
  }

  &__label {
    display: block;
    font-size: 14px;
    font-weight: 500;
    color: #212121;
    margin-bottom: 12px;
  }

  &__stars {
    display: flex;
    gap: 12px;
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

  &__count {
    display: block;
    text-align: right;
    margin-top: 8px;
    font-size: 12px;
    color: #9e9e9e;
  }

  &__upload {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
  }

  &__img-wrap {
    position: relative;
    width: 88px;
    height: 88px;
  }

  &__img {
    width: 88px;
    height: 88px;
    border-radius: 8px;
  }

  &__img-del {
    position: absolute;
    top: -6px;
    right: -6px;
    width: 20px;
    height: 20px;
    border-radius: 50%;
    background: rgba(0, 0, 0, 0.6);
    display: flex;
    align-items: center;
    justify-content: center;
  }

  &__add {
    width: 88px;
    height: 88px;
    border-radius: 8px;
    background: #f5f5f5;
    border: 1px dashed #e0e0e0;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  &__hint {
    display: block;
    margin-top: 12px;
    font-size: 12px;
    color: #757575;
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
