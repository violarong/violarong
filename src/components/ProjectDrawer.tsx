import { useEffect, useRef, useState } from 'react'
import type { KeyboardEvent } from 'react'
import { projects } from '../content/projects'
import type { Project } from '../content/types'

interface ProjectDrawerProps {
  project: Project | null
  onClose: () => void
  onOpenProject: (id: string) => void
}

/** 退场动画时长，与 overlay.css 里的 .drawer 过渡一致 */
const EXIT_MS = 260

export function ProjectDrawer({ project, onClose, onOpenProject }: ProjectDrawerProps) {
  const [mounted, setMounted] = useState(Boolean(project))
  const [open, setOpen] = useState(false)
  const [display, setDisplay] = useState<Project | null>(project)
  const panelRef = useRef<HTMLDivElement>(null)
  const scrollRef = useRef<HTMLDivElement>(null)
  const restoreFocusRef = useRef<HTMLElement | null>(null)

  // 打开：先挂载再下一帧加 is-open，让 CSS 过渡有起点；关闭：播完退场再卸载
  useEffect(() => {
    if (project) {
      setDisplay(project)
      setMounted(true)
      const frame = window.requestAnimationFrame(() => setOpen(true))
      return () => window.cancelAnimationFrame(frame)
    }

    setOpen(false)
    const timer = window.setTimeout(() => {
      setMounted(false)
      setDisplay(null)
    }, EXIT_MS)
    return () => window.clearTimeout(timer)
  }, [project])

  // 在项目之间切换时回到顶部
  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0 })
  }, [display?.id])

  // 打开时记住触发元素并把焦点移进面板，关闭后还回去
  useEffect(() => {
    if (!project) return
    restoreFocusRef.current = document.activeElement as HTMLElement | null
    const timer = window.setTimeout(() => panelRef.current?.focus(), 60)
    return () => {
      window.clearTimeout(timer)
      restoreFocusRef.current?.focus?.()
    }
  }, [project])

  if (!mounted || !display) return null

  const index = projects.findIndex((item) => item.id === display.id)
  const previous = index > 0 ? projects[index - 1] : null
  const next = index >= 0 && index < projects.length - 1 ? projects[index + 1] : null

  /** 面板内的 Tab 循环，避免焦点跑到背后的页面上 */
  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== 'Tab') return
    const panel = panelRef.current
    if (!panel) return

    const focusables = Array.from(
      panel.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'),
    )
    if (focusables.length === 0) return

    const first = focusables[0]
    const last = focusables[focusables.length - 1]
    const active = document.activeElement
    const outside = !panel.contains(active) || active === panel

    if (outside || (event.shiftKey && active === first)) {
      event.preventDefault()
      last.focus()
    } else if (!event.shiftKey && active === last) {
      event.preventDefault()
      first.focus()
    }
  }

  return (
    <>
      <div
        className={`drawer-backdrop${open ? ' is-open' : ''}`}
        onClick={onClose}
        aria-hidden="true"
      />

      <div
        className={`drawer${open ? ' is-open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="drawer-title"
        tabIndex={-1}
        ref={panelRef}
        onKeyDown={handleKeyDown}
      >
        <header className="drawer__bar">
          <p className="drawer__kicker">
            <span className="drawer__kicker-index">
              项目 {String(index + 1).padStart(2, '0')}
            </span>
            <span className="drawer__kicker-sep" aria-hidden="true">
              /
            </span>
            <span>{display.period}</span>
          </p>
          <button
            type="button"
            className="drawer__close"
            onClick={onClose}
            aria-label="关闭项目详情"
          >
            <span aria-hidden="true">✕</span>
            <kbd>Esc</kbd>
          </button>
        </header>

        <div className="drawer__scroll" ref={scrollRef}>
          <h2 className="drawer__title" id="drawer-title">
            {display.name}
          </h2>
          <p className="drawer__role">{display.role}</p>

          {display.tagline ? <p className="drawer__lead">{display.tagline}</p> : null}

          <dl className="drawer__meta">
            <div>
              <dt>时间</dt>
              <dd>{display.period}</dd>
            </div>
            <div>
              <dt>技术栈</dt>
              <dd>
                <ul className="chips">
                  {display.stack.map((tech) => (
                    <li className="chip chip--tech" key={tech}>
                      {tech}
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          </dl>

          <section className="drawer__section" aria-labelledby="drawer-details">
            <h3 className="drawer__section-title" id="drawer-details">
              做了什么
            </h3>
            <ul className="bullets">
              {display.details.map((detail) => (
                <li key={detail.text}>
                  {detail.label ? <strong>{detail.label}</strong> : null}
                  {detail.label ? '：' : ''}
                  {detail.text}
                </li>
              ))}
            </ul>
          </section>

          <nav className="drawer__nav" aria-label="在项目之间切换">
            {previous ? (
              <button
                type="button"
                className="drawer__nav-item"
                onClick={() => onOpenProject(previous.id)}
              >
                <span className="drawer__nav-label">← 上一个</span>
                <span className="drawer__nav-name">{previous.name}</span>
              </button>
            ) : (
              <span />
            )}
            {next ? (
              <button
                type="button"
                className="drawer__nav-item drawer__nav-item--next"
                onClick={() => onOpenProject(next.id)}
              >
                <span className="drawer__nav-label">下一个 →</span>
                <span className="drawer__nav-name">{next.name}</span>
              </button>
            ) : null}
          </nav>
        </div>
      </div>
    </>
  )
}
