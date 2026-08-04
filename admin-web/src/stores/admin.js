import { computed, ref } from 'vue'
import { defineStore } from 'pinia'

const initialServices = [
  { id: 1, name: '上门打扫', category: '家政', price: '80元/次', volume: 286, rating: '4.8', online: true, icon: 'home', color: 'green', desc: '专业保洁人员，全屋深度清洁' },
  { id: 2, name: '上门做饭', category: '家政', price: '120元/次', volume: 153, rating: '4.9', online: true, icon: 'food', color: 'orange', desc: '持证厨师上门，口味可定制' },
  { id: 3, name: '衣物洗护', category: '家政', price: '50元/次起', volume: 98, rating: '4.7', online: true, icon: 'shirt', color: 'blue', desc: '上门取送，专业洗护护理' },
  { id: 4, name: '家电清洗', category: '家政', price: '150元/次', volume: 72, rating: '4.9', online: true, icon: 'device', color: 'purple', desc: '空调、油烟机等深度拆洗' },
  { id: 5, name: '整理收纳', category: '家政', price: '200元/次', volume: 64, rating: '4.8', online: false, icon: 'package', color: 'green', desc: '专业收纳师，定制整理方案' },
  { id: 6, name: '上门护理', category: '护理', price: '100元/次', volume: 86, rating: '4.9', online: true, icon: 'care', color: 'blue', desc: '持证护工上门，基础护理服务' }
]

const initialEducation = [
  { id: 1, name: '预约参观幼儿园', category: '幼儿园服务', price: '免费', volume: 86, rating: '4.9', online: true, color: 'green' },
  { id: 2, name: '幼儿兴趣体验', category: '幼儿园服务', price: '68元/节', volume: 52, rating: '4.8', online: true, color: 'orange' },
  { id: 3, name: '专升本辅导', category: '继续教育', price: '2980元起', volume: 34, rating: '4.7', online: true, color: 'blue' },
  { id: 4, name: '成人兴趣课程', category: '继续教育', price: '880元/学期', volume: 28, rating: '4.6', online: true, color: 'purple' },
  { id: 5, name: '亲子阅读课', category: '幼儿园服务', price: '免费', volume: 0, rating: '-', online: false, color: 'green' }
]

const initialDramas = [
  { id: 1, title: '幸福晚年：老两口的温馨日子', category: '养老生活', episodes: 12, plays: '3.2万', likes: '1.2万', gradient: 'green', online: true },
  { id: 2, title: '邻里之间：楼道里的暖心故事', category: '社区故事', episodes: 5, plays: '2.8万', likes: '4,260', gradient: 'blue', online: true },
  { id: 3, title: '社区达人：王阿姨的手工花坊', category: '社区故事', episodes: 8, plays: '1.6万', likes: '6,800', gradient: 'orange', online: true },
  { id: 4, title: '孝心厨房：给爸妈的一顿饭', category: '家庭温情', episodes: 6, plays: '1.5万', likes: '6,200', gradient: 'pink', online: true },
  { id: 5, title: '晨练的约定', category: '养老生活', episodes: 4, plays: '9,800', likes: '3,500', gradient: 'yellow', online: false },
  { id: 6, title: '回家的路', category: '家庭温情', episodes: 9, plays: '1.8万', likes: '7,400', gradient: 'teal', online: true }
]

const initialOrders = [
  { id: 'HT20260728001', user: '陈秀兰', type: '社区', service: '上门打扫', amount: '¥80.00', status: '已完成', time: '2026-07-28 09:30' },
  { id: 'HT20260315002', user: '王建国', type: '社区', service: '上门做饭', amount: '¥120.00', status: '服务中', time: '2026-07-28 10:15' },
  { id: 'HT20260727004', user: '李芳', type: '教育', service: '幼儿兴趣体验', amount: '¥68.00', status: '待服务', time: '2026-07-27 14:20' },
  { id: 'HT20260725004', user: '李叔叔', type: '社区', service: '家电清洗', amount: '¥150.00', status: '已完成', time: '2026-07-25 11:40' },
  { id: 'HT20260724005', user: '赵丽', type: '教育', service: '专升本辅导', amount: '¥2980.00', status: '待服务', time: '2026-07-24 16:20' }
]

const initialUsers = [
  { id: 1, name: '陈秀兰', phone: '138****6789', registered: '2026-01-15', orders: 12, spend: '¥1,560', status: '正常', color: 'green' },
  { id: 2, name: '王建国', phone: '139****2345', registered: '2026-02-20', orders: 6, spend: '¥680', status: '正常', color: 'blue' },
  { id: 3, name: '李芳', phone: '136****7890', registered: '2026-03-10', orders: 5, spend: '¥340', status: '正常', color: 'orange' },
  { id: 4, name: '赵丽', phone: '137****4567', registered: '2026-04-05', orders: 3, spend: '¥4,280', status: '正常', color: 'red' },
  { id: 5, name: '周叔叔', phone: '135****1234', registered: '2026-01-08', orders: 15, spend: '¥2,580', status: '正常', color: 'green' }
]

const initialAccounts = [
  { id: 1, name: 'admin', role: '超级管理员', permissions: ['全部权限'], status: true, created: '2026-01-01' },
  { id: 2, name: 'operator1', role: '运营', permissions: ['订单管理', '服务管理', '内容管理'], status: true, created: '2026-03-15' },
  { id: 3, name: 'editor', role: '内容编辑', permissions: ['内容管理', '首页配置'], status: true, created: '2026-04-08' }
]

export const useAdminStore = defineStore('admin', () => {
  const services = ref(initialServices)
  const education = ref(initialEducation)
  const dramas = ref(initialDramas)
  const orders = ref(initialOrders)
  const users = ref(initialUsers)
  const accounts = ref(initialAccounts)
  const dashboard = {
    users: '12,846', usersTrend: '+12.5%', orders: '3,672', ordersTrend: '+5.8%',
    content: '58.7万', contentTrend: '+10.2%', revenue: '¥86,420', revenueTrend: '-3.2%'
  }
  const onlineServices = computed(() => services.value.filter((item) => item.online).length)

  function toggleOnline(collection, id) {
    const item = collection.find((entry) => entry.id === id)
    if (item) item.online = !item.online
  }

  function remove(collection, id) {
    const index = collection.findIndex((entry) => entry.id === id)
    if (index >= 0) collection.splice(index, 1)
  }

  return { services, education, dramas, orders, users, accounts, dashboard, onlineServices, toggleOnline, remove }
})
