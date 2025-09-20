import React, { useState } from 'react'
import Sidebar from './components/Sidebar'
import Dashboard from './components/Dashboard'
import TopFans from './components/TopFans'
import EngagementTrends from './components/EngagementTrends'
import MonetizationScoring from './components/MonetizationScoring'
import GrowthOptimization from './components/GrowthOptimization'

function App() {
  const [activeView, setActiveView] = useState('dashboard')

  const renderActiveView = () => {
    switch (activeView) {
      case 'dashboard':
        return <Dashboard />
      case 'top-fans':
        return <TopFans />
      case 'engagement-trends':
        return <EngagementTrends />
      case 'monetization':
        return <MonetizationScoring />
      case 'growth':
        return <GrowthOptimization />
      default:
        return <Dashboard />
    }
  }

  return (
    <div className="min-h-screen bg-dark-bg flex">
      <Sidebar activeView={activeView} onViewChange={setActiveView} />
      <main className="flex-1 overflow-y-auto">
        <div className="max-w-6xl mx-auto px-4 py-8 md:px-6 md:py-12">
          {renderActiveView()}
        </div>
      </main>
    </div>
  )
}

export default App