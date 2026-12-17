import type { Advantage } from './types.ts'

export const advantages: Advantage[] = [
  {
    index: '01',
    title: 'AI Agent 工程',
    text: '基于 OpenCode 扩展 Agent Harness，主导多会话并行开发、工作区恢复和合入校验，参与对话路由与通道交接改造。',
    tags: ['OpenCode', 'Agent Harness', 'SDD', 'Git Worktree'],
  },
  {
    index: '02',
    title: 'MCP 与工具开发',
    text: '通过 MCP 和插件接入 SQL 执行、应用发布和运行时诊断，用 Skill 组织发布、登录和浏览器验证流程。',
    tags: ['MCP', 'Skill', 'Playwright', '工具调用'],
  },
  {
    index: '03',
    title: '全栈开发与智能交互',
    text: '主导智能助手的输入和会话交互，用 Node.js 对接工具和诊断服务，让用户切换会话后仍能跟踪任务进度。',
    tags: ['TypeScript', 'Node.js', 'SSE', 'Socket.IO'],
  },
  {
    index: '04',
    title: '可视化 IDE 与代码生成',
    text: '参与低代码平台的页面编辑、数据建模和 PC / H5 多端适配，编写解析器与模板，让开发者从数据模型直接生成页面和业务逻辑。',
    tags: ['可视化 IDE', 'JSX / TS Parser', '数据建模', '代码生成'],
  },
  {
    index: '05',
    title: '组件体系与复杂交互',
    text: '长期开发和维护 CloudUI 的布局、表单和数据展示组件，参与 Element Plus、Vant 二次开发，熟悉复杂表格的交互设计与渲染优化。',
    tags: ['Vue', 'CloudUI', '组件设计', '虚拟滚动'],
  },
  {
    index: '06',
    title: '工程化与项目管理',
    text: '参与 Webpack、Vite 构建配置，维护组件库发布和多环境部署。担任过项目及模块负责人，负责需求评审、任务分配和版本交付。',
    tags: ['Webpack', 'Vite', '自动化工具', '项目交付'],
  },
]
