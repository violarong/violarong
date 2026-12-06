import type { Profile } from './types.ts'

/**
 * 事实来源：本机维护的「技术型简历」Markdown 源文件
 *
 * 简历里「姓名、电话、邮箱」和「教育背景」两处仍是【待补充】。
 * 姓名与邮箱按本人账号信息补齐，邮箱与简历源文件保持一致。
 * 电话属于个人隐私，**站点任何地方都不渲染**（内容模型里也没有这个字段）。
 * 教育背景在源简历里还没有内容，因此站内暂不设该区块——补齐后在这里加字段即可。
 */
export const profile: Profile = {
  name: '张晓容',
  handle: 'violarong',
  role: '资深全栈开发工程师',
  openTo: '软件开发工程师 / Agent 开发工程师',
  headline: '做 Agent 编排与执行环境，也做企业级前端与低代码平台。',
  summary:
    '14 年以上软件研发经验，长期从事企业级前端、低代码 IDE 与平台工程建设，现任资深全栈开发工程师。2026 年参与 CodeWave SDD 智能开发平台，重点从事 AI 编排与 Agent Harness 开发，具备智能助手前端、Node.js 服务端及研发工具集成经验。',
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
