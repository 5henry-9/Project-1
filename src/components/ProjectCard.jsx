import { ExternalLink, Github } from 'lucide-react'
import { motion } from 'framer-motion'

export default function ProjectCard({ project }) {
  return (
    <motion.article className="project-card" layout initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
      <div className="project-image">
        <img src={project.image} alt={`Tampilan proyek ${project.title}`} loading="lazy" />
      </div>
      <div className="project-content">
        <p className="project-category">{project.category}</p>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <div className="tags">{project.stack.map((tech) => <span key={tech}>{tech}</span>)}</div>
        <div className="project-links">
          <a href={project.demo} target="_blank" rel="noreferrer">Demo <ExternalLink size={15} /></a>
          <a href={project.repo} target="_blank" rel="noreferrer">Repo <Github size={15} /></a>
        </div>
      </div>
    </motion.article>
  )
}
