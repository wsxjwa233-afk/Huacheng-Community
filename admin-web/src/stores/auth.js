import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import { adminApi, TOKEN_KEY } from '../utils/api'

export const useAuthStore = defineStore('auth', () => {
  const stored = localStorage.getItem('ht-admin-session')
  const user = ref(stored ? JSON.parse(stored) : null)
  const isAuthenticated = computed(() => Boolean(user.value && localStorage.getItem(TOKEN_KEY)))

  async function login(payload) {
    const result = await adminApi.login(payload.username, payload.password)
    user.value = {
      ...result.subject,
      role: result.subject.roles?.[0]?.role?.name || payload.role,
      avatar: '管'
    }
    localStorage.setItem(TOKEN_KEY, result.accessToken)
    localStorage.setItem('ht-admin-session', JSON.stringify(user.value))
    return result
  }

  function logout() {
    user.value = null
    localStorage.removeItem(TOKEN_KEY)
    localStorage.removeItem('ht-admin-session')
  }

  return { user, isAuthenticated, login, logout }
})
