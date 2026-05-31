import React from 'react'
import { LayoutDashboard, Users, Trophy, UsersRound, MessageSquare, LogOut } from 'lucide-react'

function Sidebar({ activeTab, setActiveTab, isCollapsed }) {
  const menuItems = [
    { id: 'overview', label: 'Dashboard Overview', icon: LayoutDashboard },
    { id: 'users', label: 'Kelola Pengguna', icon: Users },
    { id: 'events', label: 'Kurasi Kompetisi', icon: Trophy },
    { id: 'teams', label: 'Kolaborasi Rooms', icon: UsersRound },
    { id: 'feed', label: 'Moderasi Feed', icon: MessageSquare },
  ]

  return (
    <aside className={`sidebar ${isCollapsed ? 'collapsed' : ''}`}>
      <div className="sidebar-logo">
        <div className="logo-icon">🎯</div>
        <span className="logo-text">Teemo Admin</span>
      </div>

      <ul className="sidebar-menu">
        {menuItems.map((item) => {
          const Icon = item.icon
          const isActive = activeTab === item.id

          return (
            <li key={item.id}>
              <button
                onClick={() => setActiveTab(item.id)}
                className={`menu-item ${isActive ? 'active' : ''}`}
                style={{ width: '100%', background: 'none', textAlign: 'left' }}
              >
                <span className="menu-item-icon">
                  <Icon size={20} />
                </span>
                <span className="menu-item-label">{item.label}</span>
              </button>
            </li>
          )
        })}
      </ul>

      <div style={{ padding: '1rem 0.75rem', borderTop: '1px solid var(--border-glass)' }}>
        <button
          onClick={() => {
            const confirmLogout = window.confirm('Apakah Anda yakin ingin logout?')
            if (!confirmLogout) return
            localStorage.removeItem('token')
            localStorage.removeItem('user')
            window.location.href = '/login'
          }}
          className="menu-item"
          style={{ width: '100%', background: 'none', textAlign: 'left', color: 'var(--accent-rose)' }}
        >
          <span className="menu-item-icon">
            <LogOut size={20} />
          </span>
          <span className="menu-item-label">Keluar Sistem</span>
        </button>
      </div>
    </aside>
  )
}

export default Sidebar
