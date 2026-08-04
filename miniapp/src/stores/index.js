import { defineStore } from 'pinia'
import { load, save } from '@/utils/storage.js'
import {
  banners,
  recommendations,
  serviceCategories,
  services,
  dramaCategories,
  dramas,
  educationServices,
  initialOrders,
  initialPayments,
  initialNotifications
} from '@/mock/data.js'

const ORDER_KEY = 'ht_orders'
const PAYMENT_KEY = 'ht_payments'
const FAV_KEY = 'ht_favorites'
const NOTIFY_KEY = 'ht_notifications'

/* 内容与服务数据（静态 mock） */
export const useServiceStore = defineStore('service', {
  state: () => ({
    banners,
    recommendations,
    serviceCategories,
    services,
    dramaCategories,
    dramas,
    educationServices
  }),
  getters: {
    servicesByCategory: (state) => (key) => state.services.filter((s) => s.category === key),
    dramaById: (state) => (id) => state.dramas.find((d) => d.id === Number(id)),
    serviceById: (state) => (id) => state.services.find((s) => s.id === Number(id)),
    educationById: (state) => (id) => state.educationServices.find((s) => s.id === Number(id))
  }
})

/* 订单与支付（可持久化闭环） */
export const useOrderStore = defineStore('order', {
  state: () => ({
    orders: load(ORDER_KEY, initialOrders),
    payments: load(PAYMENT_KEY, initialPayments)
  }),
  getters: {
    communityCount: (state) => state.orders.filter((o) => o.type === 'community').length,
    educationCount: (state) => state.orders.filter((o) => o.type === 'education').length
  },
  actions: {
    persist() {
      save(ORDER_KEY, this.orders)
      save(PAYMENT_KEY, this.payments)
    },
    createOrder({ type, serviceId, name, date, dateText, time, address, phone, price }) {
      const order = {
        id: 'HT' + Date.now(),
        type,
        serviceId,
        name,
        status: '待服务',
        date: dateText || date,
        time,
        address,
        phone,
        price
      }
      this.orders.unshift(order)
      const payment = {
        id: 'P' + Date.now(),
        name,
        time: new Date().toISOString().slice(0, 10).replace(/-/g, '-'),
        amount: parseFloat(price) || 0,
        type: 'expense',
        method: '微信支付',
        orderNo: order.id,
        tradeTime: new Date().toLocaleString()
      }
      this.payments.unshift(payment)
      this.persist()
      return order
    },
    cancelOrder(id) {
      this.orders = this.orders.filter((o) => o.id !== id)
      this.persist()
    },
    completeOrder(id) {
      const o = this.orders.find((x) => x.id === id)
      if (o) {
        o.status = '已完成'
        this.persist()
      }
    },
    markReviewed(id) {
      const o = this.orders.find((x) => x.id === id)
      if (o) {
        o.status = '已完成'
        this.persist()
      }
    }
  }
})

/* 用户、收藏、通知（可持久化） */
export const useAppStore = defineStore('app', {
  state: () => ({
    user: {
      nick: '陈秀兰',
      id: 'HT20260315',
      phone: '138****6789'
    },
    favorites: load(FAV_KEY, [1]),
    notifications: load(NOTIFY_KEY, initialNotifications)
  }),
  getters: {
    isFavorite: (state) => (id) => state.favorites.includes(Number(id))
  },
  actions: {
    toggleFavorite(id) {
      const nid = Number(id)
      const idx = this.favorites.indexOf(nid)
      if (idx > -1) {
        this.favorites.splice(idx, 1)
      } else {
        this.favorites.push(nid)
      }
      save(FAV_KEY, this.favorites)
    },
    markRead(id) {
      const n = this.notifications.find((x) => x.id === id)
      if (n && !n.read) {
        n.read = true
        save(NOTIFY_KEY, this.notifications)
      }
    }
  }
})
