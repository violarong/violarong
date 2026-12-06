import { useCallback, useEffect, useState } from 'react'
import {
  DEFAULT_THEME,
  THEME_STORAGE_KEY,
  isThemeId,
  themeById,
  type ThemeId,
} from '../theme/themes'

/**
 * 主题解析顺序：URL 的 ?theme= → localStorage 里上次选的 → 默认主题。
 * 首屏由 index.html 里的内联脚本先落一次，避免闪一帧默认色。
 *
 * 旧链接（?theme=paper 之类已下线的主题）会走到 DEFAULT_THEME，
 * 生效后 useTheme 的 effect 会把 URL 与 localStorage 一起改写回当前主题。
 */
function readInitialTheme(): ThemeId {
  if (typeof window === 'undefined') return DEFAULT_THEME

  const fromUrl = new URL(window.location.href).searchParams.get('theme')
  if (isThemeId(fromUrl)) return fromUrl

  let stored: string | null = null
  try {
    stored = window.localStorage.getItem(THEME_STORAGE_KEY)
  } catch {
    // 隐私模式下 localStorage 会抛错，忽略即可
  }

  if (isThemeId(stored)) return stored

  // 存的是已删除的主题：直接清掉，别留给下次
  if (stored) {
    try {
      window.localStorage.removeItem(THEME_STORAGE_KEY)
    } catch {
      // 清不掉也不影响本次回落
    }
  }

  return DEFAULT_THEME
}

export function useTheme() {
  const [theme, setThemeState] = useState<ThemeId>(readInitialTheme)

  useEffect(() => {
    const meta = themeById(theme)
    const root = document.documentElement

    root.dataset.theme = theme
    root.style.colorScheme = meta.colorScheme

    const themeColor = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]')
    if (themeColor) themeColor.content = meta.themeColor

    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme)
    } catch {
      // 存不了就算了，不影响切换
    }

    // 让当前主题可以被复制成链接分享，但不新增历史记录
    const url = new URL(window.location.href)
    if (url.searchParams.get('theme') !== theme) {
      url.searchParams.set('theme', theme)
      window.history.replaceState(null, '', url)
    }
  }, [theme])

  const setTheme = useCallback((next: ThemeId) => {
    setThemeState(next)
  }, [])

  return { theme, setTheme }
}
