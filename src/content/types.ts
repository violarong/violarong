/**
 * 简历站点的内容模型。
 * 所有文案均来自本机维护的「技术型简历」Markdown 源文件，
 * 这里只做结构化搬运与断句，不新增事实、不夸大数字。
 */

/** 一条经历/要点，对应简历里的 `- **小标题**：正文` */
export interface Bullet {
  /** 简历原文里加粗的小标题，可省略 */
  label?: string
  text: string
}

/** 首屏档案卡里的一行事实 */
export interface Fact {
  label: string
  value: string
}

export interface Advantage {
  /** 展示用的两位编号 */
  index: string
  title: string
  text: string
  tags: string[]
}

export interface Experience {
  company: string
  role: string
  /** 起始年月 `YYYY-MM` */
  start: string
  /** 结束年月 `YYYY-MM`；null 表示「至今」 */
  end: string | null
  /** 一句话职责概述 */
  scope: string
  bullets: Bullet[]
}

export interface Project {
  id: string
  /** 简历里的项目名称 */
  name: string
  role: string
  /** 展示用时间文案，简历原文写法不统一，保持原样 */
  period: string
  stack: string[]
  /** 卡片上的一句话摘要（由简历原文压缩，不新增事实） */
  brief: string
  /** 抽屉里的完整定位句；简历原文没有定位句的项目留空 */
  tagline?: string
  /** 展开后的细节列表 */
  details: Bullet[]
}

export interface SkillGroup {
  title: string
  /** 该组的一句话说明 */
  note?: string
  items: string[]
}

export interface Profile {
  name: string
  handle: string
  role: string
  /** 求职方向 */
  openTo: string
  /** 首屏一句话 */
  headline: string
  /** 个人简介原文 */
  summary: string
  email: string
  /** 简历里电话为「待补充」，填上后会自动出现在联系方式区 */
  phone?: string
  location: string
  github: string
  /** 当前任职，展示在首屏档案卡 */
  current: string
  /** 简历「其他」小节 */
  others: string[]
  /** 总年限的起始年月 `YYYY-MM`，用于按访问当天动态计算 */
  careerStart: string
}
