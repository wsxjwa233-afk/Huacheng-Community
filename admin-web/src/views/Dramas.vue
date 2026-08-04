<script setup>
import { computed, ref } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { Plus, Search } from '@element-plus/icons-vue'
import PageHeader from '../components/PageHeader.vue'
import { useAdminStore } from '../stores/admin'

const store = useAdminStore(); const active = ref('全部短剧'); const search = ref(''); const editing = ref(null)
const categories = ['全部短剧', '家庭温情', '养老生活', '社区故事']
const rows = computed(() => store.dramas.filter((item) => (active.value === '全部短剧' || item.category === active.value) && (!search.value || item.title.includes(search.value))))
function create() { editing.value = { id: Date.now(), title: '', category: '家庭温情', episodes: 1, plays: '0', likes: '0', gradient: 'green', online: true } }
function save() { const i = store.dramas.findIndex((item) => item.id === editing.value.id); if (i >= 0) store.dramas[i] = editing.value; else store.dramas.unshift(editing.value); editing.value = null; ElMessage.success('保存成功') }
function remove(row) { ElMessageBox.confirm(`确定删除「${row.title}」吗？`, '删除确认', { type: 'warning' }).then(() => { store.remove(store.dramas, row.id); ElMessage.success('已删除') }).catch(() => {}) }
</script>

<template>
  <PageHeader title="AI短剧管理" subtitle="管理社区温情短剧与内容发布" />
  <div class="filter-bar"><div class="content-tabs"><button v-for="item in categories" :key="item" :class="{ active: active === item }" @click="active = item">{{ item }}</button></div><div class="filter-spacer"></div><div class="top-search"><Search :size="14" /><input v-model="search" placeholder="搜索剧名" /></div><el-button class="primary-button" type="success" @click="create"><Plus :size="14" /> 上传短剧</el-button></div>
  <div class="drama-grid"><article v-for="drama in rows" :key="drama.id" class="drama-card"><div class="drama-cover" :class="'gradient-' + drama.gradient"><span class="episode-badge">{{ drama.episodes }}集</span></div><div class="drama-body"><div class="drama-title">{{ drama.title }}</div><div class="drama-meta"><span>{{ drama.category }}</span><span>▶ {{ drama.plays }}</span><span>♥ {{ drama.likes }}</span></div><div class="drama-actions"><button class="text-action" @click="editing = { ...drama }">编辑</button><button class="text-action" @click="store.toggleOnline(store.dramas, drama.id)">{{ drama.online ? '下架' : '上架' }}</button><button class="text-action danger" @click="remove(drama)">删除</button></div></div></article></div>
  <div v-if="!rows.length" class="panel empty-state">暂无短剧</div>
  <el-dialog v-model="editing" :title="editing?.title ? '编辑短剧' : '上传短剧'" width="560px"><el-form v-if="editing" label-width="80px"><el-form-item label="剧名"><el-input v-model="editing.title" /></el-form-item><el-form-item label="分类"><el-select v-model="editing.category" style="width:100%"><el-option v-for="item in categories.slice(1)" :key="item" :label="item" :value="item" /></el-select></el-form-item><el-form-item label="集数"><el-input-number v-model="editing.episodes" :min="1" /></el-form-item></el-form><template #footer><el-button @click="editing = null">取消</el-button><el-button type="success" @click="save">保存</el-button></template></el-dialog>
</template>
