import React, { useEffect, useState } from 'react'
import { UsersRound, Trash2, Search, UserCheck } from 'lucide-react'

function TeamManagement() {

  const [teams, setTeams] = useState([])
  const [search, setSearch] = useState('')

  useEffect(() => {

    const loadTeams = async () => {

      try {

        const response =
          await fetch(
            'http://localhost:5000/api/team'
          )

        const data =
          await response.json()

        setTeams(data.teams)

      } catch (error) {

        console.log(error)

      }

    }

    loadTeams()

  }, [])

  const handleDismissTeam =
    async (id, name) => {

      const confirmDelete =
        window.confirm(
          `Apakah Anda yakin ingin membubarkan room kolaborasi "${name}" ?`
        )

      if (!confirmDelete)
        return

      try {

        const response =
          await fetch(
            `http://localhost:5000/api/team/${id}`,
            {
              method: 'DELETE',

              headers: {

                Authorization:
                  `Bearer ${localStorage.getItem('token')}`,

              },

            }
          )

        const data =
          await response.json()

        alert(data.message)

        setTeams(

          teams.filter(
            (team) =>
              team._id !== id
          )

        )

      } catch (error) {

        console.log(error)

      }

    }

  const filteredTeams =
    teams.filter((team) => {

      const teamName =
        team.teamName || ''

      const competitionName =
        team.competition?.title || ''

      const captainName =
        team.captain?.fullName || ''

      return (

        teamName
          .toLowerCase()
          .includes(
            search.toLowerCase()
          )

        ||

        competitionName
          .toLowerCase()
          .includes(
            search.toLowerCase()
          )

        ||

        captainName
          .toLowerCase()
          .includes(
            search.toLowerCase()
          )

      )

    })

  return (
    <div className="glass-card pink-glow">
      <div className="chart-header" style={{ marginBottom: '1.5rem' }}>
        <h3 className="chart-title">Kolaborasi Rooms & Team Tracking</h3>
        <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
          Total Terpantau: <strong style={{ color: 'var(--accent-pink)' }}>{filteredTeams.length} Room Aktif</strong>
        </span>
      </div>

      {/* Control bar: Search */}
      <div className="controls-bar">
        <div className="search-wrapper" style={{ maxWidth: '450px' }}>
          <span className="search-icon"><Search size={18} /></span>
          <input
            type="text"
            className="search-input"
            placeholder="Cari berdasarkan nama tim, event target, atau ketua..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {/* Grid of Teams */}
      {filteredTeams.length > 0 ? (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '1.5rem', marginTop: '1rem' }}>
          {filteredTeams.map((team) => (
            <div key={team._id} className="glass-card" style={{ padding: '1.5rem', background: 'rgba(255, 255, 255, 0.01)', border: '1px solid rgba(255, 255, 255, 0.05)', display: 'flex', flexDirection: 'column' }}>

              {/* Card Head */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
                <div>
                  <h4 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#fff' }}>{team.name}</h4>
                  <span style={{ fontSize: '0.75rem', color: 'var(--accent-pink)', fontWeight: 600 }}>🎯 {team.competition?.title}</span>
                </div>
                <div style={{ display: 'flex', background: 'rgba(236, 72, 153, 0.1)', color: 'var(--accent-pink)', padding: '6px', borderRadius: '8px' }}>
                  <UsersRound size={18} />
                </div>
              </div>

              {/* Description */}
              <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '1.25rem', lineHeight: '1.4', flex: 1 }}>
                {team.description}
              </p>

              {/* Members List */}
              <div style={{ borderTop: '1px solid var(--border-glass)', paddingTop: '1rem', marginBottom: '1.25rem' }}>
                <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-muted)', fontWeight: 700, letterSpacing: '0.5px', display: 'block', marginBottom: '8px' }}>
                  Anggota Tim ({team.members?.length} Orang)
                </span>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  {
                    team.members?.map(
                      (member, idx) => (
                        <div
                          key={idx}
                          style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.8rem', padding: '4px 8px', background: 'rgba(255, 255, 255, 0.02)', borderRadius: '6px'}}
                        >
                          <div>
                            <span style={{fontWeight: 600, color: '#fff'}}>
                              {
                                member.fullName
                              }
                            </span>
                            <span style={{fontSize: '0.7rem', color: 'var(--text-muted)', display: 'block'}}>
                              @
                              {
                                member.username
                              }
                            </span>
                          </div>
                        </div>
                      )
                    )
                  }
                </div>
              </div>

              {/* Card Footer Actions */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--border-glass)', paddingTop: '1rem', marginTop: 'auto' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                  <UserCheck size={14} className="event-meta-icon" />
                  <span>Ketua: <strong>{team.captain?.fullName}</strong></span>
                </div>
                <button
                  className="btn-action delete"
                  onClick={() => handleDismissTeam(team._id, team.name)}
                  title="Bubarkan Room"
                  style={{ width: '32px', height: '32px' }}
                >
                  <Trash2 size={15} />
                </button>
              </div>

            </div>
          ))}
        </div>
      ) : (
        <div style={{
          textAlign: 'center',
          padding: '4rem 1rem',
          color: 'var(--text-muted)'
        }}>
          <UsersRound size={48} style={{ marginBottom: '10px', opacity: 0.3 }} />
          <p>Tidak ada room kolaborasi aktif yang cocok dengan kriteria pencarian Anda.</p>
        </div>
      )}
    </div>
  )
}

export default TeamManagement
