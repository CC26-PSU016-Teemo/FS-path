import React, { useState, useEffect } from 'react'
import Login from './pages/Login'
import MainDashboard from './pages/MainDashboard'

function App() {
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false)
  const [adminUser, setAdminUser] = useState(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Check if admin token/session exists in localStorage
    const savedToken = localStorage.getItem('teemo_admin_token')
    const savedUser = localStorage.getItem('teemo_admin_user')
    
    if (savedToken && savedUser) {
      setIsAdminLoggedIn(true)
      setAdminUser(JSON.parse(savedUser))
    }
    setIsLoading(false)
  }, [])

  const handleLoginSuccess = (user) => {
    localStorage.setItem('teemo_admin_token', 'mock-admin-jwt-token-' + Date.now())
    localStorage.setItem('teemo_admin_user', JSON.stringify(user))
    setAdminUser(user)
    setIsAdminLoggedIn(true)
  }

  const handleLogout = () => {
    localStorage.removeItem('teemo_admin_token')
    localStorage.removeItem('teemo_admin_user')
    setAdminUser(null)
    setIsAdminLoggedIn(false)
  }

  if (isLoading) {
    return (
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        height: '100vh',
        backgroundColor: '#090d16',
        color: '#f3f4f6',
        fontFamily: "'Plus Jakarta Sans', sans-serif"
      }}>
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '15px'
        }}>
          <div style={{
            width: '40px',
            height: '40px',
            border: '3px solid rgba(139, 92, 246, 0.1)',
            borderTop: '3px solid #8b5cf6',
            borderRadius: '50%',
            animation: 'spin 1s linear infinite'
          }} />
          <span style={{ fontSize: '0.9rem', color: '#9ca3af', fontWeight: 500 }}>Memuat Panel Admin...</span>
        </div>
        <style>{`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}</style>
      </div>
    )
  }

  return (
    <>
      {isAdminLoggedIn ? (
        <MainDashboard adminUser={adminUser} onLogout={handleLogout} />
      ) : (
        <Login onLoginSuccess={handleLoginSuccess} />
      )}
    </>
  )
}

export default App
