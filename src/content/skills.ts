import type { SkillGroup } from './types.ts'

export const skillGroups: SkillGroup[] = [
  {
    title: 'AI Agent 工程',
    items: ['OpenCode', 'Agent Harness', 'SDD', 'MCP', 'Skill', '工具调用', 'Handoff', 'Git Worktree'],
  },
  {
    title: '前端开发',
    items: ['JavaScript', 'TypeScript', 'Vue 2', 'Vue 3', 'Tiptap', 'ProseMirror'],
  },
  {
    title: '服务端开发',
    items: ['Node.js', 'Koa', 'Express', 'SSE', 'Socket.IO'],
  },
  {
    title: '组件与交互',
    items: ['CloudUI', 'Element Plus', 'Vant', '组件设计', '虚拟滚动', '渲染优化'],
  },
  {
    title: '低代码与研发工具',
    items: ['可视化 IDE', '数据建模', 'NASL', 'JSX / TS Parser', '代码生成', 'Tapable'],
  },
  {
    title: '工程化与交付',
    items: ['Webpack', 'Vite', 'Jest', 'Playwright', 'npm', 'Nginx', '自动化脚本', '多环境部署'],
  },
]
