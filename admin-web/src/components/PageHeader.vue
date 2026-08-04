<script setup>
defineProps({
  title: { type: String, required: true },
  subtitle: { type: String, default: '' },
  action: { type: String, default: '' }
})
const emit = defineEmits(['action'])
</script>

<template>
  <div class="page-heading">
    <div class="page-heading-title">
      <h1>{{ title }}</h1>
      <p v-if="subtitle">{{ subtitle }}</p>
    </div>
    <el-button v-if="action" class="primary-button" type="success" @click="emit('action')">{{ action }}</el-button>
  </div>
</template>
