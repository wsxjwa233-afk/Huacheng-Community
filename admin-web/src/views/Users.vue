<script setup>
import { computed, ref } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import PageHeader from '../components/PageHeader.vue'
import CrudTable from '../components/CrudTable.vue'
import { useAdminStore } from '../stores/admin'

const store = useAdminStore(); const search = ref(''); const editing = ref(null)
const columns = [{ key: 'name', label: '用户', type: 'avatar' }, { key: 'phone', label: '手机号' }, { key: 'registered', label: '注册时间' }, { key: 'orders', label: '订单数' }, { key: 'spend', label: '消费金额' }, { key: 'status', label: '状态', type: 'status' }]
const rows = computed(() => store.users.filter((item) => !search.value || item.name.includes(search.value) || item.phone.includes(search.value)))
function edit(row) { editing.value = { ...row } }
function remove(row) { ElMessageBox.confirm(`确定删除用户「${row.name}」吗？`, '删除确认', { type: 'warning' }).then(() => { store.remove(store.users, row.id); ElMessage.success('已删除') }).catch(() => {}) }
</script>

<template>
  <PageHeader title="用户管理" subtitle="查看社区居民资料、订单记录和消费情况" />
  <div class="filter-bar"><el-input v-model="search" placeholder="搜索用户昵称或手机号" clearable /><el-select placeholder="用户状态"><el-option label="全部状态" value="all" /><el-option label="正常" value="正常" /><el-option label="已禁用" value="禁用" /></el-select><div class="filter-spacer"></div><el-button @click="search = ''">重置</el-button><el-button class="primary-button" type="success">导出用户</el-button></div>
  <CrudTable :rows="rows" :columns="columns" @edit="edit" @delete="remove" />
  <el-dialog v-model="editing" title="用户详情" width="500px"><el-form v-if="editing" label-width="80px"><el-form-item label="昵称"><el-input v-model="editing.name" /></el-form-item><el-form-item label="手机号"><el-input v-model="editing.phone" /></el-form-item><el-form-item label="状态"><el-switch v-model="editing.status" active-value="正常" inactive-value="禁用" /></el-form-item></el-form><template #footer><el-button @click="editing = null">取消</el-button><el-button type="success" @click="editing = null; ElMessage.success('保存成功')">保存</el-button></template></el-dialog>
</template>
