import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import ThemeToggle from './ThemeToggle'

const links = [
  ['home', 'Beranda'],
  ['about', 'Tentang'],
  ['skills', 'Keahlian'],
  ['projects', 'Proyek'],
  ['experience', 'Pengalaman'],
  ['contact', 'Kontak'],
]

export default function Navbar({ theme, toggleTheme }) {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && setActive(entry.target.id)),
      { rootMargin: '-35% 0px -55% 0px' },
    )
    links.forEach(([id]) => {
      const section = document.getElementById(id)
      if (section) observer.observe(section)
    })
    return () => observer.disconnect()
  }, [])

  const navigate = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setOpen(false)
  }

  return (
    <header className="navbar">
      <nav className="nav-inner" aria-label="Navigasi utama">
        <button className="brand" type="button" onClick={() => navigate('home')} aria-label="Kembali ke beranda">AM<span>.</span></button>
        <div className={`nav-links ${open ? 'open' : ''}`}>
          {links.map(([id, label]) => (
            <button key={id} type="button" className={active === id ? 'active' : ''} onClick={() => navigate(id)}>{label}</button>
          ))}
        </div>
        <div className="nav-actions">
          <ThemeToggle theme={theme} onToggle={toggleTheme} />
          <button className="icon-button menu-button" type="button" onClick={() => setOpen((value) => !value)} aria-label="Buka menu" aria-expanded={open}>
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>
    </header>
  )
}
