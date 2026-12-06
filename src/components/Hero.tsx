import { profile } from '../content/profile'
import type { Fact } from '../content/types'
import { yearsSince } from '../lib/dates'

const facts: Fact[] = [
  { label: '现在', value: profile.current },
  { label: '求职方向', value: profile.openTo },
  { label: '研发经验', value: `${yearsSince(profile.careerStart)} 年以上` },
  { label: '所在地', value: profile.location },
]

interface HeroProps {
  onOpenPalette: () => void
}

export function Hero({ onOpenPalette }: HeroProps) {
  return (
    <section className="hero" id="top">
      <div className="hero__grid">
        <div className="hero__main">
          <p className="hero__eyebrow">
            <span className="hero__eyebrow-dot" aria-hidden="true" />
            在职 · 开放机会
            <span className="hero__eyebrow-sep" aria-hidden="true">
              /
            </span>
            {profile.location}
          </p>

          <h1 className="hero__name">{profile.name}</h1>

          <p className="hero__role">
            <strong>{profile.role}</strong>
            <span aria-hidden="true">/</span>
            {profile.headline}
          </p>

          <p className="hero__summary">{profile.summary}</p>

          <div className="hero__actions">
            <a className="btn btn--primary" href={`mailto:${profile.email}`}>
              写封邮件
              <span aria-hidden="true">↗</span>
            </a>
            <a className="btn" href="#projects">
              看项目
              <span aria-hidden="true">↓</span>
            </a>
            <button type="button" className="btn btn--plain" onClick={onOpenPalette}>
              命令面板
              <kbd>⌘K</kbd>
            </button>
          </div>
        </div>

        <aside className="facts" aria-label="个人档案">
          <h2 className="facts__title">档案</h2>
          <dl>
            {facts.map((fact) => (
              <div className="facts__row" key={fact.label}>
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
          <p className="facts__foot">
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
          </p>
        </aside>
      </div>
    </section>
  )
}
