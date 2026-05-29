import React, { useState, useEffect } from 'react'
import { Menu, X, Calendar, Bell, ChevronDown } from 'lucide-react'

function Header({ title, adminUser, onLogout, isSidebarCollapsed, toggleSidebar }) {
  const [time, setTime] = useState(new Date())

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])

  // Format date and time beautifully in Indonesian
  const formatDateTime = () => {
    const options = { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    }
    const dateStr = time.toLocaleDateString('id-ID', options)
    const timeStr = time.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit', second: '2-digit' })
    return `${dateStr} • ${timeStr} WIB`
  }

  return (
    <header className="header">
      <div className="header-left">
        <button 
          onClick={toggleSidebar} 
          className="sidebar-toggle"
          aria-label={isSidebarCollapsed ? 'Buka Sidebar' : 'Tutup Sidebar'}
        >
          {isSidebarCollapsed ? <Menu size={20} /> : <X size={20} />}
        </button>
        <h2 className="header-title">{title}</h2>
      </div>

      <div className="header-right">
        {/* Dynamic ticking clock & date */}
        <div className="header-date">
          <Calendar size={14} style={{ marginRight: '6px', display: 'inline-block', verticalAlign: 'middle' }} />
          <span style={{ verticalAlign: 'middle' }}>{formatDateTime()}</span>
        </div>

        {/* Notifications Mock Indicator */}
        <div style={{ position: 'relative', cursor: 'pointer', display: 'flex' }}>
          <div style={{
            background: 'var(--bg-secondary)',
            border: '1px solid var(--border-glass)',
            padding: '8px',
            borderRadius: '50%',
            color: 'var(--text-secondary)'
          }}>
            <Bell size={18} />
          </div>
          <span style={{
            position: 'absolute',
            top: '-2px',
            right: '-2px',
            width: '8px',
            height: '8px',
            background: 'var(--accent-pink)',
            borderRadius: '50%',
            boxShadow: '0 0 10px var(--accent-pink)'
          }} />
        </div>

        {/* Admin Profile Details */}
        <div className="admin-profile">
          <img 
            src={adminUser?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80'} 
            alt="Admin Profile" 
            className="admin-avatar"
          />
          <div className="admin-info">
            <span className="admin-name">{adminUser?.fullName || 'Alexander'}</span>
            <span className="admin-role">{adminUser?.role || 'Super Admin'}</span>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header
