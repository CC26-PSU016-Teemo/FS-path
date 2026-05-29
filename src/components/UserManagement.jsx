import React, { useState } from 'react'
import { Search, UserCheck, ShieldAlert, UserX, UserPlus, Filter } from 'lucide-react'

const initialUsers = [
  { id: '1', fullName: 'Marcellinus Alfrits', username: 'marcel_dev', email: 'marcellinus@teemo.com', role: 'admin', location: 'Jakarta', skills: ['React', 'Node.js', 'MongoDB'], avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80' },
  { id: '2', fullName: 'Marselino Adneldo', username: 'marsel_web', email: 'marselino@teemo.com', role: 'admin', location: 'Bandung', skills: ['Tailwind CSS', 'Vite', 'React Router'], avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80' },
  { id: '3', fullName: 'Muhamad Fadhil Najib', username: 'fadhil_ai', email: 'fadhil@teemo.com', role: 'user', location: 'Yogyakarta', skills: ['Python', 'scikit-learn', 'TensorFlow'], avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&auto=format&fit=crop&q=80' },
  { id: '4', fullName: 'Vincent Nuridzati', username: 'vincent_ai', email: 'vincent@teemo.com', role: 'user', location: 'Surabaya', skills: ['Data Pipelines', 'Machine Learning', 'Pandas'], avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80' },
  { id: '5', fullName: 'Alma Wulan', username: 'alma_ds', email: 'alma@teemo.com', role: 'user', location: 'Semarang', skills: ['Data Exploration', 'SQL', 'Seaborn'], avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80' },
  { id: '6', fullName: 'Cendikia Permata', username: 'cendi_ds', email: 'cendi@teemo.com', role: 'user', location: 'Malang', skills: ['Data Analytics', 'Matplotlib', 'Jupyter'], avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&auto=format&fit=crop&q=80' },
  { id: '7', fullName: 'Raisa Pratama', username: 'raisa_design', email: 'raisa@design.com', role: 'user', location: 'Bali', skills: ['Figma', 'UI/UX Research', 'Wireframing'], avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80' }
]

function UserManagement() {
  const [users, setUsers] = useState(initialUsers)
  const [search, setSearch] = useState('')
  const [roleFilter, setRoleFilter] = useState('all')

  // Live filter users
  const filteredUsers = users.filter(user => {
    const matchesSearch = 
      user.fullName.toLowerCase().includes(search.toLowerCase()) ||
      user.username.toLowerCase().includes(search.toLowerCase()) ||
      user.email.toLowerCase().includes(search.toLowerCase()) ||
      user.skills.some(skill => skill.toLowerCase().includes(search.toLowerCase()))

    const matchesRole = roleFilter === 'all' || user.role === roleFilter

    return matchesSearch && matchesRole
  })

  // Promote / Demote handler
  const handleToggleRole = (userId) => {
    setUsers(users.map(user => {
      if (user.id === userId) {
        const newRole = user.role === 'admin' ? 'user' : 'admin'
        alert(`Perubahan Role: ${user.fullName} sekarang menjadi ${newRole === 'admin' ? 'Admin' : 'Standard User'}`)
        return { ...user, role: newRole }
      }
      return user
    }))
  }

  // Suspend/Delete handler
  const handleSuspendUser = (userId, name) => {
    if (window.confirm(`Apakah Anda yakin ingin menangguhkan (suspend) user "${name}"? Akses login mereka akan dinonaktifkan.`)) {
      setUsers(users.filter(user => user.id !== userId))
      alert(`User "${name}" berhasil ditangguhkan dari sistem.`)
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
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
            style={{ padding: '0.55rem 1.5rem 0.55rem 0.75rem', background: 'var(--bg-secondary)', border: '1px solid var(--border-glass)', borderRadius: '12px', color: '#fff' }}
          >
            <option value="all">Semua Role</option>
            <option value="admin">Admin</option>
            <option value="user">Standard User</option>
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
                <th>Role</th>
                <th>Lokasi</th>
                <th>Keahlian (Skills)</th>
                <th style={{ textAlign: 'right' }}>Aksi Moderasi</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map((user) => (
                <tr key={user.id}>
                  <td>
                    <div className="user-cell">
                      <img src={user.avatar} alt={user.fullName} className="user-cell-avatar" />
                      <div className="user-cell-info">
                        <span className="user-cell-name">{user.fullName}</span>
                        <span className="user-cell-username">@{user.username}</span>
                      </div>
                    </div>
                  </td>
                  <td>{user.email}</td>
                  <td>
                    <span className={`badge ${user.role}`}>
                      {user.role === 'admin' ? 'Admin' : 'User'}
                    </span>
                  </td>
                  <td>{user.location}</td>
                  <td>
                    <div style={{ display: 'flex', gap: '5px', flexWrap: 'wrap' }}>
                      {user.skills.map((skill, idx) => (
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
                      <button 
                        onClick={() => handleToggleRole(user.id)}
                        className="btn-action edit"
                        title={user.role === 'admin' ? 'Turunkan menjadi User biasa' : 'Promosikan menjadi Admin'}
                      >
                        <UserCheck size={16} />
                      </button>
                      <button 
                        onClick={() => handleSuspendUser(user.id, user.fullName)}
                        className="btn-action delete"
                        title="Tangguhkan Akun"
                      >
                        <UserX size={16} />
                      </button>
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
