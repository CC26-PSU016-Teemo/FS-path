import React, { useState } from 'react'
import { Heart, MessageSquare, Trash2, Search, AlertTriangle, CheckCircle, ShieldAlert } from 'lucide-react'

const initialFeeds = [
  {
    id: '1',
    user: {
      name: "Raisa Pratama",
      role: "Product Designer",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
    },
    text: `Hai tim! Saya baru saja menyelesaikan desain UI/UX untuk dashboard analitik di Figma. Silakan beri masukan ya! Link: figma.com/file/teemo-dashboard-v2`,
    likes: 18,
    commentsCount: 4,
    createdAt: "2026-05-28T08:30:00.000Z",
    image: "https://images.unsplash.com/photo-1558655146-d09347e92766?w=600&q=80",
    isFlagged: false
  },
  {
    id: '2',
    user: {
      name: "Dewa Santoso",
      role: "Frontend Developer",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
    },
    text: `Sudah upload artikel baru tentang React 19 hooks, server actions, dan optimasi rendering di blog internal. Cek sekarang!`,
    likes: 24,
    commentsCount: 7,
    createdAt: "2026-05-27T11:15:00.000Z",
    image: null,
    isFlagged: false
  },
  {
    id: '3',
    user: {
      name: "Judi Gacor",
      role: "Spammer Bot",
      avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80",
    },
    text: `!!! PROMO DAHSYAT !!! Klik link ini untuk mendapatkan keuntungan instan hingga 100% tanpa modal slot gacor terpercaya: slot-gacor-jp.xyz`,
    likes: 0,
    commentsCount: 0,
    createdAt: "2026-05-27T14:40:00.000Z",
    image: "https://images.unsplash.com/photo-1596838132731-3301c3fd4317?w=600&q=80",
    isFlagged: true // flagged for automatic moderation alert
  },
  {
    id: '4',
    user: {
      name: "Agus Wijaya",
      role: "Backend Engineer",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80",
    },
    text: `API baru untuk notifikasi real-time via Socket.io sudah siap diuji. Mohon review PR endpoint /notifications ya guys!`,
    likes: 15,
    commentsCount: 3,
    createdAt: "2026-05-26T09:00:00.000Z",
    image: null,
    isFlagged: false
  }
]

function FeedModeration() {
  const [feeds, setFeeds] = useState(initialFeeds)
  const [search, setSearch] = useState('')
  const [filterFlagged, setFilterFlagged] = useState('all')

  // Live filter feeds
  const filteredFeeds = feeds.filter(feed => {
    const matchesSearch = 
      feed.user.name.toLowerCase().includes(search.toLowerCase()) ||
      feed.text.toLowerCase().includes(search.toLowerCase())

    const matchesFlag = 
      filterFlagged === 'all' || 
      (filterFlagged === 'flagged' && feed.isFlagged) ||
      (filterFlagged === 'clean' && !feed.isFlagged)

    return matchesSearch && matchesFlag
  })

  // Delete feed handler
  const handleDeleteFeed = (id, author) => {
    if (window.confirm(`Apakah Anda yakin ingin menghapus postingan dari "${author}"? Tindakan ini akan menghapus post dari feed utama.`)) {
      setFeeds(feeds.filter(feed => feed.id !== id))
      alert(`Postingan berhasil dihapus.`)
    }
  }

  // Safe censor text
  const renderCensoredText = (text, isFlagged) => {
    if (!isFlagged) return text
    
    // Highlight spammy words
    const flaggedWords = ['slot gacor', 'slot-gacor-jp.xyz', 'PROMO DAHSYAT']
    let highlightedText = text
    
    flaggedWords.forEach(word => {
      highlightedText = highlightedText.replace(
        new RegExp(word, 'gi'), 
        `<span style="background: rgba(244, 63, 94, 0.2); color: var(--accent-rose); font-weight: 700; padding: 2px 6px; border-radius: 4px; border: 1px solid rgba(244, 63, 94, 0.4)">${word}</span>`
      )
    })
    
    return <span dangerouslySetInnerHTML={{ __html: highlightedText }} />
  }

  return (
    <div className="glass-card amber-glow">
      <div className="chart-header" style={{ marginBottom: '1.5rem' }}>
        <h3 className="chart-title">Moderasi Feed Komunitas</h3>
        <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
          Flagged Alerts: <strong style={{ color: 'var(--accent-rose)' }}>{feeds.filter(f => f.isFlagged).length} Post Terdeteksi AI</strong>
        </span>
      </div>

      {/* Controls: Search & Flag filters */}
      <div className="controls-bar">
        <div className="search-wrapper" style={{ maxWidth: '400px' }}>
          <span className="search-icon"><Search size={18} /></span>
          <input
            type="text"
            className="search-input"
            placeholder="Cari kata kunci postingan atau nama penulis..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
          <span style={{ display: 'flex', color: 'var(--text-secondary)' }}><ShieldAlert size={16} /></span>
          <select 
            className="form-select"
            value={filterFlagged}
            onChange={(e) => setFilterFlagged(e.target.value)}
            style={{ padding: '0.55rem 1.5rem 0.55rem 0.75rem', background: 'var(--bg-secondary)', border: '1px solid var(--border-glass)', borderRadius: '12px', color: '#fff' }}
          >
            <option value="all">Semua Post</option>
            <option value="flagged">🚨 Bahaya / Spam (Flagged)</option>
            <option value="clean">✅ Aman / Bersih</option>
          </select>
        </div>
      </div>

      {/* Dynamic Grid Layout */}
      {filteredFeeds.length > 0 ? (
        <div className="feed-grid" style={{ marginTop: '1rem' }}>
          {filteredFeeds.map((feed) => (
            <div 
              key={feed.id} 
              className="glass-card feed-card"
              style={{ 
                background: feed.isFlagged ? 'rgba(244, 63, 94, 0.02)' : 'rgba(255, 255, 255, 0.01)',
                borderColor: feed.isFlagged ? 'rgba(244, 63, 94, 0.2)' : 'var(--border-glass)'
              }}
            >
              
              {/* Alert Badge for flagged */}
              {feed.isFlagged && (
                <div style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '6px', 
                  fontSize: '0.75rem', 
                  background: 'rgba(244, 63, 94, 0.1)', 
                  color: 'var(--accent-rose)', 
                  padding: '6px 12px', 
                  borderRadius: '10px', 
                  border: '1px solid rgba(244, 63, 94, 0.2)',
                  marginBottom: '1rem',
                  fontWeight: 600
                }}>
                  <AlertTriangle size={14} />
                  <span>Sistem mendeteksi indikasi SPAM / Judi!</span>
                </div>
              )}

              {/* Author Row */}
              <div className="feed-author">
                <img src={feed.user.avatar} alt={feed.user.name} className="feed-author-avatar" />
                <div className="feed-author-info">
                  <span className="feed-author-name">{feed.user.name}</span>
                  <span className="feed-author-role">{feed.user.role}</span>
                </div>
              </div>

              {/* Feed Text */}
              <p className="feed-text" style={{ flex: 1 }}>
                {renderCensoredText(feed.text, feed.isFlagged)}
              </p>

              {/* Optional Post Image */}
              {feed.image && (
                <img src={feed.image} alt="Post Attachment" className="feed-image" />
              )}

              {/* Meta Stats & Delete Action */}
              <div className="feed-footer">
                <div className="feed-meta-group">
                  <span className="feed-meta-item"><Heart size={14} /> {feed.likes}</span>
                  <span className="feed-meta-item"><MessageSquare size={14} /> {feed.commentsCount}</span>
                </div>
                
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <span style={{ fontSize: '0.7rem' }}>
                    {new Date(feed.createdAt).toLocaleDateString('id-ID', { day: 'numeric', month: 'short' })}
                  </span>
                  
                  <button 
                    className="btn-action delete"
                    onClick={() => handleDeleteFeed(feed.id, feed.user.name)}
                    title="Hapus Postingan dari Feed"
                    style={{ width: '32px', height: '32px' }}
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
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
          <ShieldAlert size={48} style={{ marginBottom: '10px', opacity: 0.3 }} />
          <p>Tidak ada postingan yang sesuai kriteria moderasi Anda.</p>
        </div>
      )}
    </div>
  )
}

export default FeedModeration
