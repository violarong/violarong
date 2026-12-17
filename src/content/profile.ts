import type { Profile } from './types.ts'

/** 公开档案只保留邮箱和 GitHub，不收录手机等私人联系方式。 */
export const profile: Profile = {
  name: '张晓容',
  handle: 'violarong',
  role: '资深全栈开发工程师',
  headline: '从企业级前端、可视化开发工具，到 AI Agent 工程。',
  summary:
    '现任网易资深全栈开发工程师，长期从事企业级前端、组件库及可视化开发工具研发。2026 年参与 CodeWave SDD 智能开发平台，主要负责 Agent 编排与运行时相关开发，以及智能助手的前后端功能。',
  email: 'xiaorong_hz@163.com',
  location: '杭州',
  github: 'https://github.com/violarong',
  current: '网易智企 · 资深全栈开发工程师',
  careerStart: '2012-04',
  others: [
    '参与前端微专业课程录制、社招 / 校招面试与候选人筛选，担任实习生及新员工导师。',
    '撰写技术文章与方案文档，沉淀开发规范和项目经验。',
  ],
}
