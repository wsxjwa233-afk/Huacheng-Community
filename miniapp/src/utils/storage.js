export function load(key, fallback) {
  try {
    const v = uni.getStorageSync(key)
    return v || fallback
  } catch (e) {
    return fallback
  }
}

export function save(key, value) {
  try {
    uni.setStorageSync(key, value)
  } catch (e) {
    /* ignore */
  }
}
