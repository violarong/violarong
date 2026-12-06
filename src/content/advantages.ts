import type { Advantage } from './types.ts'

/** 来源：简历「个人优势」四小节，原文照搬，只补了展示用编号。 */
export const advantages: Advantage[] = [
  {
    index: '01',
    title: 'Agent / SDD',
    text: '基于 OpenCode 建设 Agent Harness，覆盖多会话编排、工具与 Skill 集成、状态治理及开发验证闭环。',
    tags: ['OpenCode', 'Agent Harness', 'MCP', 'Skill'],
  },
  {
    index: '02',
    title: '全栈与平台工程',
    text: '使用 TypeScript / Node.js 开发智能助手前端与服务端功能，完成工具接口对接、会话状态展示和对话交互。',
    tags: ['TypeScript', 'Node.js', 'SSE', '前后端联调'],
  },
  {
    index: '03',
    title: '低代码与研发自动化',
    text: '具备可视化 IDE、数据建模及代码生成经验，基于 JSX/TS 模板与 Parser/模板对称设计将应用配置转换为页面与业务逻辑。',
    tags: ['可视化 IDE', '代码生成', '数据建模', 'NASL'],
  },
  {
    index: '04',
    title: '组件体系',
    text: '持续建设 CloudUI / ui-libraries，覆盖复杂表格、虚拟滚动、元数据驱动配置及多端组件适配。',
    tags: ['CloudUI', '复杂表格', '虚拟滚动', '多端适配'],
  },
]
