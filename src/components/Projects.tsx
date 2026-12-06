import { projects } from '../content/projects'

interface ProjectsProps {
  onOpen: (id: string) => void
}

/** 项目卡片：只露标题 + 一句摘要 + 关键标签，详情在右侧抽屉里。 */
export function Projects({ onOpen }: ProjectsProps) {
  return (
    <ul className="project-cards">
      {projects.map((project, index) => (
        <li
          key={project.id}
          className="project-cards__item"
          data-reveal
          style={{ transitionDelay: `${Math.min(index, 3) * 60}ms` }}
        >
          <button
            type="button"
            className="project-card"
            onClick={() => onOpen(project.id)}
            aria-haspopup="dialog"
          >
            <span className="project-card__top">
              <span className="project-card__index">{String(index + 1).padStart(2, '0')}</span>
              <span className="project-card__period">{project.period}</span>
            </span>

            <span className="project-card__name">{project.name}</span>
            <span className="project-card__brief">{project.brief}</span>

            <span className="project-card__tags">
              {project.stack.slice(0, 4).map((tech) => (
                <span className="chip chip--tech" key={tech}>
                  {tech}
                </span>
              ))}
              {project.stack.length > 4 ? (
                <span className="project-card__more">+{project.stack.length - 4}</span>
              ) : null}
            </span>

            <span className="project-card__more-line">
              <span className="project-card__role">{project.role}</span>
              <span className="project-card__cta" aria-hidden="true">
                详情 →
              </span>
            </span>
          </button>
        </li>
      ))}
    </ul>
  )
}
