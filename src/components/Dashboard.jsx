import React from 'react'
import { Users, TrendingUp, DollarSign, Target } from 'lucide-react'
import MetricCard from './MetricCard'
import EngagementChart from './EngagementChart'

const Dashboard = () => {
  const metrics = [
    {
      title: 'Total Fans',
      value: '12,547',
      change: '+12.5%',
      changeType: 'positive',
      icon: Users,
    },
    {
      title: 'Avg Engagement',
      value: '8.3%',
      change: '+2.1%',
      changeType: 'positive',
      icon: TrendingUp,
    },
    {
      title: 'Revenue Potential',
      value: '$24,890',
      change: '+18.2%',
      changeType: 'positive',
      icon: DollarSign,
    },
    {
      title: 'Growth Rate',
      value: '156%',
      change: '+5.4%',
      changeType: 'positive',
      icon: Target,
    },
  ]

  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <h1 className="text-3xl font-semibold text-dark-text mb-2">Dashboard</h1>
        <p className="text-dark-text-secondary">
          Uncover your most valuable community members and engagement trends.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {metrics.map((metric, index) => (
          <MetricCard key={index} {...metric} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="dashboard-card">
          <h3 className="text-xl font-medium text-dark-text mb-4">Engagement Overview</h3>
          <EngagementChart />
        </div>
        
        <div className="dashboard-card">
          <h3 className="text-xl font-medium text-dark-text mb-4">Top Performing Content</h3>
          <div className="space-y-4">
            {[
              { title: 'Web3 Gaming Discussion', engagement: '342 interactions', platform: 'Twitter' },
              { title: 'DeFi Protocol Analysis', engagement: '289 interactions', platform: 'Farcaster' },
              { title: 'NFT Market Insights', engagement: '256 interactions', platform: 'Twitter' },
            ].map((content, index) => (
              <div key={index} className="flex justify-between items-center p-3 bg-dark-bg rounded-md">
                <div>
                  <p className="text-dark-text font-medium">{content.title}</p>
                  <p className="text-sm text-dark-text-secondary">{content.platform}</p>
                </div>
                <span className="text-accent font-medium">{content.engagement}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard