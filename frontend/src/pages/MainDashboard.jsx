import React, { useState } from 'react'
import Sidebar from '../components/Sidebar'
import Header from '../components/Header'
import DashboardOverview from '../components/DashboardOverview'
import UserManagement from '../components/UserManagement'
import EventManagement from '../components/EventManagement'
import TeamManagement from '../components/TeamManagement'
import FeedModeration from '../components/FeedModeration'

function MainDashboard({ adminUser, onLogout }) {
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
    <div className="admin-layout">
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

export default MainDashboard
