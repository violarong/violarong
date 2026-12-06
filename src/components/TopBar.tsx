import { NAV_SECTIONS } from '../content/nav'
import { profile } from '../content/profile'
import type { ThemeId } from '../theme/themes'
import { ThemeSwitch } from './ThemeSwitch'

interface TopBarProps {
  activeSection: string
  progress: number
  theme: ThemeId
  menuOpen: boolean
  onThemeChange: (theme: ThemeId) => void
  onOpenPalette: () => void
  onToggleMenu: () => void
}

export function TopBar({
  activeSection,
  progress,
  theme,
  menuOpen,
  onThemeChange,
  onOpenPalette,
  onToggleMenu,
}: TopBarProps) {
  return (
    <header className="topbar">
      <div className="topbar__inner">
        <a className="topbar__brand" href="#top" aria-label="回到页面顶部">
          <span className="topbar__mark" aria-hidden="true">
            Z
          </span>
          <span className="topbar__id">
            <span className="topbar__name">{profile.name}</span>
            <span className="topbar__role">{profile.role}</span>
          </span>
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

        <div className="topbar__actions">
          <ThemeSwitch theme={theme} onChange={onThemeChange} />

          <button
            type="button"
            className="topbar__kbd"
            onClick={onOpenPalette}
            aria-label="打开命令面板"
          >
            <kbd>⌘K</kbd>
            <span>命令</span>
          </button>

          <button type="button" className="topbar__print" onClick={() => window.print()}>
            打印 / PDF
          </button>

          <button
            type="button"
            className="topbar__menu-btn"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? '关闭菜单' : '打开菜单'}
            onClick={onToggleMenu}
          >
            <span className={`topbar__burger${menuOpen ? ' is-open' : ''}`} aria-hidden="true">
              <i />
              <i />
            </span>
          </button>
        </div>
      </div>

      <div className="topbar__progress" aria-hidden="true">
        <span style={{ transform: `scaleX(${progress})` }} />
      </div>
    </header>
  )
}
