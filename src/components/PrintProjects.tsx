import { projects } from '../content/projects'

/**
 * 只在打印 / 导出 PDF 时出现的项目全量详情。
 * 屏幕上的详情在抽屉里（默认不挂载），打印只能输出真实存在的 DOM，
 * 所以这里用同一份内容数据渲染一份打印版，保证 PDF 里项目细节是完整的。
 */
export function PrintProjects() {
  return (
    <div className="print-only print-projects" aria-hidden="true">
      <p className="print-projects__note">{projects.length} 个项目 · 完整详情</p>

      {projects.map((project, index) => (
        <article className="print-project" key={project.id}>
          <header className="print-project__head">
            <p className="print-project__kicker">
              项目 {String(index + 1).padStart(2, '0')} / {project.period}
            </p>
            <h3 className="print-project__title">{project.name}</h3>
            <p className="print-project__role">{project.role}</p>
            {project.tagline ? <p className="print-project__lead">{project.tagline}</p> : null}
            <p className="print-project__stack">{project.stack.join(' · ')}</p>
          </header>

          <ul className="bullets print-project__body">
            {project.details.map((detail) => (
              <li key={detail.text}>
                {detail.label ? <strong>{detail.label}</strong> : null}
                {detail.label ? '：' : ''}
                {detail.text}
              </li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  )
}
