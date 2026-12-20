import { Moon, Sun } from 'lucide-react'

export default function ThemeToggle({ theme, onToggle }) {
  return (
    <button className="icon-button" type="button" onClick={onToggle} aria-label={`Aktifkan mode ${theme === 'light' ? 'gelap' : 'terang'}`}>
      {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
    </button>
  )
}
