import { useState } from 'react'
import { Send } from 'lucide-react'

const initialForm = { name: '', email: '', message: '' }

export default function ContactForm() {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('')

  const update = ({ target }) => setForm((current) => ({ ...current, [target.name]: target.value }))

  const submit = async (event) => {
    event.preventDefault()
    const nextErrors = {}
    if (!form.name.trim()) nextErrors.name = 'Nama wajib diisi.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) nextErrors.email = 'Masukkan email yang valid.'
    if (form.message.trim().length < 10) nextErrors.message = 'Pesan minimal 10 karakter.'
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    const endpoint = import.meta.env.VITE_FORMSPREE_ENDPOINT
    if (!endpoint) {
      setStatus('Form belum terhubung. Tambahkan VITE_FORMSPREE_ENDPOINT pada file .env.')
      return
    }

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Accept': 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (!response.ok) throw new Error('Gagal mengirim pesan')
      setStatus('Terima kasih! Pesan Anda berhasil dikirim.')
      setForm(initialForm)
    } catch {
      setStatus('Pesan gagal dikirim. Silakan coba lagi atau hubungi via email.')
    }
  }

  return (
    <form className="contact-form" onSubmit={submit} noValidate>
      <div className="field">
        <label htmlFor="name">Nama</label>
        <input id="name" name="name" value={form.name} onChange={update} aria-invalid={Boolean(errors.name)} />
        {errors.name && <small>{errors.name}</small>}
      </div>
      <div className="field">
        <label htmlFor="email">Email</label>
        <input id="email" name="email" type="email" value={form.email} onChange={update} aria-invalid={Boolean(errors.email)} />
        {errors.email && <small>{errors.email}</small>}
      </div>
      <div className="field">
        <label htmlFor="message">Pesan</label>
        <textarea id="message" name="message" rows="5" value={form.message} onChange={update} aria-invalid={Boolean(errors.message)} />
        {errors.message && <small>{errors.message}</small>}
      </div>
      <button className="button primary" type="submit">Kirim Pesan <Send size={17} /></button>
      {status && <p className="success" role="status">{status}</p>}
    </form>
  )
}
