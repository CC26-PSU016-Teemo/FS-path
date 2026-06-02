import React, { useEffect, useState } from 'react'

import { Search, UserX, RotateCcw, Filter, } from 'lucide-react'

function UserManagement() {
  const [users, setUsers] = useState([])

  const [search, setSearch] = useState('')

  const [statusFilter, setStatusFilter] = useState('all')

  useEffect(() => {

    const loadUsers =
      async () => {
        try {
          const response =
            await fetch(
              'http://localhost:5000/api/auth/admin/all',
              {
                headers: {
                  Authorization:
                    `Bearer ${localStorage.getItem('token')}`,
                },
              }
            )
          const data = await response.json()
          setUsers(data.users)
        } catch (error) {
          console.log(error)
        }
      }
    loadUsers()
  }, [])

  // Live filter users
  const filteredUsers =
    users.filter((user) => {

      const matchesSearch = user.fullName?.toLowerCase().includes(search.toLowerCase()) ||
        user.username?.toLowerCase().includes(search.toLowerCase()) ||
        user.email?.toLowerCase().includes(search.toLowerCase())
      const matchesStatus = statusFilter === 'all' || (statusFilter === 'active' && !user.isDeleted) || (statusFilter === 'suspended' && user.isDeleted)

      return (
        matchesSearch &&
        matchesStatus
      )

    })

  // Suspend/Delete handler
  const handleSuspendUser =
    async (id, name) => {
      const confirmSuspend =
        window.confirm(
          `Suspend user "${name}" ?`
        )
      if (!confirmSuspend) return

      try {
        const response =
          await fetch(
            `http://localhost:5000/api/auth/suspend/${id}`,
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
        setUsers(
          users.map((user) => {
            if (
              user._id === id
            ) {
              return {
                ...user,
                isDeleted: true,
              }
            }
            return user
          })
        )
      } catch (error) {
        console.log(error)
      }
    }

  // Restore Handler Akun
  const handleRestoreUser =
    async (id, name) => {

      const confirmRestore =
        window.confirm(
          `Pulihkan user "${name}" ?`
        )

      if (!confirmRestore) return
      try {

        const response =
          await fetch(
            `http://localhost:5000/api/auth/restore/${id}`,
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
        setUsers(
          users.map((user) => {
            if (
              user._id === id
            ) {
              return {
                ...user,
                isDeleted: false,
              }
            }
            return user
          })
        )
      } catch (error) {
        console.log(error)
      }
    }

  return (
    <div className="glass-card purple-glow">
      <div className="chart-header" style={{ marginBottom: '1.5rem' }}>
        <h3 className="chart-title">Pengelolaan Akun Pengguna</h3>
        <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
          Total Terfilter: <strong style={{ color: 'var(--accent-purple)' }}>{filteredUsers.length}</strong> / {users.length}
        </span>
      </div>

      {/* Control bar: Search & Filters */}
      <div className="controls-bar">
        <div className="search-wrapper">
          <span className="search-icon"><Search size={18} /></span>
          <input
            type="text"
            className="search-input"
            placeholder="Cari user berdasarkan nama, username, email, atau skill..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
          <span style={{ display: 'flex', color: 'var(--text-secondary)' }}><Filter size={16} /></span>
          <select
            className="form-select"
            value={statusFilter}
            onChange={(e) =>
              setStatusFilter(e.target.value)
            }
            style={{
              padding: '0.55rem 1.5rem 0.55rem 0.75rem',
              background: 'var(--bg-secondary)',
              border: '1px solid var(--border-glass)',
              borderRadius: '12px',
              color: '#fff'
            }}
          >

            <option value="all"> Semua User </option>

            <option value="active"> Active </option>

            <option value="suspended"> Suspended </option>

          </select>
        </div>
      </div>

      {/* Table grid */}
      <div className="table-container">
        {filteredUsers.length > 0 ? (
          <table className="premium-table">
            <thead>
              <tr>
                <th>Pengguna</th>
                <th>Email</th>
                <th>Status</th>
                <th>Lokasi</th>
                <th>Keahlian (Skills)</th>
                <th style={{ textAlign: 'right' }}>Aksi Moderasi</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map((user) => (
                <tr key={user._id}>
                  <td>
                    <div className="user-cell">
                      <img src={user.profilePicture} alt={user.fullName} className="user-cell-avatar" />
                      <div className="user-cell-info">
                        <span className="user-cell-name">{user.fullName}</span>
                        <span className="user-cell-username">@{user.username}</span>
                      </div>
                    </div>
                  </td>
                  <td>{user.email}</td>
                  <td>
                    <span className={`badge ${user.isDeleted ? 'danger' : 'success'}`}>
                      {
                        user.isDeleted ? 'Suspended' : 'Active'
                      }
                    </span>
                  </td>
                  <td>{user.location}</td>
                  <td>
                    <div style={{ display: 'flex', gap: '5px', flexWrap: 'wrap' }}>
                      {user.skills?.map((skill, idx) => (
                        <span
                          key={idx}
                          style={{
                            fontSize: '0.7rem',
                            background: 'rgba(255,255,255,0.03)',
                            padding: '2px 8px',
                            borderRadius: '4px',
                            border: '1px solid rgba(255,255,255,0.05)',
                            color: 'var(--text-secondary)'
                          }}
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td style={{ textAlign: 'right' }}>
                    <div className="btn-group" style={{ justifyContent: 'flex-end' }}>
                      {
                        user.isDeleted ? (
                          <button onClick={() => handleRestoreUser(user._id, user.fullName)}
                            className="btn-action edit"
                            title="Pulihkan Akun"
                          >
                            <RotateCcw size={16} />
                          </button>
                        ) : (
                          <button onClick={() => handleSuspendUser(user._id, user.fullName)}
                            className="btn-action delete" title="Suspend Akun"
                          >
                            <UserX size={16} />
                          </button>

                        )
                      }
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div style={{
            textAlign: 'center',
            padding: '3rem 1rem',
            color: 'var(--text-muted)'
          }}>
            <UserX size={48} style={{ marginBottom: '10px', opacity: 0.3 }} />
            <p>Tidak ada pengguna yang cocok dengan kriteria pencarian Anda.</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default UserManagement
