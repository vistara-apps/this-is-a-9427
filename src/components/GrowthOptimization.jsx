import React, { useState } from 'react'
import { Target, TrendingUp, Users, Zap, ExternalLink } from 'lucide-react'

const GrowthOptimization = () => {
  const [selectedStrategy, setSelectedStrategy] = useState('lookalike')

  const strategies = {
    lookalike: {
      title: 'Lookalike Audience Targeting',
      description: 'Find new users similar to your top fans',
      platforms: ['Twitter', 'Farcaster'],
      potential_reach: 45000,
      estimated_cost: '$1,200',
      expected_conversion: '3.2%',
      timeline: '2-4 weeks'
    },
    content: {
      title: 'Content Amplification',
      description: 'Boost high-performing content to similar audiences',
      platforms: ['Twitter', 'Farcaster', 'LinkedIn'],
      potential_reach: 32000,
      estimated_cost: '$800',
      expected_conversion: '4.1%',
      timeline: '1-2 weeks'
    },
    influencer: {
      title: 'Micro-Influencer Partnerships',
      description: 'Collaborate with creators in your niche',
      platforms: ['All Platforms'],
      potential_reach: 28000,
      estimated_cost: '$2,000',
      expected_conversion: '5.8%',
      timeline: '4-6 weeks'
    }
  }

  const topFanProfiles = [
    {
      category: 'DeFi Enthusiasts',
      percentage: 35,
      characteristics: ['Active in DeFi protocols', 'High transaction volume', 'Educational content consumers'],
      growth_opportunity: 'High',
      platforms: ['Twitter', 'Farcaster']
    },
    {
      category: 'NFT Collectors',
      percentage: 28,
      characteristics: ['Regular NFT trading', 'Art and creativity focus', 'Community participation'],
      growth_opportunity: 'Medium',
      platforms: ['Twitter', 'Discord']
    },
    {
      category: 'DAO Contributors',
      percentage: 22,
      characteristics: ['Governance participation', 'Long-term holders', 'Technical discussions'],
      growth_opportunity: 'High',
      platforms: ['Farcaster', 'Twitter']
    },
    {
      category: 'Web3 Builders',
      percentage: 15,
      characteristics: ['Technical background', 'Early adopters', 'Protocol developers'],
      growth_opportunity: 'Medium',
      platforms: ['Twitter', 'GitHub']
    }
  ]

  const actionableInsights = [
    {
      title: 'Optimal Posting Times',
      insight: 'Your top fans are most active at 6 PM EST',
      action: 'Schedule premium content during this window',
      impact: '+23% engagement',
      icon: TrendingUp
    },
    {
      title: 'Content Preferences',
      insight: 'Educational content drives 67% higher engagement',
      action: 'Increase educational post frequency to 3x/week',
      impact: '+15% follower growth',
      icon: Target
    },
    {
      title: 'Platform Cross-Pollination',
      insight: '34% of Twitter fans are not on Farcaster',
      action: 'Create Farcaster-specific content strategy',
      impact: '+1,200 new followers',
      icon: Users
    },
    {
      title: 'Viral Content Formula',
      insight: 'Technical tutorials + community questions = high shares',
      action: 'Create weekly "Ask Me Anything" technical posts',
      impact: '+45% share rate',
      icon: Zap
    }
  ]

  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <h1 className="text-3xl font-semibold text-dark-text mb-2">Growth Optimization</h1>
        <p className="text-dark-text-secondary">
          Leverage top fan data to acquire similar high-quality audience members.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 dashboard-card">
          <h3 className="text-xl font-medium text-dark-text mb-6">Growth Strategies</h3>
          
          <div className="flex gap-2 mb-6">
            {Object.keys(strategies).map((key) => (
              <button
                key={key}
                onClick={() => setSelectedStrategy(key)}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
                  selectedStrategy === key
                    ? 'bg-accent text-white'
                    : 'bg-dark-bg text-dark-text-secondary hover:text-dark-text'
                }`}
              >
                {strategies[key].title.split(' ')[0]}
              </button>
            ))}
          </div>

          <div className="bg-dark-bg rounded-lg p-6">
            <h4 className="text-lg font-medium text-dark-text mb-4">
              {strategies[selectedStrategy].title}
            </h4>
            <p className="text-dark-text-secondary mb-6">
              {strategies[selectedStrategy].description}
            </p>
            
            <div className="grid grid-cols-2 gap-6">
              <div>
                <div className="text-sm text-dark-text-secondary mb-1">Potential Reach</div>
                <div className="text-2xl font-bold text-accent mb-4">
                  {strategies[selectedStrategy].potential_reach.toLocaleString()}
                </div>
                
                <div className="text-sm text-dark-text-secondary mb-1">Estimated Cost</div>
                <div className="text-lg font-medium text-dark-text">
                  {strategies[selectedStrategy].estimated_cost}
                </div>
              </div>
              
              <div>
                <div className="text-sm text-dark-text-secondary mb-1">Expected Conversion</div>
                <div className="text-2xl font-bold text-green-400 mb-4">
                  {strategies[selectedStrategy].expected_conversion}
                </div>
                
                <div className="text-sm text-dark-text-secondary mb-1">Timeline</div>
                <div className="text-lg font-medium text-dark-text">
                  {strategies[selectedStrategy].timeline}
                </div>
              </div>
            </div>
            
            <div className="mt-6">
              <div className="text-sm text-dark-text-secondary mb-2">Target Platforms</div>
              <div className="flex gap-2">
                {strategies[selectedStrategy].platforms.map((platform, index) => (
                  <span key={index} className="px-3 py-1 bg-dark-card text-dark-text text-sm rounded-full">
                    {platform}
                  </span>
                ))}
              </div>
            </div>
            
            <button className="btn-primary mt-6 flex items-center gap-2">
              Launch Campaign
              <ExternalLink className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="dashboard-card">
          <h3 className="text-xl font-medium text-dark-text mb-4">Quick Stats</h3>
          <div className="space-y-4">
            <div className="text-center p-4 bg-dark-bg rounded-lg">
              <div className="text-2xl font-bold text-accent">2.3x</div>
              <div className="text-dark-text-secondary text-sm">Growth Multiplier</div>
            </div>
            
            <div className="text-center p-4 bg-dark-bg rounded-lg">
              <div className="text-2xl font-bold text-green-400">$47K</div>
              <div className="text-dark-text-secondary text-sm">Potential Revenue</div>
            </div>
            
            <div className="text-center p-4 bg-dark-bg rounded-lg">
              <div className="text-2xl font-bold text-blue-400">85%</div>
              <div className="text-dark-text-secondary text-sm">Success Rate</div>
            </div>
          </div>
        </div>
      </div>

      <div className="dashboard-card">
        <h3 className="text-xl font-medium text-dark-text mb-6">Top Fan Audience Profiles</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {topFanProfiles.map((profile, index) => (
            <div key={index} className="bg-dark-bg rounded-lg p-6">
              <div className="flex justify-between items-start mb-4">
                <h4 className="text-lg font-medium text-dark-text">{profile.category}</h4>
                <div className="text-right">
                  <div className="text-2xl font-bold text-accent">{profile.percentage}%</div>
                  <div className="text-xs text-dark-text-secondary">of top fans</div>
                </div>
              </div>
              
              <div className="mb-4">
                <div className="text-sm text-dark-text-secondary mb-2">Characteristics</div>
                <div className="space-y-1">
                  {profile.characteristics.map((char, i) => (
                    <div key={i} className="text-sm text-dark-text">• {char}</div>
                  ))}
                </div>
              </div>
              
              <div className="flex justify-between items-center">
                <div>
                  <span className={`px-2 py-1 rounded-full text-xs ${
                    profile.growth_opportunity === 'High' 
                      ? 'bg-green-900 text-green-400' 
                      : 'bg-yellow-900 text-yellow-400'
                  }`}>
                    {profile.growth_opportunity} Opportunity
                  </span>
                </div>
                <div className="flex gap-1">
                  {profile.platforms.map((platform, i) => (
                    <span key={i} className="text-xs text-dark-text-secondary bg-dark-card px-2 py-1 rounded">
                      {platform}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="dashboard-card">
        <h3 className="text-xl font-medium text-dark-text mb-6">Actionable Insights</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {actionableInsights.map((insight, index) => {
            const Icon = insight.icon
            return (
              <div key={index} className="bg-dark-bg rounded-lg p-6">
                <div className="flex items-start gap-4">
                  <div className="bg-accent/20 p-3 rounded-lg">
                    <Icon className="w-6 h-6 text-accent" />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-lg font-medium text-dark-text mb-2">{insight.title}</h4>
                    <p className="text-dark-text-secondary text-sm mb-3">{insight.insight}</p>
                    <div className="bg-dark-card p-3 rounded-md mb-3">
                      <div className="text-dark-text text-sm font-medium">{insight.action}</div>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-green-400 font-medium text-sm">{insight.impact}</span>
                      <button className="text-accent hover:text-blue-400 text-sm">
                        Implement →
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default GrowthOptimization