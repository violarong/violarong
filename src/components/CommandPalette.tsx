import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import type { KeyboardEvent } from 'react'
import { NAV_SECTIONS } from '../content/nav'
import { profile } from '../content/profile'
import { projects } from '../content/projects'
import { copyText } from '../lib/clipboard'
import { useScrollLock } from '../hooks/useScrollLock'

interface CommandPaletteProps {
  onClose: () => void
  onOpenProject: (id: string) => void
  onGoToSection: (id: string) => void
  onNotify: (message: string) => void
}

type CommandKind = '章节' | '项目' | '操作'

interface Command {
  id: string
  kind: CommandKind
  label: string
  hint: string
  /** 参与搜索的附加关键词 */
  keywords: string
  run: () => void
}

export function CommandPalette({
  onClose,
  onOpenProject,
  onGoToSection,
  onNotify,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('')
  const [activeIndex, setActiveIndex] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)
  const listRef = useRef<HTMLUListElement>(null)

  useScrollLock(true)

  const copyEmail = useCallback(async () => {
    const ok = await copyText(profile.email)
    onNotify(ok ? `已复制 ${profile.email}` : '复制失败，请手动选择邮箱')
    onClose()
  }, [onClose, onNotify])

  const commands = useMemo<Command[]>(() => {
    const sectionCommands: Command[] = NAV_SECTIONS.map((section) => ({
      id: `nav-${section.id}`,
      kind: '章节',
      label: section.label,
      hint: section.en,
      keywords: `${section.en} section 章节 跳转`,
      run: () => {
        onClose()
        onGoToSection(section.id)
      },
    }))

    const projectCommands: Command[] = projects.map((project) => ({
      id: `project-${project.id}`,
      kind: '项目',
      label: project.name,
      hint: '打开详情',
      keywords: [project.role, project.brief, project.period, ...project.stack].join(' '),
      run: () => {
        onClose()
        onOpenProject(project.id)
      },
    }))

    const actionCommands: Command[] = [
      {
        id: 'copy-email',
        kind: '操作',
        label: '复制邮箱',
        hint: profile.email,
        keywords: 'email mail 邮箱 复制 contact',
        run: () => {
          void copyEmail()
        },
      },
      {
        id: 'mail-to',
        kind: '操作',
        label: '写邮件',
        hint: profile.email,
        keywords: 'email mail 邮箱 联系',
        run: () => {
          onClose()
          window.location.href = `mailto:${profile.email}`
        },
      },
      {
        id: 'github',
        kind: '操作',
        label: '打开 GitHub',
        hint: `github.com/${profile.handle}`,
        keywords: 'github 代码 开源',
        run: () => {
          onClose()
          window.open(profile.github, '_blank', 'noopener,noreferrer')
        },
      },
      {
        id: 'print',
        kind: '操作',
        label: '打印 / 导出 PDF',
        hint: 'A4',
        keywords: 'print pdf 打印 导出 简历',
        run: () => {
          onClose()
          window.print()
        },
      },
    ]

    return [...sectionCommands, ...projectCommands, ...actionCommands]
  }, [copyEmail, onClose, onGoToSection, onOpenProject])

  const filtered = useMemo(() => {
    const keyword = query.trim().toLowerCase()
    if (!keyword) return commands
    return commands.filter((command) =>
      `${command.label} ${command.hint} ${command.keywords}`.toLowerCase().includes(keyword),
    )
  }, [commands, query])

  useEffect(() => {
    setActiveIndex(0)
  }, [query])

  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  // 用键盘移动时把当前项滚进可视区
  useEffect(() => {
    const node = listRef.current?.children[activeIndex] as HTMLElement | undefined
    node?.scrollIntoView({ block: 'nearest' })
  }, [activeIndex])

  const run = (command: Command | undefined) => {
    command?.run()
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    // 中文输入法组字过程中不抢方向键与回车
    if (event.nativeEvent.isComposing) return

    const total = filtered.length

    if (event.key === 'ArrowDown') {
      event.preventDefault()
      setActiveIndex((index) => (total ? (index + 1) % total : 0))
    } else if (event.key === 'ArrowUp') {
      event.preventDefault()
      setActiveIndex((index) => (total ? (index - 1 + total) % total : 0))
    } else if (event.key === 'Enter') {
      event.preventDefault()
      run(filtered[activeIndex])
    } else if (event.key === 'Escape') {
      event.preventDefault()
      onClose()
    } else if (event.key === 'Tab') {
      // 面板里只有输入框一个焦点目标，Tab 不该把焦点带到背后
      event.preventDefault()
    }
  }

  return (
    <div
      className="palette-layer"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div className="palette" role="dialog" aria-modal="true" aria-label="命令面板">
        <div className="palette__bar">
          <span className="palette__prompt" aria-hidden="true">
            ⌘K
          </span>
          <input
            ref={inputRef}
            className="palette__input"
            type="text"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="搜索：章节 / 项目 / 邮箱"
            aria-label="搜索命令"
            spellCheck={false}
            autoComplete="off"
          />
          <kbd className="palette__esc">Esc</kbd>
        </div>

        <ul className="palette__list" ref={listRef}>
          {filtered.length === 0 ? (
            <li className="palette__empty">没有匹配项，试试「项目」「邮箱」「GitHub」</li>
          ) : (
            filtered.map((command, index) => (
              <li key={command.id}>
                <button
                  type="button"
                  tabIndex={-1}
                  className={`palette__item${index === activeIndex ? ' is-active' : ''}`}
                  onMouseMove={() => setActiveIndex(index)}
                  onClick={() => run(command)}
                >
                  <span className="palette__kind">{command.kind}</span>
                  <span className="palette__label">{command.label}</span>
                  <span className="palette__hint">{command.hint}</span>
                </button>
              </li>
            ))
          )}
        </ul>

        <div className="palette__foot" aria-hidden="true">
          <span>
            <kbd>↑</kbd>
            <kbd>↓</kbd> 选择
          </span>
          <span>
            <kbd>↵</kbd> 执行
          </span>
          <span>
            <kbd>Esc</kbd> 关闭
          </span>
        </div>
      </div>
    </div>
  )
}
