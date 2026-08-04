/**
 * 数字格式化（设计稿中的 "▶ 1.2万"、"❤️ 4,390" 样式）
 */
export function formatCount(n) {
  if (n >= 10000) {
    const v = n / 10000
    return (Math.round(v * 10) / 10) + '万'
  }
  return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ',')
}

const WEEK = ['周日', '周一', '周二', '周三', '周四', '周五', '周六']

export function pad(n) {
  return n < 10 ? '0' + n : '' + n
}

/** '2026-08-10' → '2026年8月10日（周一）' */
export function formatDateText(dateStr) {
  if (!dateStr) return ''
  const d = new Date(dateStr.replace(/-/g, '/'))
  return (
    d.getFullYear() + '年' + (d.getMonth() + 1) + '月' + d.getDate() + '日（' + WEEK[d.getDay()] + '）'
  )
}

export function todayStr() {
  const t = new Date()
  return t.getFullYear() + '-' + pad(t.getMonth() + 1) + '-' + pad(t.getDate())
}
