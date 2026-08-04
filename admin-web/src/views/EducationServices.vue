<script setup>
import { computed, ref } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import PageHeader from '../components/PageHeader.vue'
import CrudTable from '../components/CrudTable.vue'
import { useAdminStore } from '../stores/admin'

const store = useAdminStore(); const search = ref(''); const editing = ref(null)
const columns = [{ key: 'name', label: '服务名称' }, { key: 'category', label: '类型' }, { key: 'price', label: '价格' }, { key: 'volume', label: '报名人数' }, { key: 'rating', label: '评分' }, { key: 'status', label: '状态', type: 'status' }]
const rows = computed(() => store.education.filter((item) => !search.value || item.name.includes(search.value)).map((item) => ({ ...item, status: item.online ? '已上架' : '已下架' })))
function edit(row) { editing.value = { ...row } }
function create() { editing.value = { id: Date.now(), name: '', category: '幼儿园服务', price: '免费', volume: 0, rating: '5.0', online: true, color: 'green' } }
function save() { const i = store.education.findIndex((item) => item.id === editing.value.id); if (i >= 0) store.education[i] = editing.value; else store.education.unshift(editing.value); editing.value = null; ElMessage.success('保存成功') }
function remove(row) { ElMessageBox.confirm(`确定删除「${row.name}」吗？`, '删除确认', { type: 'warning' }).then(() => { store.remove(store.education, row.id); ElMessage.success('已删除') }).catch(() => {}) }
</script>

<template>
  <PageHeader title="教育服务管理" subtitle="管理幼儿园招生、兴趣课程和继续教育服务" action="新增服务" @action="create" />
  <div class="summary-strip"><div class="summary-card"><small>幼儿园服务</small><strong>156</strong><span>本学期预约参观人数</span></div><div class="summary-card"><small>课程报名</small><strong>24</strong><span>兴趣课与辅导报名总数</span></div><div class="summary-card"><small>本月评价</small><strong>89</strong><span>较上月提升 12%</span></div></div>
  <div class="filter-bar"><el-input v-model="search" placeholder="搜索教育服务" clearable /><div class="filter-spacer"></div><el-button @click="search = ''">重置</el-button><el-button class="primary-button" type="success" @click="create">+ 新增服务</el-button></div>
  <CrudTable :rows="rows" :columns="columns" @edit="edit" @delete="remove" @toggle="(row) => store.toggleOnline(store.education, row.id)" />
  <el-dialog v-model="editing" :title="editing?.name ? '编辑服务' : '新增服务'" width="580px"><el-form v-if="editing" label-width="82px" class="dialog-form"><el-form-item label="服务名称"><el-input v-model="editing.name" /></el-form-item><el-form-item label="服务分类"><el-select v-model="editing.category" style="width: 100%"><el-option label="幼儿园服务" value="幼儿园服务" /><el-option label="继续教育" value="继续教育" /></el-select></el-form-item><el-form-item label="服务价格"><el-input v-model="editing.price" /></el-form-item><el-form-item label="报名人数"><el-input-number v-model="editing.volume" :min="0" /></el-form-item></el-form><template #footer><el-button @click="editing = null">取消</el-button><el-button type="success" @click="save">保存</el-button></template></el-dialog>
</template>
