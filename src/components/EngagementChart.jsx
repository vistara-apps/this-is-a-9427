import React from 'react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

const EngagementChart = ({ data, variant = 'line' }) => {
  const defaultData = [
    { name: 'Jan', engagement: 4.2, fans: 1200 },
    { name: 'Feb', engagement: 5.1, fans: 1350 },
    { name: 'Mar', engagement: 6.8, fans: 1580 },
    { name: 'Apr', engagement: 7.2, fans: 1720 },
    { name: 'May', engagement: 8.1, fans: 1890 },
    { name: 'Jun', engagement: 8.3, fans: 2100 },
  ]

  const chartData = data || defaultData

  return (
    <div className="h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
          <XAxis 
            dataKey="name" 
            stroke="#9CA3AF" 
            fontSize={12}
          />
          <YAxis 
            stroke="#9CA3AF" 
            fontSize={12}
          />
          <Tooltip 
            contentStyle={{
              backgroundColor: '#374151',
              border: 'none',
              borderRadius: '8px',
              color: '#F9FAFB'
            }}
          />
          <Line 
            type="monotone" 
            dataKey="engagement" 
            stroke="hsl(210, 80%, 55%)" 
            strokeWidth={2}
            dot={{ fill: 'hsl(210, 80%, 55%)', strokeWidth: 2 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}

export default EngagementChart