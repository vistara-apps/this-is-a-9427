import React, { useState } from 'react'
import { Calendar, TrendingUp, BarChart, PieChart } from 'lucide-react'
import EngagementChart from './EngagementChart'
import { BarChart as RechartsBarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart as RechartsPieChart, Cell, Pie } from 'recharts'

const EngagementTrends = () => {
  const [timeframe, setTimeframe] = useState('6m')
  const [chartType, setChartType] = useState('line')

  const engagementData = [
    { name: 'Jan', likes: 4200, comments: 850, shares: 320, total: 5370 },
    { name: 'Feb', likes: 5100, comments: 920, shares: 380, total: 6400 },
    { name: 'Mar', likes: 6800, comments: 1200, shares: 450, total: 8450 },
    { name: 'Apr', likes: 7200, comments: 1150, shares: 520, total: 8870 },
    { name: 'May', likes: 8100, comments: 1300, shares: 580, total: 9980 },
    { name: 'Jun', likes: 8300, comments: 1250, shares: 650, total: 10200 },
  ]

  const contentTypes = [
    { name: 'Educational', value: 35, color: '#3B82F6' },
    { name: 'Entertainment', value: 28, color: '#10B981' },
    { name: 'News', value: 22, color: '#F59E0B' },
    { name: 'Community', value: 15, color: '#EF4444' },
  ]

  const peakTimes = [
    { hour: '9 AM', engagement: 85 },
    { hour: '12 PM', engagement: 92 },
    { hour: '3 PM', engagement: 78 },
    { hour: '6 PM', engagement: 96 },
    { hour: '9 PM', engagement: 88 },
  ]

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-semibold text-dark-text mb-2">Engagement Trends</h1>
          <p className="text-dark-text-secondary">
            Analyze engagement patterns and optimize your content strategy.
          </p>
        </div>
        <div className="flex gap-2">
          <select
            value={timeframe}
            onChange={(e) => setTimeframe(e.target.value)}
            className="px-4 py-2 bg-dark-card border border-gray-600 rounded-md text-dark-text focus:outline-none focus:ring-2 focus:ring-accent"
          >
            <option value="1m">Last Month</option>
            <option value="3m">Last 3 Months</option>
            <option value="6m">Last 6 Months</option>
            <option value="1y">Last Year</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="dashboard-card">
          <div className="text-center">
            <TrendingUp className="w-8 h-8 text-accent mx-auto mb-2" />
            <div className="text-2xl font-bold text-dark-text">8.3%</div>
            <div className="text-dark-text-secondary">Avg Engagement Rate</div>
            <div className="text-green-400 text-sm mt-1">+12.5% vs last period</div>
          </div>
        </div>
        
        <div className="dashboard-card">
          <div className="text-center">
            <Calendar className="w-8 h-8 text-accent mx-auto mb-2" />
            <div className="text-2xl font-bold text-dark-text">6 PM</div>
            <div className="text-dark-text-secondary">Peak Engagement Time</div>
            <div className="text-accent text-sm mt-1">96% activity rate</div>
          </div>
        </div>
        
        <div className="dashboard-card">
          <div className="text-center">
            <BarChart className="w-8 h-8 text-accent mx-auto mb-2" />
            <div className="text-2xl font-bold text-dark-text">Educational</div>
            <div className="text-dark-text-secondary">Top Content Type</div>
            <div className="text-accent text-sm mt-1">35% of engagement</div>
          </div>
        </div>
        
        <div className="dashboard-card">
          <div className="text-center">
            <PieChart className="w-8 h-8 text-accent mx-auto mb-2" />
            <div className="text-2xl font-bold text-dark-text">156%</div>
            <div className="text-dark-text-secondary">Growth Rate</div>
            <div className="text-green-400 text-sm mt-1">+23% vs last period</div>
          </div>
        </div>
      </div>

      <div className="dashboard-card">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xl font-medium text-dark-text">Engagement Over Time</h3>
          <div className="flex gap-2">
            <button
              onClick={() => setChartType('line')}
              className={`px-3 py-1 rounded-md text-sm ${
                chartType === 'line' ? 'bg-accent text-white' : 'bg-dark-bg text-dark-text-secondary'
              }`}
            >
              Line
            </button>
            <button
              onClick={() => setChartType('bar')}
              className={`px-3 py-1 rounded-md text-sm ${
                chartType === 'bar' ? 'bg-accent text-white' : 'bg-dark-bg text-dark-text-secondary'
              }`}
            >
              Bar
            </button>
          </div>
        </div>
        
        <div className="h-80 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <RechartsBarChart data={engagementData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="name" stroke="#9CA3AF" fontSize={12} />
              <YAxis stroke="#9CA3AF" fontSize={12} />
              <Tooltip 
                contentStyle={{
                  backgroundColor: '#374151',
                  border: 'none',
                  borderRadius: '8px',
                  color: '#F9FAFB'
                }}
              />
              <Bar dataKey="likes" stackId="a" fill="#3B82F6" />
              <Bar dataKey="comments" stackId="a" fill="#10B981" />
              <Bar dataKey="shares" stackId="a" fill="#F59E0B" />
            </RechartsBarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="dashboard-card">
          <h3 className="text-xl font-medium text-dark-text mb-4">Content Type Performance</h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <RechartsPieChart>
                <Pie
                  data={contentTypes}
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                  label={({ name, value }) => `${name}: ${value}%`}
                >
                  {contentTypes.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </RechartsPieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="dashboard-card">
          <h3 className="text-xl font-medium text-dark-text mb-4">Peak Engagement Times</h3>
          <div className="space-y-4">
            {peakTimes.map((time, index) => (
              <div key={index} className="flex items-center justify-between">
                <span className="text-dark-text">{time.hour}</span>
                <div className="flex items-center gap-3">
                  <div className="w-32 bg-dark-bg rounded-full h-2">
                    <div 
                      className="bg-accent h-2 rounded-full transition-all duration-300"
                      style={{ width: `${time.engagement}%` }}
                    ></div>
                  </div>
                  <span className="text-accent font-medium w-12 text-right">{time.engagement}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default EngagementTrends