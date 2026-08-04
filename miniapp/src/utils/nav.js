/**
 * 自定义导航栏工具（与 ht-nav-bar 组件配套）
 * 设计规范 §2.1：导航栏固定高度 44px + 动态状态栏高度
 */
export function getSystemInfo() {
  try {
    return uni.getSystemInfoSync()
  } catch (e) {
    return { statusBarHeight: 0, windowWidth: 375 }
  }
}

export function getStatusBarHeight() {
  return getSystemInfo().statusBarHeight || 0
}

export function getNavBarHeight() {
  return 44 + getStatusBarHeight()
}

/**
 * 微信端：右侧内容需避开右上角胶囊按钮
 * H5 端：无胶囊，固定 16px 右侧间距
 */
export function getRightSafeGap() {
  // #ifdef MP-WEIXIN
  try {
    const menu = uni.getMenuButtonBoundingClientRect()
    const { windowWidth } = getSystemInfo()
    return Math.max(16, windowWidth - menu.right + 8)
  } catch (e) {
    return 16
  }
  // #endif
  // #ifndef MP-WEIXIN
  return 16
  // #endif
}
