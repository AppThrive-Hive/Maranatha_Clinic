import React from 'react'
import { LucideIcon } from 'lucide-react'
import { clsx } from 'clsx'

interface StatsCardProps {
  title: string
  value: string
  icon: LucideIcon
  change: string
  changeType: 'positive' | 'negative'
  color: 'blue' | 'green' | 'purple' | 'orange'
}

const colorClasses = {
  blue: {
    bg: 'bg-blue-50',
    icon: 'text-blue-600',
    border: 'border-blue-200'
  },
  green: {
    bg: 'bg-green-50',
    icon: 'text-green-600',
    border: 'border-green-200'
  },
  purple: {
    bg: 'bg-purple-50',
    icon: 'text-purple-600',
    border: 'border-purple-200'
  },
  orange: {
    bg: 'bg-orange-50',
    icon: 'text-orange-600',
    border: 'border-orange-200'
  }
}

export function StatsCard({ title, value, icon: Icon, change, changeType, color }: StatsCardProps) {
  const colorClass = colorClasses[color]
  
  return (
    <div className={clsx('bg-white rounded-xl p-6 border-2', colorClass.border)}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-600 mb-1">{title}</p>
          <p className="text-3xl font-bold text-gray-900">{value}</p>
          <p className={clsx(
            'text-sm font-medium',
            changeType === 'positive' ? 'text-green-600' : 'text-red-600'
          )}>
            {change}
          </p>
        </div>
        <div className={clsx('p-4 rounded-xl', colorClass.bg)}>
          <Icon className={clsx('h-8 w-8', colorClass.icon)} />
        </div>
      </div>
    </div>
  )
}