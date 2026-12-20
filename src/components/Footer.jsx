import { Github, Linkedin, Mail } from 'lucide-react'

const currentYear = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="footer">
      <p>© {currentYear} Alex Morgan. Dibuat dengan React.</p>
      <div>
        <a href="https://github.com/" aria-label="GitHub"><Github size={18} /></a>
        <a href="https://linkedin.com/" aria-label="LinkedIn"><Linkedin size={18} /></a>
        <a href="mailto:alex@example.com" aria-label="Email"><Mail size={18} /></a>
      </div>
    </footer>
  )
}
