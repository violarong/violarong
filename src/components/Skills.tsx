import { skillGroups } from '../content/skills'

export function Skills() {
  return (
    <div className="skills">
      {skillGroups.map((group, i) => (
        <section className="skill" key={group.title} data-reveal style={{ transitionDelay: `${i * 50}ms` }}>
          <h3 className="skill__title">
            {group.title}
            {group.note ? <span className="skill__note">{group.note}</span> : null}
          </h3>
          <ul className="chips">
            {group.items.map((item) => (
              <li className="chip" key={item}>
                {item}
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}
