/**
 * 两套视觉主题的唯一注册表。
 * 组件不写颜色，只读这里的 id / 名称；真正的令牌值在 src/styles/themes.css。
 */
export type ThemeId = 'ink' | 'navy'

export interface ThemeMeta {
  id: ThemeId
  /** 顶栏切换器上的短名 */
  label: string
  /** 一句话方向，用于 title 与无障碍描述 */
  hint: string
  /** 切换器上的双色示意（背景 + 强调色） */
  swatch: { bg: string; accent: string; text: string }
  colorScheme: 'light' | 'dark'
  /** 写进 <meta name="theme-color">，移动端地址栏跟着变 */
  themeColor: string
}

export const THEMES: ThemeMeta[] = [
  {
    id: 'ink',
    label: '冷白',
    hint: '冷白底 + 深墨蓝强调，偏工程文档的严谨感',
    swatch: { bg: '#f7f8f9', accent: '#1e3a5f', text: '#0f1317' },
    colorScheme: 'light',
    themeColor: '#f7f8f9',
  },
  {
    id: 'navy',
    label: '藏青',
    hint: '藏青深底 + 米白正文，低饱和暖色强调',
    swatch: { bg: '#0d1626', accent: '#d7a165', text: '#f2ede3' },
    colorScheme: 'dark',
    themeColor: '#0d1626',
  },
]

/** URL 里没带 theme、也没存过偏好时用这一版 */
export const DEFAULT_THEME: ThemeId = 'ink'

export const THEME_IDS = THEMES.map((theme) => theme.id)

export function isThemeId(value: string | null | undefined): value is ThemeId {
  return !!value && (THEME_IDS as string[]).includes(value)
}

export function themeById(id: ThemeId): ThemeMeta {
  return THEMES.find((theme) => theme.id === id) ?? THEMES[0]
}

export const THEME_STORAGE_KEY = 'violarong:theme'
