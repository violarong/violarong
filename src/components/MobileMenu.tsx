import { useEffect } from 'react'
import { NAV_SECTIONS } from '../content/nav'
import { profile } from '../content/profile'
import { useScrollLock } from '../hooks/useScrollLock'
import type { ThemeId } from '../theme/themes'
import { ThemeSwitch } from './ThemeSwitch'

interface MobileMenuProps {
  activeSection: string
  theme: ThemeId
  onThemeChange: (theme: ThemeId) => void
  onOpenPalette: () => void
  onClose: () => void
}

/**
 * 窄屏导航。挂在 topbar 之外（topbar 有 backdrop-filter，会成为 fixed 子元素的包含块），
 * 这样才能铺满视口、遮罩盖住正文。
 */
export function MobileMenu({
  activeSection,
  theme,
  onThemeChange,
  onOpenPalette,
  onClose,
}: MobileMenuProps) {
  useScrollLock(true)

  useEffect(() => {
    const handle = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handle)
    return () => window.removeEventListener('keydown', handle)
  }, [onClose])

  return (
    <>
      <div className="menu-backdrop" onClick={onClose} aria-hidden="true" />

      <nav className="menu" id="mobile-menu" aria-label="页面章节与操作">
        <ul className="menu__links">
          {NAV_SECTIONS.map((section) => (
            <li key={section.id}>
              <a
                href={`#${section.id}`}
                className={section.id === activeSection ? 'is-active' : undefined}
                onClick={onClose}
              >
                <span className="menu__link-label">{section.label}</span>
                <span className="menu__link-en">{section.en}</span>
              </a>
            </li>
          ))}
        </ul>

        <div className="menu__group">
          <p className="menu__group-title">配色</p>
          <ThemeSwitch theme={theme} onChange={onThemeChange} />
        </div>

        <div className="menu__actions">
          <button
            type="button"
            className="btn btn--primary"
            onClick={() => {
              onClose()
              onOpenPalette()
            }}
          >
            命令面板
          </button>
          <button type="button" className="btn" onClick={() => window.print()}>
            打印 / PDF
          </button>
          <a className="btn" href={profile.github} target="_blank" rel="noreferrer noopener">
            GitHub
            <span aria-hidden="true">↗</span>
          </a>
        </div>
      </nav>
    </>
  )
}
