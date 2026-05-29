import React, { useState } from 'react'
import Sidebar from '../components/Admin/Sidebar'
import Header from '../components/Admin/Header'
import DashboardOverview from '../components/Admin/DashboardOverview'
import UserManagement from '../components/Admin/UserManagement'
import EventManagement from '../components/Admin/EventManagement'
import TeamManagement from '../components/Admin/TeamManagement'
import FeedModeration from '../components/Admin/FeedModeration'

function AdminDashboard({ adminUser, onLogout }) {
  const [activeTab, setActiveTab] = useState('overview')
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false)

  const toggleSidebar = () => {
    setIsSidebarCollapsed(!isSidebarCollapsed)
  }

  // Get human-readable tab title
  const getTabTitle = () => {
    switch (activeTab) {
      case 'overview': return 'Ringkasan Dashboard'
      case 'users': return 'Kelola Pengguna (Users)'
      case 'events': return 'Kurasi Kompetisi (Events)'
      case 'teams': return 'Kolaborasi Rooms (Teams)'
      case 'feed': return 'Moderasi Feed Komunitas'
      default: return 'Teemo Admin'
    }
  }

  // Render active component
  const renderActiveComponent = () => {
    switch (activeTab) {
      case 'overview':
        return <DashboardOverview setActiveTab={setActiveTab} />
      case 'users':
        return <UserManagement />
      case 'events':
        return <EventManagement />
      case 'teams':
        return <TeamManagement />
      case 'feed':
        return <FeedModeration />
      default:
        return <DashboardOverview setActiveTab={setActiveTab} />
    }
  }

  return (
    <div className="admin-app">
      {/* Responsive Left Sidebar */}
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        isCollapsed={isSidebarCollapsed} 
      />

      {/* Main Content Area */}
      <div className={`main-content ${isSidebarCollapsed ? 'collapsed' : ''}`}>
        {/* Universal Top Header */}
        <Header 
          title={getTabTitle()} 
          adminUser={adminUser} 
          onLogout={onLogout} 
          isSidebarCollapsed={isSidebarCollapsed} 
          toggleSidebar={toggleSidebar} 
        />

        {/* Dynamic Body */}
        <div className="content-body">
          {renderActiveComponent()}
        </div>
      </div>
    </div>
  )
}

export default AdminDashboard
