import { useEffect, useState } from 'react'
import { ArrowDown, Download } from 'lucide-react'
import { motion } from 'framer-motion'

const roles = ['Frontend Developer', 'UI Designer', 'React Enthusiast']

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0)
  const [text, setText] = useState('')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const role = roles[roleIndex]
    const timeout = window.setTimeout(() => {
      setText((current) => deleting ? role.slice(0, Math.max(0, current.length - 1)) : role.slice(0, current.length + 1))
      if (!deleting && text === role) setDeleting(true)
      if (deleting && text === '') {
        setDeleting(false)
        setRoleIndex((index) => (index + 1) % roles.length)
      }
    }, deleting ? 35 : text === role ? 1300 : 70)
    return () => window.clearTimeout(timeout)
  }, [text, deleting, roleIndex])

  return (
    <section id="home" className="hero section">
      <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .65 }}>
        <p className="eyebrow">Halo, saya</p>
        <h1>Alex Morgan<span className="accent">.</span></h1>
        <h2 className="typing">Saya seorang <span>{text}</span><b aria-hidden="true">|</b></h2>
        <p className="hero-copy">Saya merancang dan membangun pengalaman digital yang intuitif, cepat, dan berkesan bagi pengguna.</p>
        <div className="hero-actions">
          <a className="button primary" href="#projects">Lihat Proyek <ArrowDown size={17} /></a>
          <a className="button secondary" href="/Alex-Morgan-CV.txt" download>Download CV <Download size={17} /></a>
        </div>
      </motion.div>
    </section>
  )
}
