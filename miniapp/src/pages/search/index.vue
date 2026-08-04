<template>
  <view class="ht-page-fade">
    <!-- 顶部搜索栏 -->
    <view class="search" :style="{ paddingTop: navHeight + 'px' }">
      <view class="search__bar">
        <view class="search__input-wrap">
          <uni-icons type="search" :size="16" color="#9E9E9E" />
          <input
            v-model="keyword"
            class="search__input"
            :placeholder="placeholder"
            placeholder-class="search__placeholder"
            confirm-type="search"
            focus
            @confirm="doSearch"
          />
          <uni-icons v-if="keyword" type="clear" :size="16" color="#9E9E9E" @click="keyword = ''" />
        </view>
        <text class="search__cancel" @click="goBack">取消</text>
      </view>

      <!-- 历史搜索 -->
      <view v-if="history.length && !searched" class="search__history">
        <view class="search__history-head">
          <text class="search__history-title">历史搜索</text>
          <uni-icons type="trash" :size="16" color="#9E9E9E" @click="clearHistory" />
        </view>
        <scroll-view scroll-x class="search__history-tags" :show-scrollbar="false">
          <view class="search__history-inner">
            <view
              v-for="h in history"
              :key="h"
              class="search__history-tag"
              @click="searchBy(h)"
            >
              <text class="search__history-text">{{ h }}</text>
            </view>
          </view>
        </scroll-view>
      </view>

      <!-- 结果区 -->
      <scroll-view scroll-y class="search__results" :show-scrollbar="false">
        <!-- 社区服务结果 -->
        <view v-if="scope === 'community' && searched" class="search__list">
          <view
            v-for="s in serviceResults"
            :key="s.id"
            class="search__service-card"
            @click="goService(s)"
          >
            <view class="search__service-icon" :style="{ background: s.iconBg }">
              <ht-icon v-if="isCustomIcon(s.icon)" :name="s.icon" :size="22" color="#FFFFFF" />
              <uni-icons v-else :type="s.icon" :size="22" color="#FFFFFF" />
            </view>
            <view class="search__service-info">
              <text class="search__service-name">{{ s.name }}</text>
              <text class="search__service-desc">{{ s.desc }}</text>
            </view>
            <text class="search__service-price">{{ s.price }}</text>
          </view>
          <ht-empty v-if="!serviceResults.length" type="search" title="未找到相关内容" desc="换个关键词试试" />
          <ht-load-more status="end" />
        </view>

        <!-- 教育服务结果 -->
        <view v-else-if="scope === 'education' && searched" class="search__list">
          <view
            v-for="s in eduResults"
            :key="s.id"
            class="search__edu-card"
            @click="goEducation(s)"
          >
            <view class="search__edu-ring" :style="{ borderColor: s.ringColor }">
              <ht-icon :name="s.icon" :size="22" :color="s.iconColor" />
            </view>
            <view class="search__edu-info">
              <text class="search__edu-name">{{ s.name }}</text>
              <text class="search__edu-desc">{{ s.desc }}</text>
            </view>
            <text class="search__edu-price">{{ s.priceText }}</text>
          </view>
          <ht-empty v-if="!eduResults.length" type="search" title="未找到相关内容" desc="换个关键词试试" />
          <ht-load-more status="end" />
        </view>

        <!-- 短剧/全局结果 -->
        <view v-else-if="searched" class="search__list">
          <view v-if="dramaResults.length" class="search__grid">
            <view
              v-for="d in dramaResults"
              :key="d.id"
              class="search__drama-card"
              @click="goVideo(d)"
            >
              <view class="search__drama-cover" :class="'search__drama-cover--' + d.gradient">
                <ht-icon :name="d.icon" :size="32" color="#FFFFFF" />
                <view class="search__drama-episodes">{{ d.episodes }}集</view>
                <view class="search__drama-plays">
                  <ht-icon name="play" :size="8" color="#FFFFFF" />
                  <text class="search__drama-plays-text">{{ formatCount(d.plays) }}</text>
                </view>
              </view>
              <view class="search__drama-body">
                <text class="search__drama-name">{{ d.title }}</text>
                <text class="search__drama-meta">{{ d.category }} · {{ formatCount(d.likes) }}赞</text>
              </view>
            </view>
          </view>
          <view
            v-for="a in articleResults"
            :key="a.id"
            class="search__article-card"
            @click="goArticle(a)"
          >
            <view class="search__article-cover" :class="'search__article-cover--' + a.gradient">
              <ht-icon :name="a.icon" :size="24" color="#FFFFFF" />
            </view>
            <view class="search__article-info">
              <text class="search__article-name">{{ a.title }}</text>
              <text class="search__article-meta">{{ a.footer }}</text>
            </view>
          </view>
          <ht-empty
            v-if="!dramaResults.length && !articleResults.length"
            type="search"
            title="未找到相关内容"
            desc="换个关键词试试"
          />
          <ht-load-more status="end" />
        </view>

        <!-- 未搜索时：默认内容 -->
        <view v-else class="search__list">
          <template v-if="scope === 'community'">
            <view
              v-for="s in serviceResults"
              :key="s.id"
              class="search__service-card"
              @click="goService(s)"
            >
              <view class="search__service-icon" :style="{ background: s.iconBg }">
                <ht-icon v-if="isCustomIcon(s.icon)" :name="s.icon" :size="22" color="#FFFFFF" />
                <uni-icons v-else :type="s.icon" :size="22" color="#FFFFFF" />
              </view>
              <view class="search__service-info">
                <text class="search__service-name">{{ s.name }}</text>
                <text class="search__service-desc">{{ s.desc }}</text>
              </view>
              <text class="search__service-price">{{ s.price }}</text>
            </view>
          </template>
          <template v-else-if="scope === 'education'">
            <view
              v-for="s in eduResults"
              :key="s.id"
              class="search__edu-card"
              @click="goEducation(s)"
            >
              <view class="search__edu-ring" :style="{ borderColor: s.ringColor }">
                <ht-icon :name="s.icon" :size="22" :color="s.iconColor" />
              </view>
              <view class="search__edu-info">
                <text class="search__edu-name">{{ s.name }}</text>
                <text class="search__edu-desc">{{ s.desc }}</text>
              </view>
              <text class="search__edu-price">{{ s.priceText }}</text>
            </view>
          </template>
          <template v-else>
            <view class="search__grid">
              <view
                v-for="d in dramaResults"
                :key="d.id"
                class="search__drama-card"
                @click="goVideo(d)"
              >
                <view class="search__drama-cover" :class="'search__drama-cover--' + d.gradient">
                  <ht-icon :name="d.icon" :size="32" color="#FFFFFF" />
                  <view class="search__drama-episodes">{{ d.episodes }}集</view>
                  <view class="search__drama-plays">
                    <ht-icon name="play" :size="8" color="#FFFFFF" />
                    <text class="search__drama-plays-text">{{ formatCount(d.plays) }}</text>
                  </view>
                </view>
                <view class="search__drama-body">
                  <text class="search__drama-name">{{ d.title }}</text>
                  <text class="search__drama-meta">{{ d.category }} · {{ formatCount(d.likes) }}赞</text>
                </view>
              </view>
            </view>
            <view
              v-for="a in articleResults"
              :key="a.id"
              class="search__article-card"
              @click="goArticle(a)"
            >
              <view class="search__article-cover" :class="'search__article-cover--' + a.gradient">
                <ht-icon :name="a.icon" :size="24" color="#FFFFFF" />
              </view>
              <view class="search__article-info">
                <text class="search__article-name">{{ a.title }}</text>
                <text class="search__article-meta">{{ a.footer }}</text>
              </view>
            </view>
          </template>
          <ht-load-more status="end" />
        </view>
      </scroll-view>
    </view>
  </view>
</template>

<script>
import { useServiceStore } from '@/stores/index.js'
import { getNavBarHeight } from '@/utils/nav.js'
import { isCustomIcon } from '@/utils/icons.js'
import { formatCount } from '@/utils/format.js'
import { load, save } from '@/utils/storage.js'

const HISTORY_KEY = 'ht_search_history'

export default {
  data() {
    return {
      navHeight: getNavBarHeight(),
      scope: 'global',
      keyword: '',
      searched: false,
      history: load(HISTORY_KEY, [])
    }
  },
  computed: {
    store() {
      return useServiceStore()
    },
    placeholder() {
      const map = {
        community: '搜索社区服务...',
        education: '搜索教育服务...',
        drama: '搜索短剧名称或关键词...',
        global: '搜索服务、短剧、文章...'
      }
      return map[this.scope]
    },
    serviceResults() {
      const kw = this.keyword.trim()
      if (!kw) return this.store.services
      return this.store.services.filter((s) => s.name.indexOf(kw) > -1 || s.desc.indexOf(kw) > -1)
    },
    eduResults() {
      const kw = this.keyword.trim()
      if (!kw) return this.store.educationServices
      return this.store.educationServices.filter((s) => s.name.indexOf(kw) > -1 || s.desc.indexOf(kw) > -1)
    },
    dramaResults() {
      const kw = this.keyword.trim()
      if (!kw) return this.store.dramas
      return this.store.dramas.filter(
        (d) => d.title.indexOf(kw) > -1 || d.category.indexOf(kw) > -1
      )
    },
    articleResults() {
      const kw = this.keyword.trim()
      let list = this.store.recommendations.filter((r) => r.type === 'article')
      if (kw) {
        list = list.filter((a) => a.title.indexOf(kw) > -1)
      }
      return list
    }
  },
  onLoad(options) {
    if (options && options.scope) {
      this.scope = options.scope
    }
    if (options && options.keyword) {
      this.keyword = decodeURIComponent(options.keyword)
      this.searched = true
    }
  },
  methods: {
    formatCount,
    isCustomIcon,
    doSearch() {
      const kw = this.keyword.trim()
      if (!kw) return
      this.searched = true
      if (this.history.indexOf(kw) === -1) {
        this.history.unshift(kw)
        this.history = this.history.slice(0, 10)
        save(HISTORY_KEY, this.history)
      }
    },
    searchBy(h) {
      this.keyword = h
      this.searched = true
    },
    clearHistory() {
      this.history = []
      save(HISTORY_KEY, [])
    },
    goService(s) {
      uni.navigateTo({ url: '/pages/service/detail?id=' + s.id })
    },
    goEducation(s) {
      uni.navigateTo({ url: '/pages/education/detail?id=' + s.id })
    },
    goVideo(d) {
      uni.navigateTo({ url: '/pages/video/index?id=' + d.id })
    },
    goArticle(a) {
      uni.navigateTo({ url: '/pages/article/index?id=' + a.id })
    },
    goBack() {
      uni.navigateBack()
    }
  }
}
</script>

<style scoped lang="scss">
.search {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  height: 100vh;

  &__bar {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 8px 16px;
    background: #ffffff;
  }

  &__input-wrap {
    flex: 1;
    height: 40px;
    background: #f5f5f5;
    border-radius: 20px;
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 0 14px;
  }

  &__input {
    flex: 1;
    height: 100%;
    font-size: 14px;
    color: #212121;
  }

  &__placeholder {
    font-size: 14px;
    color: #9e9e9e;
  }

  &__cancel {
    font-size: 14px;
    color: #757575;
    flex-shrink: 0;
  }

  &__history {
    padding: 16px;
    background: #ffffff;
    border-bottom: 1px solid #e0e0e0;
  }

  &__history-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 12px;
  }

  &__history-title {
    font-size: 14px;
    font-weight: 500;
    color: #212121;
  }

  &__history-tags {
    width: 100%;
  }

  &__history-inner {
    display: flex;
    gap: 8px;
  }

  &__history-tag {
    padding: 4px 12px;
    background: #f5f5f5;
    border-radius: 4px;
    flex-shrink: 0;
  }

  &__history-text {
    font-size: 12px;
    color: #757575;
  }

  &__results {
    flex: 1;
    height: 0;
  }

  &__list {
    padding: 16px;
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  &__service-card,
  &__edu-card {
    background: #ffffff;
    border-radius: 12px;
    padding: 16px;
    display: flex;
    align-items: center;
    gap: 12px;
  }

  &__service-icon {
    width: 48px;
    height: 48px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }

  &__service-info,
  &__edu-info {
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 4px;
    overflow: hidden;
  }

  &__service-name,
  &__edu-name {
    font-size: 14px;
    font-weight: 500;
    color: #212121;
  }

  &__service-desc,
  &__edu-desc {
    font-size: 12px;
    color: #757575;
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
  }

  &__service-price {
    font-size: 14px;
    color: #f44336;
    flex-shrink: 0;
  }

  &__edu-ring {
    width: 48px;
    height: 48px;
    border-radius: 50%;
    border: 2px solid #4caf50;
    background: #ffffff;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }

  &__edu-price {
    font-size: 14px;
    color: #f44336;
    flex-shrink: 0;
  }

  &__grid {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
  }

  &__drama-card {
    width: calc((100% - 12px) / 2);
    background: #ffffff;
    border-radius: 12px;
    overflow: hidden;
  }

  &__drama-cover {
    height: 110px;
    position: relative;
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

  &__drama-episodes {
    position: absolute;
    top: 6px;
    right: 6px;
    background: #4caf50;
    color: #ffffff;
    font-size: 10px;
    padding: 2px 6px;
    border-radius: 4px;
  }

  &__drama-plays {
    position: absolute;
    left: 6px;
    bottom: 6px;
    background: rgba(0, 0, 0, 0.5);
    border-radius: 4px;
    padding: 2px 6px;
    display: flex;
    align-items: center;
    gap: 2px;
  }

  &__drama-plays-text {
    font-size: 10px;
    color: #ffffff;
  }

  &__drama-body {
    padding: 8px;
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  &__drama-name {
    font-size: 14px;
    color: #212121;
    line-height: 1.4;
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
    overflow: hidden;
  }

  &__drama-meta {
    font-size: 12px;
    color: #757575;
  }

  &__article-card {
    background: #ffffff;
    border-radius: 12px;
    padding: 12px;
    display: flex;
    gap: 12px;
  }

  &__article-cover {
    width: 88px;
    height: 66px;
    border-radius: 8px;
    flex-shrink: 0;
    display: flex;
    align-items: center;
    justify-content: center;

    &--blue {
      background: linear-gradient(135deg, #64b5f6 0%, #2196f3 100%);
    }

    &--pink {
      background: linear-gradient(135deg, #f06292 0%, #ec407a 100%);
    }
  }

  &__article-info {
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 6px;
    justify-content: center;
    overflow: hidden;
  }

  &__article-name {
    font-size: 14px;
    color: #212121;
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
  }

  &__article-meta {
    font-size: 12px;
    color: #757575;
  }
}
</style>
