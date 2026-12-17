export default function SectionHead({ num, title, lede, id }) {
  return (
    <header className="section-head">
      <p className="section-num">{num}</p>
      <h2 className="section-title" id={id}>
        {title}
      </h2>
      {lede && <p className="section-lede">{lede}</p>}
    </header>
  )
}
