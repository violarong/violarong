import type { SkillGroup } from './types.ts'

/**
 * 技能栈按主题分组，所有条目都来自简历正文里出现过的技术名词，
 * 不补充简历以外的事实。
 */
export const skillGroups: SkillGroup[] = [
  {
    title: 'Agent / AI 工程',
    note: '近阶段的重点方向',
    items: [
      'Agent Harness',
      'OpenCode',
      'MCP',
      'Skill',
      'SSE',
      'Playwright',
      '多会话编排',
      'Git Worktree',
      'Spec 驱动开发',
    ],
  },
  {
    title: '语言与运行时',
    items: ['TypeScript', 'JavaScript', 'Node.js', 'Koa', 'Express'],
  },
  {
    title: '前端框架与组件',
    items: [
      'Vue2',
      'Vue3',
      'CloudUI',
      'ui-libraries',
      'Vant',
      'Element UI/Plus',
      'Tiptap / ProseMirror',
      'Tapable',
      'Jest',
    ],
  },
  {
    title: '低代码与平台工程',
    items: [
      '可视化 IDE',
      '代码生成',
      'JSX/TS 模板',
      'Parser / 模板对称设计',
      'NASL',
      '数据建模',
      '流程插件',
      '动态表单',
    ],
  },
  {
    title: '工程与交付',
    items: ['Nginx', '多环境部署', '资产体系', '多主题', '打包与发布脚本', '回归测试'],
  },
]
