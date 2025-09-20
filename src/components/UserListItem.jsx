import React from 'react'
import { Star, Crown } from 'lucide-react'

const UserListItem = ({ user, rank }) => {
  return (
    <div className={`flex items-center justify-between p-4 rounded-lg transition-colors duration-200 ${
      user.isTopFan ? 'bg-accent/10 border border-accent/20' : 'bg-dark-bg hover:bg-gray-800'
    }`}>
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <span className="text-dark-text-secondary font-medium">#{rank}</span>
          {user.isTopFan && <Crown className="w-4 h-4 text-yellow-400" />}
        </div>
        
        <div className="w-10 h-10 rounded-full bg-dark-card flex items-center justify-center text-lg">
          {user.avatar}
        </div>
        
        <div>
          <div className="flex items-center gap-2">
            <span className="text-dark-text font-medium">{user.username}</span>
            <span className="text-xs text-dark-text-secondary bg-dark-card px-2 py-1 rounded">
              {user.platform}
            </span>
          </div>
          <div className="text-sm text-dark-text-secondary">
            Joined {new Date(user.joinDate).toLocaleDateString()} • Active {user.lastActive}
          </div>
        </div>
      </div>
      
      <div className="flex items-center gap-6">
        <div className="text-right">
          <div className="text-dark-text font-medium">Engagement</div>
          <div className="text-accent font-bold">{user.engagementScore}</div>
        </div>
        
        <div className="text-right">
          <div className="text-dark-text font-medium">Monetization</div>
          <div className="text-accent font-bold">{user.monetizationPotentialScore}</div>
        </div>
        
        <div className="flex">
          {[...Array(5)].map((_, i) => (
            <Star 
              key={i} 
              className={`w-4 h-4 ${
                i < Math.floor(user.engagementScore / 20) 
                  ? 'text-yellow-400 fill-current' 
                  : 'text-gray-600'
              }`} 
            />
          ))}
        </div>
      </div>
    </div>
  )
}

export default UserListItem