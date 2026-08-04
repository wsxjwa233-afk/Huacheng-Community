/**
 * ht-icon 补充图标名称清单（与 components/ht-icon.vue 内部注册表保持一致）
 * 页面中判断图标该用 ht-icon 还是 uni-icons
 */
export const CUSTOM_ICON_NAMES = [
  'book',
  'play',
  'clock',
  'share',
  'file-text',
  'shield',
  'wifi',
  'inbox',
  'pause',
  'fullscreen',
  'aim',
  'graduation-cap',
  'washing-machine',
  'cooking-pot',
  'shirt',
  'package'
]

export function isCustomIcon(name) {
  return CUSTOM_ICON_NAMES.indexOf(name) > -1
}
