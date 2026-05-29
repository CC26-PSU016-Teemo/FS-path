import React, { useState } from 'react'
import { Plus, Edit3, Trash2, Calendar, Trophy, Globe, MessageSquareWarning, HelpCircle, Layers, X } from 'lucide-react'

const initialCompetitions = [
  {
    id: 1,
    title: "AI Innovation Summit 2026",
    category: "Artificial Intelligence",
    description: "Bangun solusi AI yang membantu tim belajar, berkolaborasi, dan mengambil keputusan dengan lebih cepat.",
    image: "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=600&q=80",
    registrationFee: "Free",
    prizePool: "Rp 500.000.000",
    deadline: "2026-05-15",
    organizerName: "DBS Foundation",
    organizerEmail: "support@dbsfoundation.org",
    requirements: ["Berusia minimal 18 tahun", "Memiliki pengetahuan dasar Machine Learning", "Maksimal 5 anggota tim"],
    rules: ["Karya wajib orisinal.", "Keputusan juri bersifat mutlak."],
    faqs: [{ question: "Apakah kompetisi gratis?", answer: "Ya, kompetisi ini gratis." }]
  },
  {
    id: 2,
    title: "Web Development Challenge",
    category: "Web Development",
    description: "Rancang aplikasi web responsif modern dengan UX yang optimal dan performa berkecepatan tinggi.",
    image: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=600&q=80",
    registrationFee: "Rp 50.000",
    prizePool: "Rp 300.000.000",
    deadline: "2026-05-20",
    organizerName: "Teemo Tech",
    organizerEmail: "web@teemo.id",
    requirements: ["Menguasai React atau Vue", "Aplikasi wajib responsive", "Mahasiswa aktif"],
    rules: ["Source code wajib dikumpulkan ke GitHub.", "Tidak boleh menggunakan template instan."],
    faqs: [{ question: "Boleh pakai framework CSS?", answer: "Ya, diperbolehkan menggunakan Vanilla CSS atau Tailwind CSS." }]
  },
  {
    id: 3,
    title: "Mobile App Hackathon",
    category: "Mobile Development",
    description: "Bangun aplikasi mobile inovatif dalam waktu 48 jam untuk mendukung produktivitas ekonomi digital.",
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600&q=80",
    registrationFee: "Free",
    prizePool: "Rp 200.000.000",
    deadline: "2026-05-25",
    organizerName: "Google Developers",
    organizerEmail: "support@gdevs.com",
    requirements: ["Menguasai Flutter atau Kotlin/Swift", "Maksimal 4 anggota per tim"],
    rules: ["Coding harus dilakukan selama kurun waktu hackathon.", "Presentasi video 3 menit wajib."],
    faqs: [{ question: "Apakah hybrid app diperbolehkan?", answer: "Ya, Flutter dan React Native diperbolehkan." }]
  },
  {
    id: 4,
    title: "Cyber Security CTF 2026",
    category: "Cybersecurity",
    description: "Uji kemampuan keamanan siber Anda melalui tantangan Capture The Flag seru berbasis Jeopardy.",
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=600&q=80",
    registrationFee: "Free",
    prizePool: "Rp 100.000.000",
    deadline: "2026-06-05",
    organizerName: "Cyber Security Indo",
    organizerEmail: "info@cybersec.id",
    requirements: ["Memahami dasar networking & linux", "Memiliki laptop pribadi", "Solo atau Tim max 3"],
    rules: ["Dilarang keras menyerang server infrastruktur panitia.", "Dilarang membagikan flag (cooperating)."],
    faqs: [{ question: "Apakah pemula boleh ikut?", answer: "Ya, tersedia kategori jeopardy tingkat basic." }]
  }
]

function EventManagement() {
  const [competitions, setCompetitions] = useState(initialCompetitions)
  const [showModal, setShowModal] = useState(false)
  const [isEditing, setIsEditing] = useState(false)
  const [currentId, setCurrentId] = useState(null)

  // Form States
  const [title, setTitle] = useState('')
  const [category, setCategory] = useState('Web Development')
  const [description, setDescription] = useState('')
  const [image, setImage] = useState('')
  const [registrationFee, setRegistrationFee] = useState('Free')
  const [prizePool, setPrizePool] = useState('')
  const [deadline, setDeadline] = useState('')
  const [organizerName, setOrganizerName] = useState('')
  const [organizerEmail, setOrganizerEmail] = useState('')
  const [reqsText, setReqsText] = useState('')
  const [rulesText, setRulesText] = useState('')

  // Handle delete
  const handleDelete = (id, name) => {
    if (window.confirm(`Apakah Anda yakin ingin menghapus kompetisi "${name}"? Tindakan ini tidak dapat dibatalkan.`)) {
      setCompetitions(competitions.filter(comp => comp.id !== id))
      alert(`Kompetisi "${name}" berhasil dihapus.`)
    }
  }

  // Open modal for add
  const openAddModal = () => {
    setIsEditing(false)
    setCurrentId(null)
    setTitle('')
    setCategory('Web Development')
    setDescription('')
    setImage('https://images.unsplash.com/photo-1515187029135-18ee286d815b?w=600&q=80')
    setRegistrationFee('Free')
    setPrizePool('')
    setDeadline('')
    setOrganizerName('')
    setOrganizerEmail('')
    setReqsText('')
    setRulesText('')
    setShowModal(true)
  }

  // Open modal for edit
  const openEditModal = (comp) => {
    setIsEditing(true)
    setCurrentId(comp.id)
    setTitle(comp.title)
    setCategory(comp.category)
    setDescription(comp.description)
    setImage(comp.image)
    setRegistrationFee(comp.registrationFee)
    setPrizePool(comp.prizePool)
    setDeadline(comp.deadline)
    setOrganizerName(comp.organizerName)
    setOrganizerEmail(comp.organizerEmail)
    setReqsText(comp.requirements.join('\n'))
    setRulesText(comp.rules.join('\n'))
    setShowModal(true)
  }

  // Handle Form Submit
  const handleFormSubmit = (e) => {
    e.preventDefault()
    
    const requirementsArray = reqsText.split('\n').filter(line => line.trim() !== '')
    const rulesArray = rulesText.split('\n').filter(line => line.trim() !== '')

    if (isEditing) {
      // Edit
      setCompetitions(competitions.map(comp => {
        if (comp.id === currentId) {
          return {
            ...comp,
            title,
            category,
            description,
            image,
            registrationFee,
            prizePool,
            deadline,
            organizerName,
            organizerEmail,
            requirements: requirementsArray,
            rules: rulesArray
          }
        }
        return comp
      }))
      alert(`Kompetisi "${title}" berhasil diperbarui.`)
    } else {
      // Add new
      const newComp = {
        id: Date.now(),
        title,
        category,
        description,
        image,
        registrationFee,
        prizePool,
        deadline,
        organizerName,
        organizerEmail,
        requirements: requirementsArray,
        rules: rulesArray,
        faqs: [{ question: "Kapan kompetisi dimulai?", answer: "Detail timeline lengkap akan diinfokan panitia setelah pendaftaran ditutup." }]
      }
      setCompetitions([newComp, ...competitions])
      alert(`Kompetisi baru "${title}" berhasil dikurasi dan dipublikasikan!`)
    }

    setShowModal(false)
  }

  return (
    <div>
      <div className="controls-bar" style={{ marginBottom: '2rem' }}>
        <div>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
            Daftar event terkurasi aktif di platform: <strong style={{ color: 'var(--accent-cyan)' }}>{competitions.length} Lomba</strong>
          </p>
        </div>
        <button className="btn-primary" onClick={openAddModal}>
          <Plus size={18} />
          Kurasi Event Baru
        </button>
      </div>

      {/* Events Grid list */}
      {competitions.length > 0 ? (
        <div className="events-grid">
          {competitions.map((comp) => (
            <div className="glass-card event-card cyan-glow" key={comp.id}>
              <img src={comp.image} alt={comp.title} className="event-card-banner" />
              
              <div className="event-card-body">
                <span className="event-card-category">{comp.category}</span>
                <h4 className="event-card-title">{comp.title}</h4>
                <p className="event-card-desc">{comp.description}</p>
                
                <div className="event-meta-list">
                  <div className="event-meta-item">
                    <Trophy size={14} className="event-meta-icon" />
                    <span>Prize Pool: <strong>{comp.prizePool}</strong></span>
                  </div>
                  <div className="event-meta-item">
                    <Calendar size={14} className="event-meta-icon" />
                    <span>Batas Daftar: <strong style={{ color: 'var(--accent-rose)' }}>{new Date(comp.deadline).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })}</strong></span>
                  </div>
                  <div className="event-meta-item">
                    <Globe size={14} className="event-meta-icon" />
                    <span>Penyelenggara: {comp.organizerName}</span>
                  </div>
                </div>

                <div className="event-card-footer">
                  <span className={`badge ${comp.registrationFee === 'Free' ? 'success' : 'warning'}`}>
                    {comp.registrationFee === 'Free' ? 'Gratis' : `Bayar: ${comp.registrationFee}`}
                  </span>
                  
                  <div className="btn-group">
                    <button 
                      className="btn-action edit"
                      onClick={() => openEditModal(comp)}
                      title="Edit Detail Kompetisi"
                    >
                      <Edit3 size={15} />
                    </button>
                    <button 
                      className="btn-action delete"
                      onClick={() => handleDelete(comp.id, comp.title)}
                      title="Hapus Kompetisi"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div style={{
          textAlign: 'center',
          padding: '5rem 1rem',
          color: 'var(--text-muted)'
        }} className="glass-card">
          <Trash2 size={48} style={{ marginBottom: '10px', opacity: 0.3 }} />
          <p>Belum ada event terdaftar. Tambahkan event baru dengan tombol di atas!</p>
        </div>
      )}

      {/* Beautiful Multi-step Form Modal */}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h3 className="modal-title">{isEditing ? 'Edit Detail Kompetisi' : 'Kurasi Kompetisi Baru'}</h3>
              <button className="modal-close" onClick={() => setShowModal(false)}><X size={20} /></button>
            </div>
            
            <form onSubmit={handleFormSubmit}>
              <div className="modal-body">
                {/* Row 1: Title */}
                <div className="form-group">
                  <label className="form-label" htmlFor="comp-title">Nama Kompetisi/Event</label>
                  <input
                    id="comp-title"
                    type="text"
                    className="form-input"
                    placeholder="Contoh: Hackathon Nasional AI 2026"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                  />
                </div>

                {/* Row 2: Category & Banner URL */}
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label" htmlFor="comp-category">Kategori Lomba</label>
                    <select
                      id="comp-category"
                      className="form-select"
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                    >
                      <option value="Artificial Intelligence">Artificial Intelligence (AI)</option>
                      <option value="Web Development">Web Development</option>
                      <option value="Mobile Development">Mobile Development</option>
                      <option value="Cybersecurity">Cybersecurity</option>
                      <option value="Data Science">Data Science</option>
                      <option value="UI/UX Design">UI/UX Design</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="comp-image">Link Image Banner</label>
                    <input
                      id="comp-image"
                      type="text"
                      className="form-input"
                      placeholder="https://unsplash.com/..."
                      value={image}
                      onChange={(e) => setImage(e.target.value)}
                      required
                    />
                  </div>
                </div>

                {/* Row 3: Description */}
                <div className="form-group">
                  <label className="form-label" htmlFor="comp-desc">Deskripsi Singkat Lomba</label>
                  <textarea
                    id="comp-desc"
                    className="form-textarea"
                    placeholder="Tuliskan penjelasan singkat mengenai latar belakang, sasaran, dan manfaat kompetisi..."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    required
                  />
                </div>

                {/* Row 4: Registration Fee, Prize Pool & Deadline */}
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label" htmlFor="comp-fee">Biaya Pendaftaran</label>
                    <input
                      id="comp-fee"
                      type="text"
                      className="form-input"
                      placeholder="Gratis / Rp 50.000 / USD 10"
                      value={registrationFee}
                      onChange={(e) => setRegistrationFee(e.target.value)}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="comp-prizes">Total Hadiah (Prize Pool)</label>
                    <input
                      id="comp-prizes"
                      type="text"
                      className="form-input"
                      placeholder="Contoh: Rp 150.000.000"
                      value={prizePool}
                      onChange={(e) => setPrizePool(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label" htmlFor="comp-deadline">Batas Pendaftaran (Deadline)</label>
                    <input
                      id="comp-deadline"
                      type="date"
                      className="form-input"
                      value={deadline}
                      onChange={(e) => setDeadline(e.target.value)}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="comp-org">Nama Penyelenggara</label>
                    <input
                      id="comp-org"
                      type="text"
                      className="form-input"
                      placeholder="Contoh: Himpunan Mahasiswa / IBM"
                      value={organizerName}
                      onChange={(e) => setOrganizerName(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="comp-org-email">Email Penyelenggara</label>
                  <input
                    id="comp-org-email"
                    type="email"
                    className="form-input"
                    placeholder="support@event.com"
                    value={organizerEmail}
                    onChange={(e) => setOrganizerEmail(e.target.value)}
                    required
                  />
                </div>

                {/* Row 5: Reqs & Rules (Multiline Strings) */}
                <div className="form-group">
                  <label className="form-label" htmlFor="comp-reqs">Persyaratan Peserta (Satu per Baris)</label>
                  <textarea
                    id="comp-reqs"
                    className="form-textarea"
                    placeholder="Contoh:&#10;Berusia minimal 17 tahun&#10;Mahasiswa aktif D3/S1&#10;Mengirimkan CV"
                    value={reqsText}
                    onChange={(e) => setReqsText(e.target.value)}
                    style={{ minHeight: '80px' }}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="comp-rules">Aturan/Ketentuan Kompetisi (Satu per Baris)</label>
                  <textarea
                    id="comp-rules"
                    className="form-textarea"
                    placeholder="Contoh:&#10;Karya harus orisinal&#10;Dilarang plagiasi&#10;Menggunakan API publik"
                    value={rulesText}
                    onChange={(e) => setRulesText(e.target.value)}
                    style={{ minHeight: '80px' }}
                  />
                </div>
              </div>
              
              <div className="modal-footer">
                <button type="button" className="btn-secondary" onClick={() => setShowModal(false)}>Batal</button>
                <button type="submit" className="btn-primary">{isEditing ? 'Simpan Perubahan' : 'Kurasi & Publikasikan'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default EventManagement
