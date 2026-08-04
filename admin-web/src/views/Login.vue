<script setup>
import { reactive, ref } from 'vue'
import { ElMessage } from 'element-plus'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'

const router = useRouter()
const auth = useAuthStore()
const loading = ref(false)
const form = reactive({ role: '超级管理员', username: 'admin', password: 'admin123', remember: true })

async function submit() {
  loading.value = true
  try {
    await auth.login(form)
    router.push('/dashboard')
  } catch (error) {
    ElMessage.error(error.message || '登录失败')
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <main class="login-page">
    <div class="login-brand"><div class="brand-mark"><span></span><span></span></div><div>华町社区<small>管理后台</small></div></div>
    <div class="login-card">
      <h1>欢迎回来 👋</h1>
      <p>请输入您的账号信息登录管理后台</p>
      <el-form label-position="top" @submit.prevent="submit">
        <el-form-item label="角色">
          <el-select v-model="form.role" style="width: 100%"><el-option label="超级管理员" value="超级管理员" /><el-option label="运营人员" value="运营人员" /><el-option label="内容编辑" value="内容编辑" /></el-select>
        </el-form-item>
        <el-form-item label="账号"><el-input v-model="form.username" autocomplete="username" /></el-form-item>
        <el-form-item label="密码"><el-input v-model="form.password" type="password" show-password autocomplete="current-password" /></el-form-item>
        <div class="login-options"><el-checkbox v-model="form.remember">记住我</el-checkbox><span>忘记密码？</span></div>
        <el-button native-type="button" type="success" :loading="loading" @click="submit">登 录</el-button>
      </el-form>
    </div>
    <div class="login-foot">Copyright © 2026 华町社区 · v2.1.0</div>
  </main>
</template>
