import { useState } from 'react'
import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'
import DashboardSummary from './components/DashboardSummary'
import InsightsPanel from './components/InsightsPanel'
import CoachingPanel from './components/CoachingPanel'
import NextBestActions from './components/NextBestActions'
import ComplianceAlerts from './components/ComplianceAlerts'
import ChatbotUI from './components/ChatbotUI'

export default function App() {
  const [activeMenu, setActiveMenu] = useState('dashboard')

  const renderContent = () => {
    switch (activeMenu) {
      case 'dashboard':
        return (
          <>
            <DashboardSummary />
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <InsightsPanel />
              <ComplianceAlerts />
            </div>
            <CoachingPanel />
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <NextBestActions />
              <ChatbotUI />
            </div>
          </>
        )
      case 'insights':
        return (
          <>
            <h1 className="text-3xl font-bold text-gray-900 mb-6">📊 Insights</h1>
            <InsightsPanel />
            <DashboardSummary />
          </>
        )
      case 'coaching':
        return (
          <>
            <h1 className="text-3xl font-bold text-gray-900 mb-6">🎯 Coaching</h1>
            <CoachingPanel />
            <NextBestActions />
          </>
        )
      case 'compliance':
        return (
          <>
            <h1 className="text-3xl font-bold text-gray-900 mb-6">✅ Compliance</h1>
            <ComplianceAlerts />
          </>
        )
      case 'chatbot':
        return (
          <>
            <h1 className="text-3xl font-bold text-gray-900 mb-6">💬 Chatbot Assistant</h1>
            <ChatbotUI />
          </>
        )
      default:
        return <DashboardSummary />
    }
  }

  return (
    <div className="flex flex-col h-screen bg-gray-100">
      <Navbar />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar activeMenu={activeMenu} setActiveMenu={setActiveMenu} />
        <main className="flex-1 overflow-y-auto p-8">
          {renderContent()}
        </main>
      </div>
    </div>
  )
}
