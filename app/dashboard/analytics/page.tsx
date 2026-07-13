'use client'

import React, { useState } from 'react'
import { DashboardLayout } from '@/components/layouts/dashboard-layout'
import { KPICard } from '@/components/dashboard/kpi-card'
import {
  MonthlyTrendChart,
  ApprovalStatsChart,
  PlantWiseChart,
} from '@/components/dashboard/charts'
import { Button } from '@/components/ui/button'
import {
  BarChart3,
  TrendingUp,
  Clock,
  AlertTriangle,
  Download,
  Filter,
} from 'lucide-react'
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts'

// Additional data for analytics
const rejectionData = [
  { month: 'Jan', rejectionRate: 5.2 },
  { month: 'Feb', rejectionRate: 4.8 },
  { month: 'Mar', rejectionRate: 6.1 },
  { month: 'Apr', rejectionRate: 3.4 },
  { month: 'May', rejectionRate: 2.9 },
  { month: 'Jun', rejectionRate: 2.3 },
]

const turnaroundData = [
  { month: 'Jan', days: 3.2 },
  { month: 'Feb', days: 3.0 },
  { month: 'Mar', days: 2.8 },
  { month: 'Apr', days: 2.6 },
  { month: 'May', days: 2.5 },
  { month: 'Jun', days: 2.4 },
]

export default function AnalyticsPage() {
  const [dateRange, setDateRange] = useState('6months')

  return (
    <DashboardLayout
      title="Analytics & Reports"
      subtitle="Comprehensive insights into laboratory operations"
      breadcrumbs={[
        { label: 'Dashboard', href: '/dashboard' },
        { label: 'Analytics' },
      ]}
    >
      {/* Header Controls */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-8">
        <div className="flex items-center gap-2">
          <Button
            variant={dateRange === '1month' ? 'default' : 'outline'}
            onClick={() => setDateRange('1month')}
            className="text-xs"
          >
            1M
          </Button>
          <Button
            variant={dateRange === '3months' ? 'default' : 'outline'}
            onClick={() => setDateRange('3months')}
            className="text-xs"
          >
            3M
          </Button>
          <Button
            variant={dateRange === '6months' ? 'default' : 'outline'}
            onClick={() => setDateRange('6months')}
            className="text-xs"
          >
            6M
          </Button>
          <Button
            variant={dateRange === '1year' ? 'default' : 'outline'}
            onClick={() => setDateRange('1year')}
            className="text-xs"
          >
            1Y
          </Button>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" className="flex items-center gap-2">
            <Filter className="w-4 h-4" />
            Filter
          </Button>
          <Button className="flex items-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground">
            <Download className="w-4 h-4" />
            Export
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <KPICard
          title="Avg Rejection Rate"
          value="2.3%"
          subtitle="Improved from 5.2%"
          trend={{ value: 56, isPositive: true }}
          icon={<TrendingUp className="w-8 h-8" />}
          backgroundColor="bg-card"
          valueClassName="text-green-600"
        />
        <KPICard
          title="Avg Turnaround"
          value="2.4 days"
          subtitle="Target: 3 days"
          trend={{ value: 25, isPositive: true }}
          icon={<Clock className="w-8 h-8" />}
          backgroundColor="bg-card"
          valueClassName="text-blue-600"
        />
        <KPICard
          title="Equipment Utilization"
          value="78%"
          subtitle="Above average"
          trend={{ value: 12, isPositive: true }}
          icon={<BarChart3 className="w-8 h-8" />}
          backgroundColor="bg-card"
          valueClassName="text-primary"
        />
        <KPICard
          title="Critical Issues"
          value="3"
          subtitle="Requires attention"
          trend={{ value: 33, isPositive: false }}
          icon={<AlertTriangle className="w-8 h-8" />}
          backgroundColor="bg-card"
          valueClassName="text-orange-600"
        />
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <MonthlyTrendChart height={320} />
        <div className="bg-card rounded-2xl p-6 border border-border">
          <h3 className="font-semibold text-foreground mb-4">Rejection Rate Trend</h3>
          <ResponsiveContainer width="100%" height={320}>
            <LineChart data={rejectionData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis stroke="var(--color-foreground)" opacity={0.6} />
              <YAxis stroke="var(--color-foreground)" opacity={0.6} />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'var(--color-card)',
                  border: '1px solid var(--color-border)',
                  borderRadius: '8px',
                }}
                labelStyle={{ color: 'var(--color-foreground)' }}
              />
              <Line
                type="monotone"
                dataKey="rejectionRate"
                stroke="var(--color-destructive)"
                strokeWidth={2}
                dot={{ fill: 'var(--color-destructive)', r: 4 }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <div className="bg-card rounded-2xl p-6 border border-border">
          <h3 className="font-semibold text-foreground mb-4">Turnaround Time (Days)</h3>
          <ResponsiveContainer width="100%" height={320}>
            <BarChart data={turnaroundData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis stroke="var(--color-foreground)" opacity={0.6} />
              <YAxis stroke="var(--color-foreground)" opacity={0.6} />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'var(--color-card)',
                  border: '1px solid var(--color-border)',
                  borderRadius: '8px',
                }}
                labelStyle={{ color: 'var(--color-foreground)' }}
              />
              <Bar dataKey="days" fill="var(--color-accent)" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <ApprovalStatsChart height={320} />
      </div>

      {/* Bottom Charts Row */}
      <div className="grid grid-cols-1 gap-6">
        <PlantWiseChart height={320} />
      </div>
    </DashboardLayout>
  )
}
