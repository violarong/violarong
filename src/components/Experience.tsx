import { education, experiences } from '../content/experiences'
import { periodLabel } from '../lib/dates'

export function Experience() {
  // 任职记录按时间倒序排列，合并展示在网易的总任期。
  const first = experiences[experiences.length - 1]
  const latest = experiences[0]
  return (
    <div className="career" data-reveal>
      <h3 className="career__title">网易 ｜ {periodLabel(first.start, latest.end)}</h3>
      <ol>
        {experiences.map((item) => (
          <li className="career__row" key={item.company}>
            <strong>{item.company}</strong>
            <span>{item.role}</span>
            <span>{periodLabel(item.start, item.end)}</span>
          </li>
        ))}
      </ol>
    </div>
  )
}

export function Education() {
  return (
    <ol className="timeline">
      {education.map((item) => (
        <li className="timeline__item" key={item.school} data-reveal>
          <span className="timeline__period">{periodLabel(item.start, item.end)}</span>
          <div className="timeline__body">
            <h3 className="timeline__company">{item.school}</h3>
            <p className="timeline__role">{item.major} ｜ {item.degree}</p>
          </div>
        </li>
      ))}
    </ol>
  )
}
