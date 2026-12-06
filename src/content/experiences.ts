import type { Experience } from './types.ts'

/** 来源：简历「工作经历」两段，正文照搬。时间区间与时长由 lib/dates.ts 计算，不写死。 */
export const experiences: Experience[] = [
  {
    company: '杭州网易智企科技有限公司',
    role: '资深全栈开发工程师',
    start: '2023-02',
    end: null,
    scope: 'CodeWave SDD 智能开发平台与 CodeWave 低代码平台的 Agent 编排、可视化 IDE 及组件体系建设。',
    bullets: [
      {
        label: 'CodeWave SDD',
        text: '参与规范驱动的智能开发平台，承担 Agent 编排与运行时、多会话协作、工具集成及验证反馈能力建设。',
      },
      {
        label: 'CodeWave / 组件体系',
        text: '参与可视化 IDE、代码生成及资产体系建设，持续负责 CloudUI / ui-libraries 核心组件与平台集成。',
      },
    ],
  },
  {
    company: '杭州网易杭州研究院',
    role: '资深前端开发工程师',
    start: '2012-04',
    end: '2023-02',
    scope: '低代码平台前端、CloudUI 组件库，以及云资源管理与接口管理平台研发。',
    bullets: [
      {
        label: '低代码 / 组件库',
        text: '参与低代码平台前端能力建设，覆盖实体与流程相关功能研发，建设 CloudUI 组件能力，为后续可视化搭建与应用开发打基础。',
      },
      {
        label: '云平台 / NEI',
        text: '承担云资源管理及接口管理平台研发，负责过框架搭建、任务协调和多环境交付。',
      },
    ],
  },
]
