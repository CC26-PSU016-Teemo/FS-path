import React, { useState } from 'react'
import { Lock, Mail, ShieldAlert, Award } from 'lucide-react'

function Login({ onLoginSuccess }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')
    setIsSubmitting(true)

    // Simulate server response delay
    setTimeout(() => {
      // Validate credentials (mock admin)
      if (email.trim() === 'admin@teemo.com' && password === 'admin123') {
        const mockAdminUser = {
          fullName: 'Alexander Teemo',
          username: 'alex_admin',
          email: 'admin@teemo.com',
          avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
          role: 'Super Admin'
        }
        onLoginSuccess(mockAdminUser)
      } else {
        setError('Email atau password admin salah! Gunakan kredensial demo di bawah.')
      }
      setIsSubmitting(false)
    }, 800)
  }

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-logo-section">
          <div className="login-logo-icon">🎯</div>
          <h1 className="login-logo-title">Teemo Admin</h1>
          <p className="login-subtitle">Silakan masuk untuk mengelola portal event & kolaborasi</p>
        </div>

        {error && (
          <div className="login-error-box">
            <ShieldAlert size={18} style={{ marginRight: '8px', flexShrink: 0, display: 'inline-block', verticalAlign: 'middle' }} />
            <span style={{ verticalAlign: 'middle' }}>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="login-form">
          <div className="form-group">
            <label className="form-label" htmlFor="login-email">Email Admin</label>
            <div style={{ position: 'relative' }}>
              <span className="search-icon"><Mail size={18} /></span>
              <input
                id="login-email"
                type="email"
                className="search-input"
                placeholder="admin@teemo.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                disabled={isSubmitting}
                style={{ paddingLeft: '2.5rem' }}
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="login-password">Password</label>
            <div style={{ position: 'relative' }}>
              <span className="search-icon"><Lock size={18} /></span>
              <input
                id="login-password"
                type="password"
                className="search-input"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                disabled={isSubmitting}
                style={{ paddingLeft: '2.5rem' }}
              />
            </div>
          </div>

          <button type="submit" className="login-btn" disabled={isSubmitting}>
            {isSubmitting ? 'Memverifikasi...' : 'Masuk ke Dashboard'}
          </button>
        </form>

        <div style={{ 
          marginTop: '1rem',
          padding: '1rem',
          background: 'rgba(255, 255, 255, 0.02)',
          borderRadius: '12px',
          border: '1px dashed rgba(255, 255, 255, 0.1)',
          fontSize: '0.8rem',
          color: 'var(--text-secondary)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--accent-cyan)', fontWeight: 600, marginBottom: '4px' }}>
            <Award size={14} />
            <span>Kredensial Demo Admin:</span>
          </div>
          <p style={{ margin: '2px 0' }}>• Email: <strong style={{ color: '#fff' }}>admin@teemo.com</strong></p>
          <p style={{ margin: '2px 0' }}>• Password: <strong style={{ color: '#fff' }}>admin123</strong></p>
        </div>
      </div>
    </div>
  )
}

export default Login
