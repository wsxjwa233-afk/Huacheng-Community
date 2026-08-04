<script setup>
import { computed, ref } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import PageHeader from '../components/PageHeader.vue'
import CrudTable from '../components/CrudTable.vue'
import { useAdminStore } from '../stores/admin'

const store = useAdminStore()
const search = ref('')
const category = ref('全部分类')
const editing = ref(null)
const columns = [
  { key: 'name', label: '服务名称' }, { key: 'category', label: '分类' }, { key: 'price', label: '价格' },
  { key: 'volume', label: '月销量' }, { key: 'rating', label: '评分' }, { key: 'status', label: '状态', type: 'status' }
]
const rows = computed(() => store.services.filter((item) => (!search.value || item.name.includes(search.value)) && (category.value === '全部分类' || item.category === category.value)).map((item) => ({ ...item, status: item.online ? '已上架' : '已下架' })))

function edit(row) { editing.value = { ...row } }
function create() { editing.value = { id: Date.now(), name: '', category: '家政', price: '', volume: 0, rating: '5.0', online: true, desc: '' } }
function save() { const index = store.services.findIndex((item) => item.id === editing.value.id); if (index >= 0) store.services[index] = editing.value; else store.services.unshift(editing.value); editing.value = null; ElMessage.success('保存成功') }
function remove(row) { ElMessageBox.confirm(`确定删除「${row.name}」吗？`, '删除确认', { type: 'warning' }).then(() => { store.remove(store.services, row.id); ElMessage.success('已删除') }).catch(() => {}) }
</script>

<template>
  <PageHeader title="社区服务管理" subtitle="管理社区家政、护理、人力和物业服务" action="新增服务" @action="create" />
  <div class="filter-bar"><el-input v-model="search" placeholder="搜索服务名称" clearable /><el-select v-model="category"><el-option label="全部分类" value="全部分类" /><el-option label="家政" value="家政" /><el-option label="护理" value="护理" /><el-option label="物业" value="物业" /></el-select><div class="filter-spacer"></div><el-button @click="search = ''; category = '全部分类'">重置</el-button><el-button class="primary-button" type="success" @click="create">+ 新增服务</el-button></div>
  <CrudTable :rows="rows" :columns="columns" @edit="edit" @delete="remove" @toggle="(row) => store.toggleOnline(store.services, row.id)" />
  <el-dialog v-model="editing" :title="editing?.name ? '编辑服务' : '新增服务'" width="580px"><el-form v-if="editing" label-width="82px" class="dialog-form"><el-form-item label="服务名称"><el-input v-model="editing.name" /></el-form-item><el-form-item label="服务分类"><el-select v-model="editing.category" style="width: 100%"><el-option label="家政" value="家政" /><el-option label="护理" value="护理" /><el-option label="物业" value="物业" /></el-select></el-form-item><el-form-item label="服务价格"><el-input v-model="editing.price" /></el-form-item><el-form-item label="月销量"><el-input-number v-model="editing.volume" :min="0" /></el-form-item><el-form-item class="full" label="服务简介"><el-input v-model="editing.desc" type="textarea" /></el-form-item></el-form><template #footer><el-button @click="editing = null">取消</el-button><el-button type="success" @click="save">保存</el-button></template></el-dialog>
</template>
