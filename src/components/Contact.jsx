import { Github, Linkedin, Mail } from 'lucide-react'
import ContactForm from './ContactForm'

export default function Contact() {
  return (
    <section id="contact" className="section contact-section">
      <div className="section-heading">
        <p className="eyebrow">Kontak</p>
        <h2>Mari bekerja bersama.</h2>
      </div>
      <div className="contact-grid">
        <div className="contact-intro">
          <p>Punya proyek atau ingin menyapa? Kirim pesan dan saya akan segera merespons.</p>
          <div className="social-list">
            <a href="https://github.com/" target="_blank" rel="noreferrer"><Github size={19} /> GitHub</a>
            <a href="https://linkedin.com/" target="_blank" rel="noreferrer"><Linkedin size={19} /> LinkedIn</a>
            <a href="mailto:alex@example.com"><Mail size={19} /> alex@example.com</a>
          </div>
        </div>
        <ContactForm />
      </div>
    </section>
  )
}
