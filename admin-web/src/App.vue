<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import AdminShell from './components/AdminShell.vue'

const route = useRoute()
const isLogin = computed(() => route.path === '/login')
</script>

<template>
  <AdminShell v-if="!isLogin">
    <router-view />
  </AdminShell>
  <router-view v-else />
</template>
