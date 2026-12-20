import { motion } from 'framer-motion'

export default function About() {
  return (
    <section id="about" className="section">
      <div className="section-heading">
        <p className="eyebrow">Tentang Saya</p>
        <h2>Desain dengan tujuan, kode dengan presisi.</h2>
      </div>
      <div className="about-grid">
        <motion.div className="portrait" initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
          <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=700&q=85" alt="Potret Alex Morgan" loading="lazy" />
        </motion.div>
        <motion.div className="about-copy" initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
          <p>Saya adalah frontend developer dengan perhatian pada detail visual, aksesibilitas, dan performa. Saya menikmati mengubah masalah kompleks menjadi antarmuka yang sederhana dan mudah digunakan.</p>
          <p>Selama lebih dari 5 tahun, saya berkolaborasi dengan desainer dan tim produk untuk menciptakan solusi digital yang berdampak.</p>
          <div className="stats">
            <div><strong>5+</strong><span>Tahun pengalaman</span></div>
            <div><strong>30+</strong><span>Proyek selesai</span></div>
            <div><strong>12</strong><span>Klien puas</span></div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
