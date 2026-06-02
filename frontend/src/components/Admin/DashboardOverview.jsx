import React, { useEffect, useState } from 'react'

import {
  Users,
  Trophy,
  UsersRound,
  MessageSquare,
  Clock,
  ShieldCheck,
} from 'lucide-react'

function DashboardOverview({ setActiveTab }) {

  const [stats, setStats] =
    useState(null)

  const [categories, setCategories] =
    useState([])

  const [recentLogs, setRecentLogs] =
    useState([])

  // =========================
  // Fetch Dashboard Data
  // =========================

  useEffect(() => {

    const loadDashboard =
      async () => {

        try {

          const response =
            await fetch(
              'http://localhost:5000/api/admin/dashboard',
              {
                headers: {
                  Authorization:
                    `Bearer ${localStorage.getItem('token')}`,
                },
              }
            )

          const data =
            await response.json()

          setStats(data.stats)

          // =========================
          // Categories
          // =========================

          const totalCompetitions =
            data.stats.totalCompetitions || 1

          const formattedCategories =
            data.categories.map((cat, idx) => ({

              name:
                cat._id,

              count:
                cat.count,

              percentage:
                Math.round(
                  (cat.count / totalCompetitions) * 100
                ),

              color:
                idx % 2 === 0
                  ? 'purple'
                  : 'cyan',

            }))

          setCategories(
            formattedCategories
          )

          // =========================
          // Logs
          // =========================

          const formattedLogs =
            data.recentLogs.map((log, idx) => ({

              id:
                idx,

              title:
                log.title,

              desc:
                log.desc,

              time:
                new Date(
                  log.createdAt
                ).toLocaleString(
                  'id-ID'
                ),

              dotColor:

                log.type === 'user'
                  ? 'purple'

                : log.type === 'competition'
                  ? 'cyan'

                : 'pink',

            }))

          setRecentLogs(
            formattedLogs
          )

        } catch (error) {

          console.log(error)

        }

      }

    loadDashboard()

  }, [])

  // =========================
  // Dashboard Stats
  // =========================

  const dashboardStats = [

    {
      title: 'Total Pengguna',
      value: stats?.totalUsers || 0,
      icon: Users,
      colorClass: 'purple',
      tab: 'users',
    },

    {
      title: 'Kompetisi',
      value: stats?.totalCompetitions || 0,
      icon: Trophy,
      colorClass: 'cyan',
      tab: 'events',
    },

    {
      title: 'Kolaborasi Rooms',
      value: stats?.totalTeams || 0,
      icon: UsersRound,
      colorClass: 'pink',
      tab: 'teams',
    },

    {
      title: 'Post Komunitas',
      value: stats?.totalFeeds || 0,
      icon: MessageSquare,
      colorClass: 'amber',
      tab: 'feed',
    },

  ]

  return (

    <div>

      {/* Stats */}

      <div className="dashboard-grid">

        {
          dashboardStats.map((stat, idx) => {

            const Icon =
              stat.icon

            return (

              <div
                key={idx}
                className={`glass-card stat-card ${stat.colorClass}-glow`}
                onClick={() => setActiveTab(stat.tab)}
                style={{ cursor: 'pointer' }}
              >

                <div className="stat-card-left">

                  <span className="stat-card-title">
                    {stat.title}
                  </span>

                  <span className="stat-card-value">
                    {stat.value}
                  </span>

                </div>

                <div className={`stat-card-icon ${stat.colorClass}`}>

                  <Icon size={24} />

                </div>

              </div>

            )

          })
        }

      </div>

      {/* Analytics */}

      <div className="analytics-grid">

        {/* Category Distribution */}

        <div className="glass-card purple-glow">

          <div className="chart-header">

            <h3 className="chart-title">
              Distribusi Kategori Kompetisi
            </h3>

            <span
              style={{
                fontSize: '0.8rem',
                color: 'var(--accent-purple)',
                fontWeight: 600
              }}
            >

              Curation Insights

            </span>

          </div>

          <p
            style={{
              fontSize: '0.85rem',
              color: 'var(--text-secondary)',
              marginBottom: '1.5rem'
            }}
          >

            Data kategori kompetisi yang tersedia di Teemo.

          </p>

          <div className="visual-bar-chart">

            {
              categories.map((cat, idx) => (

                <div className="bar-row" key={idx}>

                  <div className="bar-label-group">

                    <span className="bar-label">
                      {cat.name}
                    </span>

                    <span className="bar-val">

                      {cat.count} Kompetisi ({cat.percentage}%)

                    </span>

                  </div>

                  <div className="bar-track">

                    <div
                      className={`bar-fill ${cat.color}`}
                      style={{
                        width: `${cat.percentage}%`
                      }}
                    />

                  </div>

                </div>

              ))
            }

          </div>

        </div>

        {/* Recent Activities */}

        <div className="glass-card cyan-glow">

          <div className="chart-header">

            <h3 className="chart-title">
              Aktivitas Sistem Terbaru
            </h3>

            <Clock
              size={16}
              className="event-meta-icon"
            />

          </div>

          <div
            className="timeline"
            style={{
              marginTop: '1rem'
            }}
          >

            {
              recentLogs.map((log) => (

                <div
                  className="timeline-item"
                  key={log.id}
                >

                  <div
                    className={`timeline-dot ${log.dotColor}`}
                  />

                  <div className="timeline-content">

                    <div className="timeline-header">

                      <span className="timeline-title">
                        {log.title}
                      </span>

                      <span className="timeline-time">
                        {log.time}
                      </span>

                    </div>

                    <span className="timeline-desc">
                      {log.desc}
                    </span>

                  </div>

                </div>

              ))
            }

          </div>

          <div
            style={{
              marginTop: '2rem',
              padding: '12px',
              background: 'rgba(16, 185, 129, 0.08)',
              border: '1px solid rgba(16, 185, 129, 0.2)',
              borderRadius: '12px',
              display: 'flex',
              alignItems: 'center',
              gap: '10px'
            }}
          >

            <ShieldCheck
              size={20}
              style={{
                color: 'var(--accent-emerald)',
                flexShrink: 0
              }}
            />

            <div
              style={{
                fontSize: '0.75rem',
                color: 'var(--text-secondary)'
              }}
            >

              <span
                style={{
                  fontWeight: 700,
                  color: '#fff',
                  display: 'block'
                }}
              >

                Sistem Operasional Normal

              </span>

              Seluruh sistem backend dan database berjalan normal.

            </div>

          </div>

        </div>

      </div>

    </div>

  )

}

export default DashboardOverview