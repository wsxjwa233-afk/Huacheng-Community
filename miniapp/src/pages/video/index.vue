<template>
  <view class="ht-page-fade">
    <!-- 视频区（含沉浸式覆盖层） -->
    <view class="video__player" :style="{ height: fullscreen ? '100vh' : playerHeight + 'px' }" @click="toggleControls">
      <view class="video__bg" :class="'video__bg--' + drama.gradient">
        <ht-icon :name="drama.icon" :size="fullscreen ? 96 : 64" color="#FFFFFF" />
        <view v-if="!playing" class="video__center-play" @click.stop="togglePlay">
          <ht-icon name="play" :size="40" color="#FFFFFF" />
        </view>
      </view>

      <!-- 顶部覆盖层 -->
      <view v-if="controlsShow" class="video__overlay-top" @click.stop>
        <view class="video__nav">
          <view class="video__nav-back" @click="goBack">
            <uni-icons type="left" :size="20" color="#FFFFFF" />
          </view>
          <text class="video__nav-title">{{ drama.title }}</text>
          <button class="video__nav-share" open-type="share">
            <ht-icon name="share" :size="18" color="#FFFFFF" />
          </button>
        </view>
      </view>

      <!-- 底部控制栏 -->
      <view v-if="controlsShow" class="video__overlay-bottom" @click.stop>
        <view class="video__controls">
          <view class="video__ctrl" @click="togglePlay">
            <ht-icon v-if="playing" name="pause" :size="22" color="#FFFFFF" />
            <ht-icon v-else name="play" :size="22" color="#FFFFFF" />
          </view>
          <view class="video__progress">
            <view class="video__progress-track">
              <view class="video__progress-bar" :style="{ width: progress + '%' }"></view>
            </view>
            <text class="video__progress-time">{{ progressText }} / {{ durationText }}</text>
          </view>
          <view class="video__ctrl" @click="cycleSpeed">
            <text class="video__speed-text">{{ speed }}x</text>
          </view>
          <view class="video__ctrl" @click="toggleFullscreen">
            <ht-icon name="fullscreen" :size="20" color="#FFFFFF" />
          </view>
        </view>
      </view>
    </view>

    <!-- 视频信息区 -->
    <view class="video__info">
      <text class="video__title">{{ drama.title }}</text>
      <view class="video__meta">
        <text class="video__meta-text">播放 {{ formatCount(drama.plays) }}</text>
        <text class="video__meta-sep">·</text>
        <text class="video__meta-text">点赞 {{ formatCount(drama.likes) }}</text>
        <text class="video__meta-sep">·</text>
        <text class="video__meta-text">评论 {{ formatCount(drama.comments || 0) }}</text>
        <view class="video__fav" @click="toggleFavorite">
          <uni-icons
            :type="isFav ? 'heart-filled' : 'heart'"
            :size="18"
            :color="isFav ? '#F44336' : '#757575'"
          />
          <text class="video__fav-text" :class="{ 'video__fav-text--active': isFav }">
            {{ isFav ? '已收藏' : '收藏' }}
          </text>
        </view>
      </view>

      <!-- 剧集列表 -->
      <scroll-view scroll-x class="video__episodes" :show-scrollbar="false">
        <view class="video__episodes-inner">
          <view
            v-for="(ep, i) in drama.videos"
            :key="ep"
            class="video__episode"
            :class="{ 'video__episode--active': current === i }"
            @click="current = i"
          >
            <text class="video__episode-text" :class="{ 'video__episode-text--active': current === i }">{{ ep }}</text>
          </view>
        </view>
      </scroll-view>
    </view>

    <!-- 相关推荐 -->
    <view class="video__rec">
      <text class="video__rec-title">相关推荐</text>
      <view
        v-for="r in related"
        :key="r.id"
        class="video__rec-item"
        @click="goVideo(r)"
      >
        <view class="video__rec-cover" :class="'video__rec-cover--' + r.gradient">
          <ht-icon :name="r.icon" :size="24" color="#FFFFFF" />
        </view>
        <view class="video__rec-info">
          <text class="video__rec-name">{{ r.title }}</text>
          <text class="video__rec-meta">{{ r.episodes }}集 · {{ formatCount(r.plays) }}播放</text>
        </view>
      </view>
    </view>

    <view style="height: 30px"></view>
  </view>
</template>

<script>
import { useServiceStore, useAppStore } from '@/stores/index.js'
import { formatCount } from '@/utils/format.js'

export default {
  data() {
    return {
      drama: { title: '', gradient: 'green-strong', icon: 'person', plays: 0, likes: 0, comments: 0, videos: [] },
      playing: false,
      controlsShow: true,
      progress: 0,
      duration: 90,
      speed: 1,
      speeds: [0.5, 1, 1.5, 2],
      speedIndex: 1,
      fullscreen: false,
      current: 0,
      timer: null,
      playerHeight: 240
    }
  },
  computed: {
    related() {
      return useServiceStore().dramas.filter((d) => d.id !== Number(this.dramaId))
    },
    isFav() {
      return useAppStore().isFavorite(this.dramaId)
    },
    progressText() {
      return formatDuration(Math.round((this.progress / 100) * this.duration))
    },
    durationText() {
      return formatDuration(this.duration)
    }
  },
  onLoad(options) {
    this.dramaId = options.id
    const d = useServiceStore().dramaById(options.id)
    if (d) {
      this.drama = d
      this.duration = 60 + d.id * 30
    }
  },
  onUnload() {
    this.stopTimer()
  },
  onShareAppMessage() {
    return {
      title: this.drama.title,
      path: '/pages/video/index?id=' + this.dramaId
    }
  },
  methods: {
    formatCount,
    togglePlay() {
      this.playing = !this.playing
      if (this.playing) {
        this.startTimer()
      } else {
        this.stopTimer()
      }
    },
    startTimer() {
      this.stopTimer()
      this.timer = setInterval(() => {
        this.progress += 0.5 * this.speed
        if (this.progress >= 100) {
          this.progress = 0
        }
      }, 300)
    },
    stopTimer() {
      if (this.timer) {
        clearInterval(this.timer)
        this.timer = null
      }
    },
    toggleControls() {
      this.controlsShow = !this.controlsShow
    },
    cycleSpeed() {
      this.speedIndex = (this.speedIndex + 1) % this.speeds.length
      this.speed = this.speeds[this.speedIndex]
    },
    toggleFullscreen() {
      this.fullscreen = !this.fullscreen
      this.controlsShow = true
    },
    toggleFavorite() {
      useAppStore().toggleFavorite(this.dramaId)
    },
    goVideo(d) {
      uni.redirectTo({ url: '/pages/video/index?id=' + d.id })
    },
    goBack() {
      uni.navigateBack()
    }
  }
}

function formatDuration(sec) {
  const m = Math.floor(sec / 60)
  const s = Math.floor(sec % 60)
  return pad2(m) + ':' + pad2(s)
}

function pad2(n) {
  return n < 10 ? '0' + n : '' + n
}
</script>

<style scoped lang="scss">
.video {
  background: #ffffff;
  min-height: 100vh;

  &__player {
    position: relative;
    background: #000000;
    overflow: hidden;
  }

  &__bg {
    width: 100%;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;

    &--green-strong {
      background: linear-gradient(135deg, #66bb6a 0%, #43a047 100%);
    }

    &--blue {
      background: linear-gradient(135deg, #64b5f6 0%, #2196f3 100%);
    }

    &--yellow {
      background: linear-gradient(135deg, #ffd54f 0%, #ffb300 100%);
    }

    &--pink {
      background: linear-gradient(135deg, #f06292 0%, #ec407a 100%);
    }
  }

  &__center-play {
    position: absolute;
    width: 64px;
    height: 64px;
    border-radius: 50%;
    background: rgba(0, 0, 0, 0.4);
    display: flex;
    align-items: center;
    justify-content: center;
  }

  &__overlay-top {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    background: linear-gradient(180deg, rgba(0, 0, 0, 0.5) 0%, rgba(0, 0, 0, 0) 100%);
  }

  &__nav {
    display: flex;
    align-items: center;
    padding: 12px 8px;
  }

  &__nav-back {
    width: 40px;
    height: 40px;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  &__nav-title {
    flex: 1;
    font-size: 16px;
    color: #ffffff;
    text-align: center;
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
    padding: 0 8px;
  }

  &__nav-share {
    width: 40px;
    height: 40px;
    padding: 0;
    margin: 0;
    background: transparent;
    line-height: normal;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  &__overlay-bottom {
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(0deg, rgba(0, 0, 0, 0.6) 0%, rgba(0, 0, 0, 0) 100%);
    padding: 16px 12px 12px;
  }

  &__controls {
    display: flex;
    align-items: center;
    gap: 12px;
  }

  &__ctrl {
    width: 32px;
    height: 32px;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }

  &__speed-text {
    font-size: 12px;
    color: #ffffff;
  }

  &__progress {
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  &__progress-track {
    height: 3px;
    background: rgba(255, 255, 255, 0.3);
    border-radius: 2px;
    overflow: hidden;
  }

  &__progress-bar {
    height: 100%;
    background: #4caf50;
    border-radius: 2px;
    transition: width 0.3s linear;
  }

  &__progress-time {
    font-size: 10px;
    color: rgba(255, 255, 255, 0.8);
  }

  &__info {
    padding: 16px;
  }

  &__title {
    font-size: 16px;
    font-weight: 500;
    color: #212121;
  }

  &__meta {
    margin-top: 8px;
    display: flex;
    align-items: center;
    gap: 4px;
  }

  &__meta-text {
    font-size: 12px;
    color: #757575;
  }

  &__meta-sep {
    font-size: 12px;
    color: #757575;
    margin: 0 4px;
  }

  &__fav {
    margin-left: auto;
    display: flex;
    align-items: center;
    gap: 4px;
  }

  &__fav-text {
    font-size: 12px;
    color: #757575;

    &--active {
      color: #f44336;
    }
  }

  &__episodes {
    margin-top: 16px;
    width: 100%;
  }

  &__episodes-inner {
    display: flex;
    gap: 8px;
  }

  &__episode {
    padding: 6px 12px;
    border-radius: 16px;
    border: 1px solid #e0e0e0;
    background: #ffffff;
    flex-shrink: 0;

    &--active {
      border-color: #4caf50;
    }
  }

  &__episode-text {
    font-size: 12px;
    color: #757575;

    &--active {
      color: #4caf50;
    }
  }

  &__rec {
    padding: 0 16px;
  }

  &__rec-title {
    font-size: 16px;
    font-weight: 500;
    color: #212121;
  }

  &__rec-item {
    margin-top: 12px;
    background: #ffffff;
    border-radius: 12px;
    padding: 8px;
    display: flex;
    gap: 12px;
  }

  &__rec-cover {
    width: 88px;
    height: 66px;
    border-radius: 8px;
    flex-shrink: 0;
    display: flex;
    align-items: center;
    justify-content: center;

    &--green-strong {
      background: linear-gradient(135deg, #66bb6a 0%, #43a047 100%);
    }

    &--blue {
      background: linear-gradient(135deg, #64b5f6 0%, #2196f3 100%);
    }

    &--yellow {
      background: linear-gradient(135deg, #ffd54f 0%, #ffb300 100%);
    }

    &--pink {
      background: linear-gradient(135deg, #f06292 0%, #ec407a 100%);
    }
  }

  &__rec-info {
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 4px;
    justify-content: center;
    overflow: hidden;
  }

  &__rec-name {
    font-size: 14px;
    color: #212121;
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
  }

  &__rec-meta {
    font-size: 12px;
    color: #757575;
  }
}
</style>
