<script setup>
import { computed } from 'vue'
import { Delete, Edit, MoreFilled } from '@element-plus/icons-vue'
import StatusTag from './StatusTag.vue'

const props = defineProps({
  rows: { type: Array, required: true },
  columns: { type: Array, required: true },
  statusKey: { type: String, default: 'status' },
  empty: { type: String, default: '暂无数据' }
})
const emit = defineEmits(['edit', 'delete', 'toggle', 'select'])
const visible = computed(() => props.rows)
</script>

<template>
  <div class="table-card">
    <div class="data-table-wrap">
      <table class="data-table">
        <thead><tr><th v-for="col in columns" :key="col.key">{{ col.label }}</th><th class="actions-head">操作</th></tr></thead>
        <tbody>
          <tr v-for="row in visible" :key="row.id" @click="emit('select', row)">
            <td v-for="col in columns" :key="col.key">
              <template v-if="col.type === 'status'"><StatusTag :value="row[col.key]" /></template>
              <template v-else-if="col.type === 'switch'"><el-switch :model-value="row[col.key]" size="small" @click.stop @change="emit('toggle', row)" /></template>
              <template v-else-if="col.type === 'avatar'"><div class="table-user"><span class="mini-avatar" :class="'avatar-' + row.color">{{ row.name.slice(0, 1) }}</span>{{ row[col.key] }}</div></template>
              <template v-else>{{ row[col.key] }}</template>
            </td>
            <td class="row-actions">
              <button title="编辑" @click.stop="emit('edit', row)">编辑</button>
              <button v-if="typeof row.online === 'boolean'" title="切换状态" @click.stop="emit('toggle', row)">{{ row.online ? '下架' : '上架' }}</button>
              <button v-else-if="row.status === '正常'" title="禁用" class="danger-icon" @click.stop="emit('delete', row)">禁用</button>
              <button v-else title="删除" class="danger-icon" @click.stop="emit('delete', row)">删除</button>
            </td>
          </tr>
          <tr v-if="!visible.length"><td :colspan="columns.length + 1" class="empty-cell">{{ empty }}</td></tr>
        </tbody>
      </table>
    </div>
    <div class="table-footer"><span>共 {{ visible.length }} 条记录</span><el-pagination background layout="prev, pager, next, sizes" :total="visible.length" :page-size="10" /></div>
  </div>
</template>
