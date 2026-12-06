import { experiences } from '../content/experiences'
import { durationLabel, periodLabel } from '../lib/dates'

export function Experience() {
  return (
    <ol className="timeline">
      {experiences.map((item) => (
        <li className="timeline__item" key={item.company} data-reveal>
          <div className="timeline__meta">
            <span className="timeline__period">{periodLabel(item.start, item.end)}</span>
            <span className="timeline__duration">{durationLabel(item.start, item.end)}</span>
          </div>

          <div className="timeline__body">
            <h3 className="timeline__company">{item.company}</h3>
            <p className="timeline__role">{item.role}</p>
            <p className="timeline__scope">{item.scope}</p>
            <ul className="bullets">
              {item.bullets.map((bullet) => (
                <li key={bullet.text}>
                  {bullet.label ? <strong>{bullet.label}</strong> : null}
                  {bullet.label ? '：' : ''}
                  {bullet.text}
                </li>
              ))}
            </ul>
          </div>
        </li>
      ))}
    </ol>
  )
}
