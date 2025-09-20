import React, { useState } from 'react'
import { DollarSign, TrendingUp, Users, Target } from 'lucide-react'

const MonetizationScoring = () => {
  const [selectedSegment, setSelectedSegment] = useState('high')

  const monetizationSegments = {
    high: [
      { 
        username: '@cryptowhale42', 
        score: 95, 
        revenue_potential: '$450', 
        conversion_probability: 85,
        engagement_score: 92,
        platform: 'Twitter'
      },
      { 
        username: '@defi_explorer', 
        score: 92, 
        revenue_potential: '$420', 
        conversion_probability: 82,
        engagement_score: 89,
        platform: 'Farcaster'
      },
      { 
        username: '@web3_builder', 
        score: 90, 
        revenue_potential: '$380', 
        conversion_probability: 80,
        engagement_score: 87,
        platform: 'Twitter'
      },
    ],
    medium: [
      { 
        username: '@nft_collector', 
        score: 75, 
        revenue_potential: '$280', 
        conversion_probability: 65,
        engagement_score: 72,
        platform: 'Twitter'
      },
      { 
        username: '@dao_voter', 
        score: 73, 
        revenue_potential: '$260', 
        conversion_probability: 62,
        engagement_score: 70,
        platform: 'Farcaster'
      },
    ],
    low: [
      { 
        username: '@casual_user', 
        score: 45, 
        revenue_potential: '$120', 
        conversion_probability: 35,
        engagement_score: 48,
        platform: 'Twitter'
      },
    ]
  }

  const insights = [
    {
      title: 'Premium Content Subscribers',
      potential: 24,
      revenue: '$8,640',
      icon: Users,
      description: 'High-engagement users likely to pay for exclusive content'
    },
    {
      title: 'Course/Workshop Attendees',
      potential: 18,
      revenue: '$5,400',
      icon: Target,
      description: 'Users interested in educational content and skill development'
    },
    {
      title: 'One-on-One Consultations',
      potential: 8,
      revenue: '$4,800',
      icon: TrendingUp,
      description: 'Top fans willing to pay premium for personal guidance'
    },
    {
      title: 'Community Membership',
      potential: 156,
      revenue: '$14,040',
      icon: DollarSign,
      description: 'Broad audience suitable for tiered membership offerings'
    }
  ]

  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <h1 className="text-3xl font-semibold text-dark-text mb-2">Monetization Scoring</h1>
        <p className="text-dark-text-secondary">
          Identify high-potential community members for targeted monetization strategies.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {insights.map((insight, index) => {
          const Icon = insight.icon
          return (
            <div key={index} className="dashboard-card hover:bg-gray-800 transition-colors duration-200">
              <div className="flex items-center justify-between mb-4">
                <Icon className="w-6 h-6 text-accent" />
                <span className="text-green-400 text-sm font-medium">+{insight.potential}</span>
              </div>
              <div>
                <h3 className="text-lg font-medium text-dark-text mb-2">{insight.title}</h3>
                <div className="text-2xl font-bold text-accent mb-2">{insight.revenue}</div>
                <p className="text-sm text-dark-text-secondary">{insight.description}</p>
              </div>
            </div>
          )
        })}
      </div>

      <div className="dashboard-card">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
          <h3 className="text-xl font-medium text-dark-text">Monetization Segments</h3>
          <div className="flex gap-2">
            {Object.keys(monetizationSegments).map((segment) => (
              <button
                key={segment}
                onClick={() => setSelectedSegment(segment)}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
                  selectedSegment === segment
                    ? 'bg-accent text-white'
                    : 'bg-dark-bg text-dark-text-secondary hover:text-dark-text'
                }`}
              >
                {segment.charAt(0).toUpperCase() + segment.slice(1)} Potential
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          {monetizationSegments[selectedSegment].map((user, index) => (
            <div key={index} className="flex items-center justify-between p-4 bg-dark-bg rounded-lg">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-dark-card flex items-center justify-center">
                  <span className="text-lg">👤</span>
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-dark-text font-medium">{user.username}</span>
                    <span className="text-xs text-dark-text-secondary bg-dark-card px-2 py-1 rounded">
                      {user.platform}
                    </span>
                  </div>
                  <div className="text-sm text-dark-text-secondary">
                    Monetization Score: {user.score}/100
                  </div>
                </div>
              </div>
              
              <div className="flex items-center gap-6">
                <div className="text-right">
                  <div className="text-dark-text-secondary text-sm">Revenue Potential</div>
                  <div className="text-accent font-bold">{user.revenue_potential}</div>
                </div>
                
                <div className="text-right">
                  <div className="text-dark-text-secondary text-sm">Conversion %</div>
                  <div className="text-green-400 font-bold">{user.conversion_probability}%</div>
                </div>
                
                <div className="w-20">
                  <div className="bg-dark-card rounded-full h-2">
                    <div 
                      className="bg-accent h-2 rounded-full transition-all duration-300"
                      style={{ width: `${user.score}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="dashboard-card">
          <h3 className="text-xl font-medium text-dark-text mb-4">Conversion Funnel</h3>
          <div className="space-y-4">
            {[
              { stage: 'Total Audience', count: 12547, percentage: 100 },
              { stage: 'Engaged Users', count: 3762, percentage: 30 },
              { stage: 'High Potential', count: 376, percentage: 3 },
              { stage: 'Ready to Convert', count: 125, percentage: 1 },
            ].map((stage, index) => (
              <div key={index} className="flex items-center justify-between">
                <span className="text-dark-text">{stage.stage}</span>
                <div className="flex items-center gap-3">
                  <div className="w-32 bg-dark-bg rounded-full h-2">
                    <div 
                      className="bg-accent h-2 rounded-full transition-all duration-300"
                      style={{ width: `${stage.percentage}%` }}
                    ></div>
                  </div>
                  <span className="text-accent font-medium w-16 text-right">{stage.count.toLocaleString()}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="dashboard-card">
          <h3 className="text-xl font-medium text-dark-text mb-4">Recommended Actions</h3>
          <div className="space-y-4">
            <div className="p-4 bg-accent/10 border border-accent/20 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <Target className="w-4 h-4 text-accent" />
                <span className="text-accent font-medium">Priority Action</span>
              </div>
              <p className="text-dark-text text-sm">
                Launch exclusive content tier for top 24 high-potential users. Estimated revenue: $8,640/month
              </p>
            </div>
            
            <div className="p-4 bg-dark-bg rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <TrendingUp className="w-4 h-4 text-green-400" />
                <span className="text-green-400 font-medium">Growth Opportunity</span>
              </div>
              <p className="text-dark-text text-sm">
                Create educational workshop series targeting medium-potential segment (73 users)
              </p>
            </div>
            
            <div className="p-4 bg-dark-bg rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <Users className="w-4 h-4 text-blue-400" />
                <span className="text-blue-400 font-medium">Community Building</span>
              </div>
              <p className="text-dark-text text-sm">
                Implement tiered membership system to capture broader audience monetization
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default MonetizationScoring