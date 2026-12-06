import { sectionLabel } from '../content/nav'

interface StatusBarProps {
  activeSection: string
  projectCount: number
}

/** 底部状态栏：只报当前章节与快捷键，不承载内容。窄屏隐藏。 */
export function StatusBar({ activeSection, projectCount }: StatusBarProps) {
  return (
    <div className="statusbar">
      <div className="statusbar__inner">
        <p className="statusbar__left">
          <span className="statusbar__dot" aria-hidden="true" />
          <span className="statusbar__current">{sectionLabel(activeSection)}</span>
          <span className="statusbar__sep" aria-hidden="true">
            /
          </span>
          <span className="statusbar__muted">{projectCount} 个项目</span>
        </p>

        <p className="statusbar__right">
          <span>
            <kbd>⌘K</kbd> 命令
          </span>
          <span className="statusbar__sep" aria-hidden="true">
            ·
          </span>
          <span>
            <kbd>1</kbd>–<kbd>{projectCount}</kbd> 项目
          </span>
          <span className="statusbar__sep" aria-hidden="true">
            ·
          </span>
          <span>
            <kbd>Esc</kbd> 关闭
          </span>
        </p>
      </div>
    </div>
  )
}
