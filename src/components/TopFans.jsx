import React, { useState } from 'react'
import { Search, Filter, Download, Award, Star } from 'lucide-react'
import UserListItem from './UserListItem'

const TopFans = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [sortBy, setSortBy] = useState('engagement')

  const topFans = [
    {
      userId: '1',
      username: '@cryptowhale42',
      platform: 'Twitter',
      engagementScore: 95,
      monetizationPotentialScore: 88,
      lastActive: '2h ago',
      joinDate: '2023-01-15',
      avatar: '🐋',
      isTopFan: true
    },
    {
      userId: '2',
      username: '@defi_explorer',
      platform: 'Farcaster',
      engagementScore: 92,
      monetizationPotentialScore: 85,
      lastActive: '4h ago',
      joinDate: '2023-02-20',
      avatar: '🚀',
      isTopFan: true
    },
    {
      userId: '3',
      username: '@nft_collector',
      platform: 'Twitter',
      engagementScore: 89,
      monetizationPotentialScore: 82,
      lastActive: '1d ago',
      joinDate: '2023-03-10',
      avatar: '🎨',
      isTopFan: true
    },
    {
      userId: '4',
      username: '@web3_builder',
      platform: 'Farcaster',
      engagementScore: 87,
      monetizationPotentialScore: 90,
      lastActive: '6h ago',
      joinDate: '2023-01-28',
      avatar: '⚡',
      isTopFan: false
    },
    {
      userId: '5',
      username: '@dao_enthusiast',
      platform: 'Twitter',
      engagementScore: 84,
      monetizationPotentialScore: 78,
      lastActive: '12h ago',
      joinDate: '2023-04-05',
      avatar: '🏛️',
      isTopFan: false
    }
  ]

  const filteredFans = topFans
    .filter(fan => fan.username.toLowerCase().includes(searchTerm.toLowerCase()))
    .sort((a, b) => {
      if (sortBy === 'engagement') return b.engagementScore - a.engagementScore
      if (sortBy === 'monetization') return b.monetizationPotentialScore - a.monetizationPotentialScore
      return 0
    })

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-semibold text-dark-text mb-2">Top Fans</h1>
          <p className="text-dark-text-secondary">
            Identify and engage with your most valuable community members.
          </p>
        </div>
        <button className="btn-primary flex items-center gap-2">
          <Download className="w-4 h-4" />
          Export List
        </button>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-dark-text-secondary w-4 h-4" />
          <input
            type="text"
            placeholder="Search fans..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-dark-card border border-gray-600 rounded-md text-dark-text placeholder-dark-text-secondary focus:outline-none focus:ring-2 focus:ring-accent"
          />
        </div>
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="px-4 py-2 bg-dark-card border border-gray-600 rounded-md text-dark-text focus:outline-none focus:ring-2 focus:ring-accent"
        >
          <option value="engagement">Sort by Engagement</option>
          <option value="monetization">Sort by Monetization Potential</option>
        </select>
      </div>

      <div className="dashboard-card">
        <div className="flex items-center gap-2 mb-6">
          <Award className="w-5 h-5 text-accent" />
          <h3 className="text-xl font-medium text-dark-text">Community Champions</h3>
        </div>
        
        <div className="space-y-4">
          {filteredFans.map((fan, index) => (
            <UserListItem key={fan.userId} user={fan} rank={index + 1} />
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="dashboard-card">
          <h4 className="text-lg font-medium text-dark-text mb-4">Engagement Distribution</h4>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-dark-text-secondary">Super Fans (90+)</span>
              <span className="text-accent font-medium">12</span>
            </div>
            <div className="flex justify-between">
              <span className="text-dark-text-secondary">Active (70-90)</span>
              <span className="text-accent font-medium">48</span>
            </div>
            <div className="flex justify-between">
              <span className="text-dark-text-secondary">Regular (50-70)</span>
              <span className="text-accent font-medium">156</span>
            </div>
          </div>
        </div>

        <div className="dashboard-card">
          <h4 className="text-lg font-medium text-dark-text mb-4">Platform Breakdown</h4>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-dark-text-secondary">Twitter</span>
              <span className="text-accent font-medium">68%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-dark-text-secondary">Farcaster</span>
              <span className="text-accent font-medium">32%</span>
            </div>
          </div>
        </div>

        <div className="dashboard-card">
          <h4 className="text-lg font-medium text-dark-text mb-4">Monetization Ready</h4>
          <div className="text-center">
            <div className="text-3xl font-bold text-accent mb-2">24</div>
            <div className="text-dark-text-secondary">High-potential fans ready for premium offerings</div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default TopFans