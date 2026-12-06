import { profile } from './profile.ts'

/** 与内容无关的站点静态元数据 */
const SITE = {
  lang: 'zh-CN',
  themeColor: '#f7f4ed',
  colorScheme: 'light',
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
  return {
    ...SITE,
    title: `${profile.name} · ${profile.role}（${profile.openTo}）`,
    description: `${profile.name}：${profile.role}，${profile.openTo}。${profile.summary}`,
    author: profile.name,
  } as const
}
