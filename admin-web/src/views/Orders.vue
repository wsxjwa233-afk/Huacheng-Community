<script setup>
import { computed, ref } from 'vue'
import { ElMessage } from 'element-plus'
import PageHeader from '../components/PageHeader.vue'
import CrudTable from '../components/CrudTable.vue'
import StatusTag from '../components/StatusTag.vue'
import { useAdminStore } from '../stores/admin'

const store = useAdminStore(); const active = ref('全部'); const search = ref(''); const selected = ref(null)
const tabs = ['全部', '待服务', '进行中', '已完成', '待评价']
const columns = [{ key: 'id', label: '订单号' }, { key: 'user', label: '用户' }, { key: 'type', label: '订单类型' }, { key: 'service', label: '服务内容' }, { key: 'amount', label: '金额' }, { key: 'status', label: '状态', type: 'status' }, { key: 'time', label: '时间' }]
const rows = computed(() => store.orders.filter((item) => (active.value === '全部' || item.status === active.value) && (!search.value || item.id.includes(search.value) || item.user.includes(search.value))))
function updateStatus(row) { row.status = row.status === '待服务' ? '进行中' : row.status === '进行中' ? '已完成' : row.status; ElMessage.success('订单状态已更新') }
</script>

<template>
  <PageHeader title="订单管理" subtitle="统一查看和处理社区与教育服务订单" />
  <div class="order-tabs"><button v-for="item in tabs" :key="item" :class="{ active: active === item }" @click="active = item">{{ item }} <sup v-if="item === '待服务'">2</sup></button></div>
  <div class="filter-bar"><el-input v-model="search" placeholder="搜索订单号或用户" clearable /><el-select placeholder="订单类型"><el-option label="全部类型" value="all" /><el-option label="社区服务" value="community" /><el-option label="教育服务" value="education" /></el-select><div class="filter-spacer"></div><el-button @click="search = ''; active = '全部'">重置</el-button><el-button type="primary" plain>导出数据</el-button></div>
  <CrudTable :rows="rows" :columns="columns" @select="selected = $event" @edit="updateStatus" />
  <el-dialog v-model="selected" title="订单详情" width="520px"><div v-if="selected" class="order-detail"><div><span>订单编号</span><strong>{{ selected.id }}</strong></div><div><span>用户</span><strong>{{ selected.user }}</strong></div><div><span>服务内容</span><strong>{{ selected.service }}</strong></div><div><span>金额</span><strong class="price-text">{{ selected.amount }}</strong></div><div><span>下单时间</span><strong>{{ selected.time }}</strong></div><div><span>状态</span><StatusTag :value="selected.status" /></div></div><template #footer><el-button @click="selected = null">关闭</el-button><el-button type="success" @click="updateStatus(selected); selected = null">推进状态</el-button></template></el-dialog>
</template>
