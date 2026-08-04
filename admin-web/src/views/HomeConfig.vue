<script setup>
import { ref } from 'vue'
import { ElMessage } from 'element-plus'
import PageHeader from '../components/PageHeader.vue'

const banners = ref([
  { id: 1, title: '社区健康义诊活动', detail: '本周六上午9点，社区卫生服务中心免费体检', status: true },
  { id: 2, title: '社区家政服务节', detail: '首单立减30元，专业家政服务上门', status: true }
])
const entries = ref([
  { name: '民生康养', color: 'green', enabled: true }, { name: '教育服务', color: 'blue', enabled: true }, { name: 'AI短剧', color: 'orange', enabled: true }
])
function save() { ElMessage.success('首页配置已保存') }
</script>

<template>
  <PageHeader title="首页配置" subtitle="配置小程序首页 Banner、快捷入口和推荐内容" />
  <div class="config-grid">
    <div class="preview-card"><div class="config-section-title">轮播 Banner 预览</div><div class="mini-phone"><div><strong>{{ banners[0].title }}</strong><small>{{ banners[0].detail }}</small></div></div><div style="margin-top: 13px"><el-button type="success" size="small" @click="save">保存配置</el-button><el-button size="small">预览首页</el-button></div></div>
    <div class="preview-card"><div class="config-section-title">Banner 列表</div><div class="config-list"><div v-for="banner in banners" :key="banner.id" class="config-row"><span class="drag">⠿</span><strong>{{ banner.title }}</strong><small>{{ banner.detail }}</small><el-switch v-model="banner.status" size="small" /></div></div></div>
  </div>
  <div class="panel" style="margin-top: 16px"><div class="panel-title"><span>快捷入口配置</span><el-button type="success" size="small" @click="save">保存</el-button></div><div class="config-list"><div v-for="entry in entries" :key="entry.name" class="config-row"><span class="drag">⠿</span><span class="quick-color" :class="'quick-' + entry.color"></span><strong>{{ entry.name }}</strong><small>首页快捷入口</small><el-switch v-model="entry.enabled" size="small" /></div></div></div>
  <div class="panel" style="margin-top: 16px"><div class="panel-title"><span>最新推荐内容</span><el-button type="success" size="small">+ 添加内容</el-button></div><div class="config-list"><div class="config-row"><span class="content-dot content-green"></span><strong>幸福晚年：老两口的温馨日常</strong><small>短剧 · 12集全</small><span class="status-tag status-已上架">已上架</span></div><div class="config-row"><span class="content-dot content-blue"></span><strong>居家养老护理常识手册</strong><small>文章 · 8分钟</small><span class="status-tag status-已上架">已上架</span></div><div class="config-row"><span class="content-dot content-yellow"></span><strong>社区达人：王阿姨的手工花坊</strong><small>短视频 · 5:30</small><span class="status-tag status-已上架">已上架</span></div></div></div>
</template>

<style scoped>
.mini-phone div { text-align: center; }.mini-phone small { display: block; font-size: 10px; margin-top: 8px; font-weight: 400; }.quick-color,.content-dot { width: 18px; height: 18px; border-radius: 5px; flex-shrink: 0; }.quick-green,.content-green { background:#89cf8c; }.quick-blue,.content-blue { background:#8dbcf0; }.quick-orange,.content-yellow { background:#ffd075; }.content-dot { border-radius:50%; }
</style>
