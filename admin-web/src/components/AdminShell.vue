<script setup>
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'
import {
  DataBoard, Service, Reading, VideoCamera, List, User, Setting, Lock, Search,
  Bell, FullScreen, Fold, Expand, Moon, Sunny, ArrowDown, Menu as MenuIcon, CaretRight
} from '@element-plus/icons-vue'

const route = useRoute()
const router = useRouter()
const auth = useAuthStore()
const collapsed = ref(false)
const dark = ref(false)
const menuOpen = ref(false)
const nav = [
  { key: 'workbench', label: '工作台', icon: DataBoard, children: [{ path: '/dashboard/workbench', label: '工作台' }] },
  { key: 'community', label: '社区服务', icon: Service, children: [{ path: '/community-services/list', label: '服务列表' }] },
  { key: 'education', label: '教育服务', icon: Reading, children: [{ path: '/education-services/list', label: '课程列表' }] },
  { key: 'dramas', label: 'AI短剧', icon: VideoCamera, children: [{ path: '/dramas/list', label: '短剧列表' }] },
  { key: 'orders', label: '订单管理', icon: List, children: [{ path: '/orders/list', label: '订单列表' }] },
  { key: 'users', label: '用户管理', icon: User, children: [{ path: '/users/list', label: '用户列表' }] },
  { key: 'system', label: '系统设置', icon: Setting, children: [{ path: '/system/config', label: '系统配置' }, { path: '/system/accounts', label: '账户配置' }] }
]
const expanded = ref(Object.fromEntries(nav.map((item) => [item.key, true])))
const currentGroup = () => nav.find((group) => group.children.some((item) => item.path === route.path)) || nav[0]
const currentPage = () => currentGroup().children.find((item) => item.path === route.path) || currentGroup().children[0]
const title = () => currentPage().label
const toggleGroup = (group) => { expanded.value[group.key] = !expanded.value[group.key] }

function logout() {
  auth.logout()
  router.push('/login')
}

function toggleFullscreen() {
  if (!document.fullscreenElement) document.documentElement.requestFullscreen?.()
  else document.exitFullscreen?.()
}
</script>

<template>
  <div class="admin-shell" :class="{ 'is-collapsed': collapsed, 'is-dark': dark }">
    <aside class="sidebar">
      <div class="brand">
        <div class="brand-mark"><span></span><span></span></div>
        <div v-if="!collapsed" class="brand-copy">
          <strong>华町社区</strong>
          <small>管理后台</small>
        </div>
      </div>
      <div v-if="!collapsed" class="side-section-title">工作台</div>
      <nav class="side-nav">
        <div v-for="group in nav" :key="group.key" class="side-group">
          <button class="side-nav-item side-group-trigger" :class="{ active: group.children.some((item) => item.path === route.path) }" :title="group.label" @click="collapsed ? router.push(group.children[0].path) : toggleGroup(group)">
            <el-icon><component :is="group.icon" /></el-icon>
            <span v-if="!collapsed">{{ group.label }}</span>
            <em v-if="!collapsed && group.key === 'orders'">3</em>
            <el-icon v-if="!collapsed" class="group-arrow" :class="{ rotated: expanded[group.key] }"><CaretRight /></el-icon>
          </button>
          <div v-if="!collapsed && expanded[group.key]" class="side-subnav">
            <button v-for="item in group.children" :key="item.path" class="side-subnav-item" :class="{ active: route.path === item.path }" @click="router.push(item.path)">{{ item.label }}</button>
          </div>
        </div>
      </nav>
      <div class="side-bottom">
        <button class="side-nav-item" @click="logout"><el-icon><Lock /></el-icon><span v-if="!collapsed">退出登录</span></button>
      </div>
    </aside>

    <main class="main-area">
      <header class="topbar">
        <button class="icon-button mobile-menu" @click="collapsed = !collapsed"><el-icon><MenuIcon /></el-icon></button>
        <button class="icon-button collapse-button" @click="collapsed = !collapsed"><el-icon><component :is="collapsed ? Expand : Fold" /></el-icon></button>
        <div class="crumb"><span>{{ currentGroup().label }}</span><b>/</b><strong>{{ title() }}</strong></div>
        <div class="top-actions">
          <div class="top-search"><el-icon><Search /></el-icon><input placeholder="搜索" /></div>
          <button class="icon-button"><el-icon><Bell /></el-icon><i></i></button>
          <button class="icon-button" @click="dark = !dark"><el-icon><component :is="dark ? Sunny : Moon" /></el-icon></button>
          <button class="icon-button" @click="toggleFullscreen"><el-icon><FullScreen /></el-icon></button>
          <button class="account-trigger" @click="menuOpen = !menuOpen">
            <span class="avatar">管</span><span>{{ auth.user?.name || 'admin' }}</span><el-icon><ArrowDown /></el-icon>
          </button>
          <div v-if="menuOpen" class="account-menu"><button @click="logout">退出登录</button></div>
        </div>
      </header>
      <div class="page-tabs"><span class="tab-dot"></span><span>{{ currentGroup().label }}</span><b>×</b><span class="current-tab">{{ title() }}</span><b>×</b></div>
      <section class="page-content"><slot /></section>
    </main>
  </div>
</template>
