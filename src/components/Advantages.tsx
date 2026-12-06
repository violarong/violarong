import { advantages } from '../content/advantages'

export function Advantages() {
  return (
    <div className="advantages">
      {advantages.map((item, i) => (
        <article
          className="advantage"
          key={item.title}
          data-reveal
          style={{ transitionDelay: `${i * 60}ms` }}
        >
          <div className="advantage__head">
            <span className="advantage__index" aria-hidden="true">
              {item.index}
            </span>
            <h3 className="advantage__title">{item.title}</h3>
          </div>
          <p className="advantage__text">{item.text}</p>
          <ul className="chips" aria-label={`${item.title} 相关技术`}>
            {item.tags.map((tag) => (
              <li className="chip" key={tag}>
                {tag}
              </li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  )
}
