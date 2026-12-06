import { useCallback, useState } from 'react'
import { projects } from '../content/projects'

export function Projects() {
  const [openIds, setOpenIds] = useState<string[]>([projects[0].id])
  const allOpen = openIds.length === projects.length

  const toggle = useCallback((id: string) => {
    setOpenIds((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
    )
  }, [])

  return (
    <>
      <div className="projects__toolbar" data-reveal>
        <p className="projects__hint">
          {projects.length} 个项目 · 默认展开第一个，其余点击标题查看细节
        </p>
        <button
          type="button"
          className="linkbtn"
          onClick={() => setOpenIds(allOpen ? [] : projects.map((project) => project.id))}
        >
          {allOpen ? '全部收起' : '全部展开'}
        </button>
      </div>

      <div className="projects">
        {projects.map((project, index) => {
          const open = openIds.includes(project.id)
          const bodyId = `project-body-${project.id}`

          return (
            <article
              className={`project${open ? ' is-open' : ''}`}
              key={project.id}
              data-reveal
            >
              <h3 className="project__heading">
                <button
                  type="button"
                  className="project__head"
                  aria-expanded={open}
                  aria-controls={bodyId}
                  onClick={() => toggle(project.id)}
                >
                  <span className="project__index" aria-hidden="true">
                    {String(index + 1).padStart(2, '0')}
                  </span>

                  <span className="project__title">
                    <span className="project__name">{project.name}</span>
                    <span className="project__meta">
                      <span>{project.role}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.period}</span>
                    </span>
                  </span>

                  <span className="project__toggle">
                    <span className="project__toggle-text">
                      {open ? '收起' : `${project.details.length} 条细节`}
                    </span>
                    <span className="project__chevron" aria-hidden="true" />
                  </span>
                </button>
              </h3>

              <div className="project__body" id={bodyId} aria-hidden={open ? undefined : true}>
                <div className="project__body-inner">
                  <div className="project__content">
                    {project.tagline ? <p className="project__tagline">{project.tagline}</p> : null}

                    <ul className="chips chips--stack" aria-label="技术栈">
                      {project.stack.map((tech) => (
                        <li className="chip chip--tech" key={tech}>
                          {tech}
                        </li>
                      ))}
                    </ul>

                    <ul className="bullets bullets--details">
                      {project.details.map((detail) => (
                        <li key={detail.text}>
                          {detail.label ? <strong>{detail.label}</strong> : null}
                          {detail.label ? '：' : ''}
                          {detail.text}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </article>
          )
        })}
      </div>
    </>
  )
}
