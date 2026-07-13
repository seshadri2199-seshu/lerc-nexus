'use client'

import React from 'react'
import { TrendingUp, TrendingDown } from 'lucide-react'

interface KPICardProps {
  title: string
  value: string | number
  subtitle?: string
  trend?: {
    value: number
    isPositive: boolean
  }
  icon?: React.ReactNode
  backgroundColor?: string
  valueClassName?: string
}

export function KPICard({
  title,
  value,
  subtitle,
  trend,
  icon,
  backgroundColor = 'bg-card',
  valueClassName = 'text-primary',
}: KPICardProps) {
  return (
    <div className={`${backgroundColor} rounded-2xl p-6 border border-border shadow-sm hover:shadow-md transition-shadow`}>
      <div className="flex items-start justify-between mb-4">
        <div>
          <p className="text-sm font-medium text-foreground/60 mb-1">{title}</p>
          <h3 className={`text-3xl font-bold ${valueClassName}`}>{value}</h3>
          {subtitle && <p className="text-xs text-foreground/50 mt-1">{subtitle}</p>}
        </div>
        {icon && <div className="text-foreground/20">{icon}</div>}
      </div>

      {trend && (
        <div className="flex items-center gap-2">
          {trend.isPositive ? (
            <TrendingUp className="w-4 h-4 text-green-600" />
          ) : (
            <TrendingDown className="w-4 h-4 text-red-600" />
          )}
          <span
            className={`text-sm font-semibold ${
              trend.isPositive ? 'text-green-600' : 'text-red-600'
            }`}
          >
            {trend.isPositive ? '+' : '-'}
            {Math.abs(trend.value)}%
          </span>
          <span className="text-xs text-foreground/50 ml-1">vs last month</span>
        </div>
      )}
    </div>
  )
}
