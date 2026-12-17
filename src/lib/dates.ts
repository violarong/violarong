/** 时间区间与时长计算：只依赖简历里的 `YYYY-MM`，不引入额外事实、不写死年份。 */

function parseYearMonth(value: string) {
  const [year, month] = value.split('-').map(Number)
  return { year, month }
}

function formatYearMonth(value: string) {
  return value.replace('-', '.')
}

/** `2023.02 — 至今` */
export function periodLabel(start: string, end: string | null) {
  return `${formatYearMonth(start)} — ${end ? formatYearMonth(end) : '至今'}`
}

/** 按自然月计算时长；「至今」以访问当天为终点，不需要手工维护。 */
export function durationLabel(start: string, end: string | null, now = new Date()) {
  const from = parseYearMonth(start)
  const to = end ? parseYearMonth(end) : { year: now.getFullYear(), month: now.getMonth() + 1 }
  const months = Math.max(0, (to.year - from.year) * 12 + (to.month - from.month))
  const years = Math.floor(months / 12)
  const rest = months % 12
  if (years === 0) return `${rest} 个月`
  return rest === 0 ? `${years} 年` : `${years} 年 ${rest} 个月`
}

/** 首屏「N 年研发经验」中的 N */
export function yearsSince(start: string, now = new Date()) {
  const { year, month } = parseYearMonth(start)
  return Math.max(0, now.getFullYear() - year - (now.getMonth() + 1 < month ? 1 : 0))
}
