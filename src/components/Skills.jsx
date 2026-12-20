import { Code2, ServerCog, Wrench } from 'lucide-react'
import { skillGroups } from '../data/skills'

const icons = [Code2, ServerCog, Wrench]

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="section-heading">
        <p className="eyebrow">Keahlian</p>
        <h2>Teknologi yang saya gunakan.</h2>
      </div>
      <div className="skill-grid">
        {skillGroups.map((group, index) => {
          const Icon = icons[index]
          return (
            <article className="skill-card" key={group.title}>
              <div className="skill-icon"><Icon size={22} /></div>
              <h3>{group.title}</h3>
              <ul>{group.skills.map((skill) => <li key={skill}>{skill}</li>)}</ul>
            </article>
          )
        })}
      </div>
    </section>
  )
}
