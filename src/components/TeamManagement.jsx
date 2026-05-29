import React, { useState } from 'react'
import { UsersRound, Trash2, Search, ArrowRight, UserCheck, ShieldAlert, BadgeInfo } from 'lucide-react'

const initialTeams = [
  {
    id: '1',
    name: 'Alpha AI Team',
    description: 'Membangun platform AI pencarian kerja cerdas untuk fresh graduate berbasis collaborative filtering.',
    competitionName: 'AI Innovation Summit 2026',
    leader: 'Muhamad Fadhil Najib',
    members: [
      { name: 'Muhamad Fadhil Najib', role: 'Leader / AI Engineer', skills: ['Python', 'TensorFlow'] },
      { name: 'Vincent Nuridzati', role: 'AI Developer', skills: ['Data Pipelines', 'Pandas'] },
      { name: 'Raisa Pratama', role: 'UI/UX Designer', skills: ['Figma', 'Prototyping'] }
    ]
  },
  {
    id: '2',
    name: 'Web Dev Alliance',
    description: 'Merancang website portofolio interaktif multi-dimensi menggunakan React Three Fiber dan WebGL.',
    competitionName: 'Web Development Challenge',
    leader: 'Marselino Adneldo',
    members: [
      { name: 'Marselino Adneldo', role: 'Leader / Frontend', skills: ['Tailwind CSS', 'Vite'] },
      { name: 'Marcellinus Alfrits', role: 'Backend Dev', skills: ['Node.js', 'Express', 'MongoDB'] }
    ]
  },
  {
    id: '3',
    name: 'CyberGuardians',
    description: 'Tim fokus pada vulnerability assessment dan reverse engineering untuk tantangan CTF.',
    competitionName: 'Cyber Security CTF 2026',
    leader: 'Vincent Nuridzati',
    members: [
      { name: 'Vincent Nuridzati', role: 'Leader / Pen-tester', skills: ['Linux', 'Bash scripting'] },
      { name: 'Alma Wulan', role: 'Crypto Specialist', skills: ['SQL', 'Decryption'] },
      { name: 'Cendikia Permata', role: 'Network Forensic', skills: ['Wireshark', 'Python'] }
    ]
  },
  {
    id: '4',
    name: 'Data Insight Labs',
    description: 'Menganalisis tren ekonomi siber di Indonesia menggunakan data modeling & visualisasi matplotlib.',
    competitionName: 'Data Analytics Challenge',
    leader: 'Alma Wulan',
    members: [
      { name: 'Alma Wulan', role: 'Leader / Data Scientist', skills: ['Data Prep', 'SQL'] },
      { name: 'Cendikia Permata', role: 'Data Analyst', skills: ['Matplotlib', 'Jupyter'] }
    ]
  }
]

function TeamManagement() {
  const [teams, setTeams] = useState(initialTeams)
  const [search, setSearch] = useState('')

  // Live filter teams by team name or competition name
  const filteredTeams = teams.filter(team => {
    return (
      team.name.toLowerCase().includes(search.toLowerCase()) ||
      team.competitionName.toLowerCase().includes(search.toLowerCase()) ||
      team.leader.toLowerCase().includes(search.toLowerCase())
    )
  })

  // Dismiss / delete team
  const handleDismissTeam = (id, name) => {
    if (window.confirm(`Apakah Anda yakin ingin membubarkan room kolaborasi "${name}"? Seluruh riwayat chat di room akan dihapus.`)) {
      setTeams(teams.filter(team => team.id !== id))
      alert(`Room "${name}" berhasil dibubarkan.`)
    }
  }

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
            <div key={team.id} className="glass-card" style={{ padding: '1.5rem', background: 'rgba(255, 255, 255, 0.01)', border: '1px solid rgba(255, 255, 255, 0.05)', display: 'flex', flexDirection: 'column' }}>
              
              {/* Card Head */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
                <div>
                  <h4 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#fff' }}>{team.name}</h4>
                  <span style={{ fontSize: '0.75rem', color: 'var(--accent-pink)', fontWeight: 600 }}>🎯 {team.competitionName}</span>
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
                  Anggota Tim ({team.members.length} Orang)
                </span>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  {team.members.map((member, idx) => (
                    <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.8rem', padding: '4px 8px', background: 'rgba(255, 255, 255, 0.02)', borderRadius: '6px' }}>
                      <div>
                        <span style={{ fontWeight: 600, color: '#fff' }}>{member.name}</span>
                        <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', display: 'block' }}>{member.role}</span>
                      </div>
                      
                      {/* Skill tags */}
                      <div style={{ display: 'flex', gap: '4px' }}>
                        {member.skills.slice(0, 1).map((s, i) => (
                          <span key={i} style={{ fontSize: '0.65rem', background: 'rgba(236,72,153,0.08)', color: 'var(--accent-pink)', padding: '1px 6px', borderRadius: '4px', border: '1px solid rgba(236,72,153,0.1)' }}>
                            {s}
                          </span>
                        ))}
                        {member.skills.length > 1 && <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>+{member.skills.length - 1}</span>}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Card Footer Actions */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--border-glass)', paddingTop: '1rem', marginTop: 'auto' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                  <UserCheck size={14} className="event-meta-icon" />
                  <span>Ketua: <strong>{team.leader}</strong></span>
                </div>
                <button 
                  className="btn-action delete" 
                  onClick={() => handleDismissTeam(team.id, team.name)}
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
