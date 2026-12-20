import { timeline } from '../data/experience'

export default function Timeline() {
  return (
    <section id="experience" className="section">
      <div className="section-heading">
        <p className="eyebrow">Perjalanan</p>
        <h2>Pengalaman & Pendidikan.</h2>
      </div>
      <div className="timeline">
        {timeline.map((item, index) => (
          <article key={`${item.title}-${index}`} className="timeline-item">
            <div className="timeline-dot" />
            <p className="timeline-period">{item.period}</p>
            <h3>{item.title}</h3>
            <p className="timeline-org">{item.organization}</p>
            <p>{item.description}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
