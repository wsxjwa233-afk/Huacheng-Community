<script setup>
import { ref } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import PageHeader from '../components/PageHeader.vue'
import CrudTable from '../components/CrudTable.vue'
import { useAdminStore } from '../stores/admin'

const store = useAdminStore(); const editing = ref(null)
const columns = [{ key: 'name', label: '用户名' }, { key: 'role', label: '角色' }, { key: 'permissions', label: '权限范围' }, { key: 'status', label: '状态', type: 'switch' }, { key: 'created', label: '创建时间' }]
function create() { editing.value = { id: Date.now(), name: '', role: '运营', permissions: ['订单管理'], status: true, created: new Date().toISOString().slice(0, 10) } }
function save() { const i = store.accounts.findIndex((item) => item.id === editing.value.id); if (i >= 0) store.accounts[i] = editing.value; else store.accounts.push(editing.value); editing.value = null; ElMessage.success('保存成功') }
function remove(row) { ElMessageBox.confirm(`确定删除管理员「${row.name}」吗？`, '删除确认', { type: 'warning' }).then(() => { store.remove(store.accounts, row.id); ElMessage.success('已删除') }).catch(() => {}) }
</script>

<template>
  <PageHeader title="账户管理" subtitle="管理后台管理员、角色和权限范围" action="新增账户" @action="create" />
  <div class="filter-bar"><el-input placeholder="搜索用户名" /><div class="filter-spacer"></div><el-button class="primary-button" type="success" @click="create">+ 新增账户</el-button></div>
  <CrudTable :rows="store.accounts" :columns="columns" @edit="editing = { ...$event }" @delete="remove" @toggle="(row) => row.status = !row.status" />
  <el-dialog v-model="editing" :title="editing?.name ? '编辑账户' : '新增账户'" width="520px"><el-form v-if="editing" label-width="80px"><el-form-item label="用户名"><el-input v-model="editing.name" /></el-form-item><el-form-item label="角色"><el-select v-model="editing.role" style="width:100%"><el-option label="超级管理员" value="超级管理员" /><el-option label="运营" value="运营" /><el-option label="内容编辑" value="内容编辑" /></el-select></el-form-item><el-form-item label="权限范围"><el-checkbox-group v-model="editing.permissions"><el-checkbox label="订单管理" /><el-checkbox label="服务管理" /><el-checkbox label="内容管理" /><el-checkbox label="首页配置" /></el-checkbox-group></el-form-item></el-form><template #footer><el-button @click="editing = null">取消</el-button><el-button type="success" @click="save">保存</el-button></template></el-dialog>
</template>
