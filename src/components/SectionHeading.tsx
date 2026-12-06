interface SectionHeadingProps {
  id: string
  index: string
  en: string
  title: string
  note?: string
}

export function SectionHeading({ id, index, en, title, note }: SectionHeadingProps) {
  return (
    <header className="sec-head" data-reveal>
      <p className="sec-head__kicker">
        <span className="sec-head__index">{index}</span>
        <span className="sec-head__en">{en}</span>
        <span className="sec-head__rule" aria-hidden="true" />
        {note ? <span className="sec-head__note">{note}</span> : null}
      </p>
      <h2 id={id} className="sec-head__title">
        {title}
      </h2>
    </header>
  )
}
