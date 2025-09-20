import React from 'react'

const MetricCard = ({ title, value, change, changeType, icon: Icon }) => {
  return (
    <div className="metric-card animate-slide-up">
      <div className="flex items-center justify-between mb-4">
        <Icon className="w-6 h-6 text-accent" />
        <span className={`text-sm font-medium ${
          changeType === 'positive' ? 'text-green-400' : 'text-red-400'
        }`}>
          {change}
        </span>
      </div>
      <div>
        <h3 className="text-2xl font-bold text-dark-text mb-1">{value}</h3>
        <p className="text-dark-text-secondary text-sm">{title}</p>
      </div>
    </div>
  )
}

export default MetricCard