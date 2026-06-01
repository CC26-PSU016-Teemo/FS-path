import React, { useEffect, useState } from 'react'

import { Trash2, Calendar, Trophy, Globe, X, Eye, CheckCircle, XCircle, } from 'lucide-react'

function EventManagement() {
  const [currentPage, setCurrentPage,] = useState(1);

  const itemsPerPage = 6;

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

      const matchStatus = statusFilter === 'all'
        ? true
        : statusFilter === 'pendingEdit'
          ? comp.hasPendingEdit
          : comp.status === statusFilter

      return (
        matchSearch &&
        matchStatus
      )

    })

  // =========================
  // Pending Edit Competitions
  // =========================

  // const pendingEditCompetitions =
  //   filteredCompetitions.filter(
  //     (competition) =>
  //       competition.hasPendingEdit
  //   );

  // =========================
  // Pagination
  // =========================

  const totalPages =
    Math.ceil(
      filteredCompetitions.length /
      itemsPerPage
    );

  const startIndex =
    (currentPage - 1) *
    itemsPerPage;

  const paginatedCompetitions =
    filteredCompetitions.slice(
      startIndex,
      startIndex + itemsPerPage
    );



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
            `http://localhost:5000/api/competitions/admin/${id}`,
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
          paginatedCompetitions.map((comp) => {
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
          paginatedCompetitions.map((comp) => {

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
    console.log(competition)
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

        <button
          className={`btn-secondary ${statusFilter === 'pendingEdit'
            ? 'active'
            : ''
            }`}
          onClick={() =>
            setStatusFilter('pendingEdit')
          }
        >
          Pending Edit
        </button>

      </div>

      {
        filteredCompetitions.length > 0 ? (

          <>

            <div className="events-grid">

              {
                paginatedCompetitions.map((comp) => (

                  <div
                    className="glass-card event-card cyan-glow"
                    key={comp._id}
                  >

                    <img
                      src={comp.image}
                      alt={comp.title}
                      className="event-card-banner"
                    />

                    <div className="event-card-body">

                      {/* Header */}

                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          marginBottom: '10px',
                        }}
                      >

                        <span className="event-card-category">

                          {comp.category}

                        </span>

                        <span
                          className={`badge ${comp.status === 'accepted'
                            ? 'success'
                            : comp.status === 'rejected'
                              ? 'danger'
                              : 'warning'
                            }`}
                        >

                          {comp.status}

                        </span>

                      </div>

                      {/* Title */}

                      <h4 className="event-card-title">

                        {comp.title}

                      </h4>

                      {/* Description */}

                      <p className="event-card-desc">

                        {comp.description}

                      </p>

                      {/* Meta */}

                      <div className="event-meta-list">

                        <div className="event-meta-item">

                          <Trophy
                            size={14}
                            className="event-meta-icon"
                          />

                          <span>

                            Prize Pool:
                            {' '}

                            <strong>

                              {comp.prizePool}

                            </strong>

                          </span>

                        </div>

                        <div className="event-meta-item">

                          <Calendar
                            size={14}
                            className="event-meta-icon"
                          />

                          <span>

                            Batas Daftar:
                            {' '}

                            <strong
                              style={{
                                color:
                                  'var(--accent-rose)',
                              }}
                            >

                              {
                                new Date(
                                  comp.deadline
                                ).toLocaleDateString(
                                  'id-ID',
                                  {
                                    day: 'numeric',
                                    month: 'short',
                                    year: 'numeric',
                                  }
                                )
                              }

                            </strong>

                          </span>

                        </div>

                        <div className="event-meta-item">

                          <Globe
                            size={14}
                            className="event-meta-icon"
                          />

                          <span>

                            Penyelenggara:
                            {' '}

                            {comp.organizerName}

                          </span>

                        </div>

                      </div>

                      {/* Footer */}

                      <div className="event-card-footer">

                        <span
                          className={`badge ${comp.registrationFee === 'Free'
                            ? 'success'
                            : 'warning'
                            }`}
                        >

                          {
                            comp.registrationFee === 'Free'
                              ? 'Gratis'
                              : `Bayar: ${comp.registrationFee}`
                          }

                        </span>

                        <div className="btn-group">

                          <button
                            className="btn-action"
                            onClick={() =>
                              openDetailModal(comp)
                            }
                          >

                            <Eye size={15} />

                          </button>

                          <button
                            className="btn-action edit"
                            onClick={() =>
                              handleAccept(comp._id)
                            }
                          >

                            <CheckCircle size={15} />

                          </button>

                          <button
                            className="btn-action warning"
                            onClick={() =>
                              handleReject(comp._id)
                            }
                          >

                            <XCircle size={15} />

                          </button>

                          <button
                            className="btn-action delete"
                            onClick={() =>
                              handleDelete(
                                comp._id,
                                comp.title
                              )
                            }
                          >

                            <Trash2 size={15} />

                          </button>

                        </div>

                      </div>

                    </div>

                  </div>

                ))
              }

            </div>

            {/* Pagination */}

            {
              totalPages > 1 && (

                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'center',
                    gap: '10px',
                    marginTop: '2rem',
                    flexWrap: 'wrap',
                  }}
                >

                  {
                    Array.from({
                      length: totalPages,
                    }).map((_, index) => {

                      const page =
                        index + 1;

                      return (

                        <button
                          key={page}
                          onClick={() =>
                            setCurrentPage(page)
                          }
                          className={
                            currentPage === page
                              ? 'btn-primary'
                              : 'btn-secondary'
                          }
                        >

                          {page}

                        </button>

                      );

                    })
                  }

                </div>

              )
            }

          </>

        ) : (

          <div
            className="glass-card"
            style={{
              textAlign: 'center',
              padding: '5rem 1rem',
              color: 'var(--text-muted)',
            }}
          >

            <Trash2
              size={48}
              style={{
                marginBottom: '10px',
                opacity: 0.3,
              }}
            />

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

                {/* Banner & Title */}
                <img src={selectedCompetition.image} alt={selectedCompetition.title} className="event-card-banner mb-4" />
                <h2 className="text-xl font-bold mb-4">{selectedCompetition.title}</h2>
                <p className="mb-4">{selectedCompetition.description}</p>

                {/* Pending Edit */}
                {selectedCompetition.hasPendingEdit && selectedCompetition.pendingEditData && (
                  <div className="p-5 rounded-2xl bg-amber-500/10 border border-amber-500/20 mb-6">

                    <h3 className="text-amber-300 font-bold text-lg mb-4">
                      Pending Perubahan
                    </h3>

                    <div className="grid gap-4">

                      {Object.entries(selectedCompetition.pendingEditData).map(([key, value]) => {

                        const oldValue = selectedCompetition[key];
                        const newValue = value;

                        const normalizedOld = String(oldValue).trim();
                        const normalizedNew = String(newValue).trim();

                        if (normalizedOld === normalizedNew) return null;

                        return (
                          <div key={key} className="p-4 rounded-2xl border border-slate-700 bg-slate-900">

                            <p className="text-slate-300 text-sm capitalize mb-2 font-semibold">
                              {key}
                            </p>

                            <div className="mb-3">

                              <p className="text-red-400 text-xs font-bold mb-2">
                                SEBELUM
                              </p>

                              <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-200 break-words whitespace-pre-wrap">
                                {typeof oldValue === "object"
                                  ? JSON.stringify(oldValue, null, 2)
                                  : String(oldValue)}
                              </div>

                            </div>

                            <div>

                              <p className="text-emerald-400 text-xs font-bold mb-2">
                                SESUDAH
                              </p>

                              <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-200 break-words whitespace-pre-wrap">
                                {typeof newValue === "object"
                                  ? JSON.stringify(newValue, null, 2)
                                  : String(newValue)}
                              </div>

                            </div>

                          </div>
                        );

                      })}

                    </div>

                    <button
                      onClick={async () => {

                        try {

                          const res = await fetch(
                            `http://localhost:5000/api/competitions/accept-edit/${selectedCompetition._id}`,
                            {
                              method: "PATCH",
                              headers: {
                                Authorization: `Bearer ${localStorage.getItem("token")}`,
                                "Content-Type": "application/json",
                              },
                            }
                          );

                          const data = await res.json();

                          if (!res.ok) {
                            throw new Error(data.message);
                          }

                          alert("Edit accepted!");

                          window.location.reload();

                        } catch (err) {

                          alert(err.message);

                        }

                      }}
                      className="mt-4 px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
                    >
                      Accept Pending Edit
                    </button>

                  </div>
                )}

                {/* Other Info */}
                <div className="grid gap-2">
                  <p><strong>Kategori:</strong> {selectedCompetition.category}</p>
                  <p><strong>Prize Pool:</strong> {selectedCompetition.prizePool}</p>
                  <p><strong>Penyelenggara:</strong> {selectedCompetition.organizerName}</p>
                  <p><strong>Email:</strong> {selectedCompetition.organizerEmail}</p>
                  <p><strong>Deadline:</strong> {new Date(selectedCompetition.deadline).toLocaleDateString('id-ID')}</p>
                </div>

                {/* Requirements */}
                <div className="mt-4">
                  <h4 className="font-semibold mb-2">Requirements</h4>
                  <ul className="list-disc list-inside">
                    {selectedCompetition.requirements?.map((item, idx) => <li key={idx}>{item}</li>)}
                  </ul>
                </div>

                {/* Rules */}
                <div className="mt-4">
                  <h4 className="font-semibold mb-2">Rules</h4>
                  <ul className="list-disc list-inside">
                    {selectedCompetition.rules?.map((item, idx) => <li key={idx}>{item}</li>)}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}
    </div>
  )
}

export default EventManagement
