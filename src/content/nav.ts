/** 页面章节：顶部导航、滚动高亮、页脚目录共用同一份定义。 */
export const NAV_SECTIONS = [
  { id: 'advantages', label: '优势', en: 'STRENGTHS' },
  { id: 'experience', label: '经历', en: 'EXPERIENCE' },
  { id: 'projects', label: '项目', en: 'PROJECTS' },
  { id: 'skills', label: '技能', en: 'SKILLS' },
  { id: 'education', label: '教育', en: 'EDUCATION' },
  { id: 'contact', label: '联系', en: 'CONTACT' },
] as const

export const SECTION_IDS = NAV_SECTIONS.map((section) => section.id) as unknown as string[]

export function sectionLabel(id: string) {
  return NAV_SECTIONS.find((section) => section.id === id)?.label ?? '概览'
}
