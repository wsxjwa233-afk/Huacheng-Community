import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from './stores/auth'
import Login from './views/Login.vue'
import Dashboard from './views/Dashboard.vue'
import CommunityServices from './views/CommunityServices.vue'
import EducationServices from './views/EducationServices.vue'
import Dramas from './views/Dramas.vue'
import Orders from './views/Orders.vue'
import Users from './views/Users.vue'
import HomeConfig from './views/HomeConfig.vue'
import Accounts from './views/Accounts.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', redirect: '/dashboard' },
    { path: '/login', component: Login, meta: { guest: true } },
    { path: '/dashboard', redirect: '/dashboard/workbench' },
    { path: '/dashboard/workbench', component: Dashboard },
    { path: '/community-services', redirect: '/community-services/list' },
    { path: '/community-services/list', component: CommunityServices },
    { path: '/education-services', redirect: '/education-services/list' },
    { path: '/education-services/list', component: EducationServices },
    { path: '/dramas', redirect: '/dramas/list' },
    { path: '/dramas/list', component: Dramas },
    { path: '/orders', redirect: '/orders/list' },
    { path: '/orders/list', component: Orders },
    { path: '/users', redirect: '/users/list' },
    { path: '/users/list', component: Users },
    { path: '/home-config', redirect: '/system/config' },
    { path: '/accounts', redirect: '/system/accounts' },
    { path: '/system/config', component: HomeConfig },
    { path: '/system/accounts', component: Accounts }
  ]
})

router.beforeEach((to) => {
  const auth = useAuthStore()
  if (to.meta.guest && auth.isAuthenticated) return '/dashboard'
  if (!to.meta.guest && !auth.isAuthenticated) return '/login'
})

export default router
