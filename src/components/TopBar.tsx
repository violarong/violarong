import { NAV_SECTIONS } from '../content/nav'
import { profile } from '../content/profile'
import { ThemeSwitch } from './ThemeSwitch'
import type { ThemeId } from '../theme/themes'

interface TopBarProps {
  activeSection: string
  progress: number
  theme: ThemeId
  onThemeChange: (theme: ThemeId) => void
}

export function TopBar({ activeSection, progress, theme, onThemeChange }: TopBarProps) {
  return (
    <header className="topbar">
      <div className="topbar__inner">
        <a className="topbar__brand" href="#top">
          <span className="topbar__mark" aria-hidden="true">
            Z
          </span>
          <span className="topbar__name">{profile.name}</span>
          <span className="topbar__role">{profile.role}</span>
        </a>

        <nav className="topbar__nav" aria-label="页面章节">
          <ul>
            {NAV_SECTIONS.map((section) => (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  className={section.id === activeSection ? 'is-active' : undefined}
                  aria-current={section.id === activeSection ? 'true' : undefined}
                >
                  {section.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <ThemeSwitch theme={theme} onChange={onThemeChange} />

        <button type="button" className="topbar__print" onClick={() => window.print()}>
          打印 / PDF
        </button>
      </div>
      <div className="topbar__progress" aria-hidden="true">
        <span style={{ transform: `scaleX(${progress})` }} />
      </div>
    </header>
  )
}
