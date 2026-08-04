<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'
import * as echarts from 'echarts'
import { useAdminStore } from '../stores/admin'
import { ArrowUp, ArrowDown } from '@element-plus/icons-vue'
import PageHeader from '../components/PageHeader.vue'
import StatusTag from '../components/StatusTag.vue'

const store = useAdminStore()
const metrics = [
  { label: '用户总数', value: store.dashboard.users, trend: store.dashboard.usersTrend, tone: 'metric-green', direction: 'up' },
  { label: '今日订单', value: store.dashboard.orders, trend: store.dashboard.ordersTrend, tone: 'metric-blue', direction: 'up' },
  { label: '今日销售额', value: store.dashboard.content, trend: store.dashboard.contentTrend, tone: 'metric-orange', direction: 'up' },
  { label: '总销售额', value: store.dashboard.revenue, trend: store.dashboard.revenueTrend, tone: 'metric-red', direction: 'down' }
]
const recent = store.orders.slice(0, 2)
const trend = [120, 190, 150, 280, 220, 310, 260]
const days = ['周一', '周二', '周三', '周四', '周五', '周六', '周日']
const distribution = [
  { name: '家政服务', value: 42, color: '#52C41A' },
  { name: '护理服务', value: 28, color: '#1890FF' },
  { name: '教育服务', value: 18, color: '#FAAD14' },
  { name: '物业服务', value: 12, color: '#F5222D' }
]

const trendEl = ref(null)
const donutEl = ref(null)
let trendChart = null
let donutChart = null

function renderTrend() {
  trendChart = echarts.init(trendEl.value)
  trendChart.setOption({
    grid: { top: 24, right: 20, bottom: 30, left: 44 },
    tooltip: {
      trigger: 'axis',
      backgroundColor: '#262626',
      borderWidth: 0,
      padding: [8, 12],
      textStyle: { color: '#fff', fontSize: 12 },
      axisPointer: { lineStyle: { color: '#e8e8e8' } }
    },
    xAxis: {
      type: 'category',
      boundaryGap: false,
      data: days,
      axisLine: { lineStyle: { color: '#F0F0F0' } },
      axisTick: { show: false },
      axisLabel: { color: '#8C8C8C', fontSize: 12 }
    },
    yAxis: {
      type: 'value',
      axisLabel: { color: '#8C8C8C', fontSize: 12 },
      axisLine: { show: false },
      axisTick: { show: false },
      splitLine: { lineStyle: { type: 'dashed', color: '#F0F0F0' } }
    },
    series: [{
      data: trend,
      type: 'line',
      smooth: true,
      symbol: 'circle',
      symbolSize: 6,
      lineStyle: { color: '#1890FF', width: 2 },
      itemStyle: { color: '#1890FF', borderColor: '#fff', borderWidth: 2 },
      areaStyle: {
        color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
          { offset: 0, color: 'rgba(24,144,255,0.16)' },
          { offset: 1, color: 'rgba(24,144,255,0.01)' }
        ])
      }
    }]
  })
}

function renderDonut() {
  donutChart = echarts.init(donutEl.value)
  donutChart.setOption({
    tooltip: {
      trigger: 'item',
      backgroundColor: '#262626',
      borderWidth: 0,
      textStyle: { color: '#fff', fontSize: 12 },
      formatter: '{b}：{c}%'
    },
    legend: {
      orient: 'vertical',
      right: '6%',
      top: 'center',
      icon: 'roundRect',
      itemWidth: 10,
      itemHeight: 10,
      itemGap: 16,
      textStyle: {
        fontSize: 14,
        rich: {
          name: { color: '#262626' },
          value: { color: '#8C8C8C' }
        }
      },
      formatter: (name) => {
        const item = distribution.find((d) => d.name === name)
        return `{name|${name}}  {value|${item.value}%}`
      }
    },
    series: [{
      type: 'pie',
      radius: ['55%', '75%'],
      center: ['35%', '50%'],
      avoidLabelOverlap: false,
      label: { show: false },
      emphasis: { label: { show: false }, scale: true, scaleSize: 4 },
      data: distribution.map((d) => ({ value: d.value, name: d.name, itemStyle: { color: d.color } }))
    }]
  })
}

function handleResize() {
  trendChart?.resize()
  donutChart?.resize()
}

onMounted(() => {
  renderTrend()
  renderDonut()
  window.addEventListener('resize', handleResize)
})

onBeforeUnmount(() => {
  window.removeEventListener('resize', handleResize)
  trendChart?.dispose()
  donutChart?.dispose()
})
</script>

<template>
  <PageHeader title="工作台" />
  <div class="metric-grid">
    <div v-for="metric in metrics" :key="metric.label" class="metric-card" :class="metric.tone">
      <div class="metric-label">{{ metric.label }}</div>
      <div class="metric-value">{{ metric.value }}</div>
      <div class="metric-trend" :class="metric.direction === 'down' ? 'trend-down' : ''">
        <el-icon><component :is="metric.direction === 'down' ? ArrowDown : ArrowUp" /></el-icon>{{ metric.trend }}
      </div>
    </div>
  </div>
  <div class="dashboard-grid">
    <div class="panel chart-panel">
      <div class="panel-title"><span>近7日数据趋势</span></div>
      <div ref="trendEl" class="chart-container"></div>
    </div>
    <div class="panel chart-panel">
      <div class="panel-title"><span>服务分布</span></div>
      <div ref="donutEl" class="chart-container"></div>
    </div>
  </div>
  <div class="panel dashboard-orders">
    <div class="panel-title"><span>最近订单</span><a @click="$router.push('/orders/list')">查看全部 &gt;</a></div>
    <div class="data-table-wrap">
      <table class="data-table">
        <thead>
          <tr><th>订单号</th><th>用户</th><th>服务</th><th>金额</th><th>状态</th><th>时间</th></tr>
        </thead>
        <tbody>
          <tr v-for="order in recent" :key="order.id">
            <td>{{ order.id }}</td>
            <td>{{ order.user }}</td>
            <td>{{ order.service }}</td>
            <td>{{ order.amount }}</td>
            <td><StatusTag :value="order.status" /></td>
            <td>{{ order.time }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>
