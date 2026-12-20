import { useMemo, useState } from 'react'
import { projects } from '../data/projects'
import ProjectCard from './ProjectCard'

export default function Projects() {
  const [filter, setFilter] = useState('Semua')
  const categories = ['Semua', ...new Set(projects.map((project) => project.category))]
  const visibleProjects = useMemo(
    () => filter === 'Semua' ? projects : projects.filter((project) => project.category === filter),
    [filter],
  )

  return (
    <section id="projects" className="section">
      <div className="section-heading">
        <p className="eyebrow">Portofolio</p>
        <h2>Proyek pilihan.</h2>
      </div>
      <div className="filters" aria-label="Filter kategori proyek">
        {categories.map((category) => (
          <button type="button" key={category} className={filter === category ? 'active' : ''} onClick={() => setFilter(category)}>{category}</button>
        ))}
      </div>
      <div className="project-grid">
        {visibleProjects.map((project) => <ProjectCard key={project.id} project={project} />)}
      </div>
    </section>
  )
}
