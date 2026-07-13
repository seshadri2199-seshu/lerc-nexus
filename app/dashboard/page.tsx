'use client'

import React from 'react'
import { DashboardLayout } from '@/components/layouts/dashboard-layout'
import { KPICard } from '@/components/dashboard/kpi-card'
import {
  MonthlyTrendChart,
  PlantWiseChart,
  TestDistributionChart,
  ApprovalStatsChart,
} from '@/components/dashboard/charts'
import {
  TrendingUp,
  Activity,
  CheckCircle,
  Clock,
  AlertCircle,
  Zap,
} from 'lucide-react'

export default function DashboardPage() {
  return (
    <DashboardLayout
      title="Executive Dashboard"
      subtitle="Real-time overview of your laboratory operations"
      breadcrumbs={[{ label: 'Dashboard' }]}
    >
      {/* KPI Cards Row 1 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        <KPICard
          title="Total Equipment Units"
          value="1,245"
          subtitle="Across all plants"
          trend={{ value: 12, isPositive: true }}
          icon={<Zap className="w-8 h-8" />}
          backgroundColor="bg-card"
          valueClassName="text-primary"
        />
        <KPICard
          title="Active Test Reports"
          value="456"
          subtitle="In progress or pending"
          trend={{ value: 8, isPositive: true }}
          icon={<Activity className="w-8 h-8" />}
          backgroundColor="bg-card"
          valueClassName="text-accent"
        />
        <KPICard
          title="Compliance Rate"
          value="98.2%"
          subtitle="vs industry avg 94%"
          trend={{ value: 2, isPositive: true }}
          icon={<CheckCircle className="w-8 h-8" />}
          backgroundColor="bg-card"
          valueClassName="text-green-600"
        />
      </div>

      {/* KPI Cards Row 2 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        <KPICard
          title="Avg Turnaround Time"
          value="2.4 days"
          subtitle="Target: 3 days"
          trend={{ value: 15, isPositive: true }}
          icon={<Clock className="w-8 h-8" />}
          backgroundColor="bg-card"
          valueClassName="text-blue-600"
        />
        <KPICard
          title="Certifications Issued"
          value="892"
          subtitle="This quarter"
          trend={{ value: 5, isPositive: true }}
          icon={<TrendingUp className="w-8 h-8" />}
          backgroundColor="bg-card"
          valueClassName="text-primary"
        />
        <KPICard
          title="Pending Reviews"
          value="23"
          subtitle="Requires attention"
          trend={{ value: 18, isPositive: false }}
          icon={<AlertCircle className="w-8 h-8" />}
          backgroundColor="bg-card"
          valueClassName="text-orange-600"
        />
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <MonthlyTrendChart height={320} />
        <PlantWiseChart height={320} />
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <TestDistributionChart height={320} />
        <ApprovalStatsChart height={320} />
      </div>
    </DashboardLayout>
  )
}
