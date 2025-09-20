import React from 'react'
import { BarChart3, Users, TrendingUp, DollarSign, Target, Home } from 'lucide-react'

const Sidebar = ({ activeView, onViewChange }) => {
  const navigation = [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'top-fans', label: 'Top Fans', icon: Users },
    { id: 'engagement-trends', label: 'Engagement Trends', icon: TrendingUp },
    { id: 'monetization', label: 'Monetization', icon: DollarSign },
    { id: 'growth', label: 'Growth Optimization', icon: Target },
  ]

  return (
    <aside className="w-64 bg-dark-surface border-r border-gray-700 p-6">
      <div className="mb-8">
        <div className="flex items-center gap-3">
          <BarChart3 className="w-8 h-8 text-accent" />
          <div>
            <h1 className="text-xl font-bold text-dark-text">Dune Social</h1>
            <p className="text-sm text-dark-text-secondary">Insights</p>
          </div>
        </div>
      </div>
      
      <nav className="space-y-2">
        {navigation.map((item) => {
          const Icon = item.icon
          return (
            <button
              key={item.id}
              onClick={() => onViewChange(item.id)}
              className={`nav-item w-full text-left ${
                activeView === item.id ? 'active' : 'text-dark-text-secondary hover:text-dark-text'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span>{item.label}</span>
            </button>
          )
        })}
      </nav>
    </aside>
  )
}

export default Sidebar