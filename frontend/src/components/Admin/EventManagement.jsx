import React, { useEffect, useState } from 'react'

import { Trash2, Calendar, Trophy, Globe, X, Eye, CheckCircle, XCircle, } from 'lucide-react'

function EventManagement() {
  const [competitions, setCompetitions] = useState([])

  const [search, setSearch] = useState('')

  const [showModal, setShowModal] = useState(false)

  const [selectedCompetition, setSelectedCompetition] = useState(null)
  const [statusFilter, setStatusFilter] = useState('all')

  useEffect(() => {

    const loadCompetitions =
      async () => {

        try {

          const response =
            await fetch(
              'http://localhost:5000/api/competitions/admin/all',
              {
                headers: {
                  Authorization:
                    `Bearer ${localStorage.getItem('token')}`,
                },
              }
            )

          const data =
            await response.json()

          setCompetitions(
            data.competitions
          )

        } catch (error) {

          console.log(error)

        }

      }

    loadCompetitions()

  }, [])

  const filteredCompetitions =
    competitions.filter((comp) => {

      const title = comp.title || ''

      const category = comp.category || ''

      const matchSearch =

        title
          .toLowerCase()
          .includes(
            search.toLowerCase()
          )
        ||
        category
          .toLowerCase()
          .includes(
            search.toLowerCase()
          )

      const matchStatus = statusFilter === 'all' || comp.status === statusFilter

      return (
        matchSearch &&
        matchStatus
      )

    })



  // Handle delete
  const handleDelete =
    async (id, title) => {

      const confirmDelete =
        window.confirm(
          `Hapus kompetisi "${title}" ?`
        )

      if (!confirmDelete) return
      try {
        const response =
          await fetch(
            `http://localhost:5000/api/competitions/${id}`,
            {
              method: 'DELETE',

              headers: {

                Authorization:
                  `Bearer ${localStorage.getItem('token')}`,

              },

            }
          )

        const data = await response.json()
        alert(data.message)

        setCompetitions(
          competitions.filter(
            (comp) =>
              comp._id !== id
          )
        )
      } catch (error) {
        console.log(error)
      }
    }

  const handleAccept =
    async (id) => {
      try {
        const response =
          await fetch(
            `http://localhost:5000/api/competitions/accept/${id}`,
            {
              method: 'PATCH',

              headers: {

                Authorization:
                  `Bearer ${localStorage.getItem('token')}`,
              },
            }
          )
        const data = await response.json()
        alert(data.message)
        setCompetitions(
          filteredCompetitions.map((comp) => {
            if (
              comp._id === id
            ) {

              return {
                ...comp,
                status: 'accepted',
              }
            }
            return comp
          })
        )
      } catch (error) {
        console.log(error)
      }
    }

  const handleReject =
    async (id) => {
      try {
        const response =
          await fetch(
            `http://localhost:5000/api/competitions/reject/${id}`,
            {
              method: 'PATCH',
              headers: {
                Authorization:
                  `Bearer ${localStorage.getItem('token')}`,
              },

            }
          )

        const data = await response.json()
        alert(data.message)
        setCompetitions(
          filteredCompetitions.map((comp) => {

            if (
              comp._id === id
            ) {
              return {
                ...comp,
                status: 'rejected',
              }
            }
            return comp
          })
        )
      } catch (error) {
        console.log(error)
      }
    }
  const openDetailModal = (competition) => {
    setSelectedCompetition(competition)
    setShowModal(true)
  }

  return (

    <div>

      <div className="controls-bar" style={{ marginBottom: '2rem' }}>

        <div>

          <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
            Total Kompetisi: <strong style={{ color: 'var(--accent-cyan)' }}>{competitions.length} Event</strong>
          </p>

        </div>

      </div>

      <div style={{ marginBottom: '1.5rem' }}>

        <input
          type="text"
          className="form-input"
          placeholder="Cari kompetisi..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />


      </div>
      <div
        style={{
          display: 'flex',
          gap: '10px',
          marginBottom: '1.5rem',
          flexWrap: 'wrap',
        }}
      >

        <button
          className={`btn-secondary ${statusFilter === 'all' ? 'active' : ''}`}
          onClick={() =>
            setStatusFilter('all')
          }
        >

          Semua

        </button>

        <button
          className={`btn-secondary ${statusFilter === 'pending' ? 'active' : ''}`}
          onClick={() =>
            setStatusFilter('pending')
          }
        >

          Pending

        </button>

        <button
          className={`btn-secondary ${statusFilter === 'accepted' ? 'active' : ''}`}
          onClick={() =>
            setStatusFilter('accepted')
          }
        >

          Accepted

        </button>

        <button
          className={`btn-secondary ${statusFilter === 'rejected' ? 'active' : ''}`}
          onClick={() =>
            setStatusFilter('rejected')
          }
        >

          Rejected

        </button>

      </div>

      {
        filteredCompetitions.length > 0 ? (

          <div className="events-grid">

            {
              filteredCompetitions.map((comp) => (

                <div className="glass-card event-card cyan-glow" key={comp._id}>

                  <img src={comp.image} alt={comp.title} className="event-card-banner" />

                  <div className="event-card-body">

                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>

                      <span className="event-card-category">
                        {comp.category}
                      </span>

                      <span className={`badge ${comp.status === 'accepted' ? 'success' : comp.status === 'rejected' ? 'danger' : 'warning'}`}>
                        {comp.status}
                      </span>

                    </div>

                    <h4 className="event-card-title">
                      {comp.title}
                    </h4>

                    <p className="event-card-desc">
                      {comp.description}
                    </p>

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

                        <button className="btn-action" onClick={() => openDetailModal(comp)}>
                          <Eye size={15} />
                        </button>

                        <button className="btn-action edit" onClick={() => handleAccept(comp._id)}>
                          <CheckCircle size={15} />
                        </button>

                        <button className="btn-action warning" onClick={() => handleReject(comp._id)}>
                          <XCircle size={15} />
                        </button>

                        <button className="btn-action delete" onClick={() => handleDelete(comp._id, comp.title)}>
                          <Trash2 size={15} />
                        </button>

                      </div>

                    </div>

                  </div>

                </div>

              ))
            }

          </div>

        ) : (

          <div className="glass-card" style={{ textAlign: 'center', padding: '5rem 1rem', color: 'var(--text-muted)' }}>

            <Trash2 size={48} style={{ marginBottom: '10px', opacity: 0.3 }} />

            <p>
              Belum ada kompetisi tersedia
            </p>

          </div>

        )
      }

      {
        showModal && selectedCompetition && (

          <div className="modal-overlay">

            <div className="modal-content">

              <div className="modal-header">

                <h3 className="modal-title">
                  Detail Kompetisi
                </h3>

                <button className="modal-close" onClick={() => setShowModal(false)}>
                  <X size={20} />
                </button>

              </div>

              <div className="modal-body">

                <img
                  src={selectedCompetition.image}
                  alt={selectedCompetition.title}
                  className="event-card-banner"
                  style={{ marginBottom: '1rem' }}
                />

                <h2 style={{ marginBottom: '1rem' }}>
                  {selectedCompetition.title}
                </h2>

                <p style={{ marginBottom: '1rem' }}>
                  {selectedCompetition.description}
                </p>

                <div style={{ display: 'grid', gap: '10px' }}>

                  <p>
                    <strong>Kategori:</strong> {selectedCompetition.category}
                  </p>

                  <p>
                    <strong>Prize Pool:</strong> {selectedCompetition.prizePool}
                  </p>

                  <p>
                    <strong>Penyelenggara:</strong> {selectedCompetition.organizerName}
                  </p>

                  <p>
                    <strong>Email:</strong> {selectedCompetition.organizerEmail}
                  </p>

                  <p>
                    <strong>Deadline:</strong> {new Date(selectedCompetition.deadline).toLocaleDateString('id-ID')}
                  </p>

                </div>

                <div style={{ marginTop: '1.5rem' }}>

                  <h4 style={{ marginBottom: '10px' }}>
                    Requirements
                  </h4>

                  <ul>

                    {
                      selectedCompetition.requirements?.map((item, idx) => (
                        <li key={idx}>{item}</li>
                      ))
                    }

                  </ul>

                </div>

                <div style={{ marginTop: '1.5rem' }}>

                  <h4 style={{ marginBottom: '10px' }}>
                    Rules
                  </h4>

                  <ul>

                    {
                      selectedCompetition.rules?.map((item, idx) => (
                        <li key={idx}>{item}</li>
                      ))
                    }

                  </ul>

                </div>

              </div>

            </div>

          </div>

        )
      }

    </div>
  )
}

export default EventManagement
