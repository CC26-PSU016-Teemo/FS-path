import React from 'react'
import { Users, Trophy, UsersRound, MessageSquare, ArrowUpRight, ArrowDownRight, Clock, ShieldCheck, ShieldAlert } from 'lucide-react'

function DashboardOverview({ setActiveTab }) {
  const stats = [
    { title: 'Total Pengguna', value: '1,284', trend: '+12.4%', isUp: true, icon: Users, colorClass: 'purple', tab: 'users' },
    { title: 'Kompetisi Aktif', value: '28', trend: '+4.8%', isUp: true, icon: Trophy, colorClass: 'cyan', tab: 'events' },
    { title: 'Kolaborasi Rooms', value: '186', trend: '+15.2%', isUp: true, icon: UsersRound, colorClass: 'pink', tab: 'teams' },
    { title: 'Post Komunitas', value: '648', trend: '-2.1%', isUp: false, icon: MessageSquare, colorClass: 'amber', tab: 'feed' },
  ]

  const categories = [
    { name: 'Artificial Intelligence', count: 8, percentage: 80, color: 'purple' },
    { name: 'Web Development', count: 6, percentage: 60, color: 'cyan' },
    { name: 'Mobile Development', count: 5, percentage: 50, color: 'cyan' },
    { name: 'Cybersecurity', count: 4, percentage: 40, color: 'amber' },
    { name: 'Data Science', count: 3, percentage: 30, color: 'amber' },
    { name: 'UI/UX Design', count: 2, percentage: 20, color: 'purple' },
  ]

  const recentLogs = [
    { id: 1, title: 'Registrasi User Baru', desc: 'Rian Hidayat mendaftar dengan skill React & Node.js', time: '5 menit yang lalu', type: 'user', dotColor: 'purple' },
    { id: 2, title: 'Event Baru Diajukan', desc: 'Hackfest UI/UX 2026 diajukan oleh Himpunan Mahasiswa', time: '18 menit yang lalu', type: 'event', dotColor: 'cyan' },
    { id: 3, title: 'Kolaborasi Terbentuk', desc: 'Tim "CyberGuard" berhasil membuat room untuk event Cyber CTF', time: '42 menit yang lalu', type: 'team', dotColor: 'pink' },
    { id: 4, title: 'Postingan Dilaporkan (Flagged)', desc: 'Post berisi link judi disensor otomatis oleh sistem', time: '1 jam yang lalu', type: 'moderation', dotColor: 'emerald' },
  ]

  return (
    <div>
      {/* 4 Stats Cards */}
      <div className="dashboard-grid">
        {stats.map((stat, idx) => {
          const Icon = stat.icon
          return (
            <div 
              key={idx} 
              className={`glass-card stat-card ${stat.colorClass}-glow`}
              onClick={() => setActiveTab(stat.tab)}
              style={{ cursor: 'pointer' }}
            >
              <div className="stat-card-left">
                <span className="stat-card-title">{stat.title}</span>
                <span className="stat-card-value">{stat.value}</span>
                <span className={`stat-card-trend ${stat.isUp ? 'up' : 'down'}`}>
                  {stat.isUp ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                  {stat.trend} dari bulan lalu
                </span>
              </div>
              <div className={`stat-card-icon ${stat.colorClass}`}>
                <Icon size={24} />
              </div>
            </div>
          )
        })}
      </div>

      {/* Main Charts & Side logs */}
      <div className="analytics-grid">
        {/* Left Side: Distribution */}
        <div className="glass-card purple-glow">
          <div className="chart-header">
            <h3 className="chart-title">Distribusi Kategori Kompetisi</h3>
            <span style={{ fontSize: '0.8rem', color: 'var(--accent-purple)', fontWeight: 600 }}>Curation Insights</span>
          </div>

          <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
            Data persebaran kategori lomba/kompetisi terkurasi di Teemo saat ini. Bidang AI dan Web Dev menduduki posisi teratas.
          </p>

          <div className="visual-bar-chart">
            {categories.map((cat, idx) => (
              <div className="bar-row" key={idx}>
                <div className="bar-label-group">
                  <span className="bar-label">{cat.name}</span>
                  <span className="bar-val">{cat.count} Kompetisi ({cat.percentage}%)</span>
                </div>
                <div className="bar-track">
                  <div 
                    className={`bar-fill ${cat.color}`} 
                    style={{ width: `${cat.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Side: Activity log */}
        <div className="glass-card cyan-glow">
          <div className="chart-header">
            <h3 className="chart-title">Aktivitas Sistem Terbaru</h3>
            <Clock size={16} className="event-meta-icon" />
          </div>

          <div className="timeline" style={{ marginTop: '1rem' }}>
            {recentLogs.map((log) => (
              <div className="timeline-item" key={log.id}>
                <div className={`timeline-dot ${log.dotColor}`} />
                <div className="timeline-content">
                  <div className="timeline-header">
                    <span className="timeline-title">{log.title}</span>
                    <span className="timeline-time">{log.time}</span>
                  </div>
                  <span className="timeline-desc">{log.desc}</span>
                </div>
              </div>
            ))}
          </div>

          <div style={{
            marginTop: '2rem',
            padding: '12px',
            background: 'rgba(16, 185, 129, 0.08)',
            border: '1px solid rgba(16, 185, 129, 0.2)',
            borderRadius: '12px',
            display: 'flex',
            alignItems: 'center',
            gap: '10px'
          }}>
            <ShieldCheck size={20} style={{ color: 'var(--accent-emerald)', flexShrink: 0 }} />
            <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
              <span style={{ fontWeight: 700, color: '#fff', display: 'block' }}>Sistem Operasional Normal</span>
              Seluruh integrasi API, sinkronisasi MongoDB & modul AI berjalan lancar.
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default DashboardOverview
