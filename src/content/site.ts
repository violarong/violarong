import { profile } from './profile.ts'
import { DEFAULT_THEME, themeById } from '../theme/themes.ts'

/** 与内容无关的站点静态元数据 */
const SITE = {
  lang: 'zh-CN',
  ogType: 'website',
  keywords: [
    '张晓容',
    'violarong',
    '简历',
    '资深全栈开发工程师',
    'Agent 开发',
    'Agent Harness',
    '低代码平台',
    '前端开发',
    'TypeScript',
    'Node.js',
  ],
} as const

/** title / description / OG 全部从 profile 派生，改文案只改 profile.ts。 */
export function buildSiteMeta() {
  const theme = themeById(DEFAULT_THEME)

  return {
    ...SITE,
    themeColor: theme.themeColor,
    colorScheme: theme.colorScheme,
    title: `${profile.name} · ${profile.role}（${profile.openTo}）`,
    description: `${profile.name}：${profile.role}，${profile.openTo}。${profile.summary}`,
    author: profile.name,
  } as const
}
