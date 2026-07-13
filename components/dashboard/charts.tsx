'use client'

import React from 'react'
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts'

// Sample data
export const monthlyTrendData = [
  { month: 'Jan', tests: 120, certifications: 90, equipment: 150 },
  { month: 'Feb', tests: 145, certifications: 105, equipment: 165 },
  { month: 'Mar', tests: 165, certifications: 120, equipment: 180 },
  { month: 'Apr', tests: 188, certifications: 135, equipment: 195 },
  { month: 'May', tests: 210, certifications: 155, equipment: 220 },
  { month: 'Jun', tests: 235, certifications: 175, equipment: 245 },
]

export const plantWiseData = [
  { name: 'Plant A', value: 320, tests: 85 },
  { name: 'Plant B', value: 280, tests: 72 },
  { name: 'Plant C', value: 220, tests: 58 },
  { name: 'Plant D', value: 180, tests: 48 },
  { name: 'Plant E', value: 150, tests: 40 },
]

export const testDistributionData = [
  { name: 'Electrical', value: 35, fill: '#6B4FC4' },
  { name: 'Mechanical', value: 28, fill: '#8B6FD9' },
  { name: 'Thermal', value: 22, fill: '#A285E2' },
  { name: 'Chemical', value: 15, fill: '#C9B8F0' },
]

export const approvalStatsData = [
  { month: 'Jan', approved: 85, pending: 15 },
  { month: 'Feb', approved: 92, pending: 8 },
  { month: 'Mar', approved: 88, pending: 12 },
  { month: 'Apr', approved: 95, pending: 5 },
  { month: 'May', approved: 98, pending: 2 },
  { month: 'Jun', approved: 96, pending: 4 },
]

interface ChartProps {
  title?: string
  height?: number
}

export function MonthlyTrendChart({ title = 'Monthly Trends', height = 300 }: ChartProps) {
  return (
    <div className="bg-card rounded-2xl p-6 border border-border">
      {title && <h3 className="font-semibold text-foreground mb-4">{title}</h3>}
      <ResponsiveContainer width="100%" height={height}>
        <LineChart data={monthlyTrendData}>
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
          <Legend />
          <Line
            type="monotone"
            dataKey="tests"
            stroke="var(--color-primary)"
            strokeWidth={2}
            dot={{ fill: 'var(--color-primary)', r: 4 }}
            activeDot={{ r: 6 }}
          />
          <Line
            type="monotone"
            dataKey="certifications"
            stroke="var(--color-accent)"
            strokeWidth={2}
            dot={{ fill: 'var(--color-accent)', r: 4 }}
            activeDot={{ r: 6 }}
          />
          <Line
            type="monotone"
            dataKey="equipment"
            stroke="var(--color-secondary)"
            strokeWidth={2}
            dot={{ fill: 'var(--color-secondary)', r: 4 }}
            activeDot={{ r: 6 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}

export function PlantWiseChart({ title = 'Plant-wise Equipment Distribution', height = 300 }: ChartProps) {
  return (
    <div className="bg-card rounded-2xl p-6 border border-border">
      {title && <h3 className="font-semibold text-foreground mb-4">{title}</h3>}
      <ResponsiveContainer width="100%" height={height}>
        <BarChart data={plantWiseData}>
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
          <Bar dataKey="value" fill="var(--color-primary)" radius={[8, 8, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}

export function TestDistributionChart({ title = 'Test Type Distribution', height = 300 }: ChartProps) {
  return (
    <div className="bg-card rounded-2xl p-6 border border-border">
      {title && <h3 className="font-semibold text-foreground mb-4">{title}</h3>}
      <ResponsiveContainer width="100%" height={height}>
        <PieChart>
          <Pie
            data={testDistributionData}
            cx="50%"
            cy="50%"
            labelLine={false}
            label={({ name, value }) => `${name} ${value}%`}
            outerRadius={80}
            fill="#8884d8"
            dataKey="value"
          >
            {testDistributionData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.fill} />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{
              backgroundColor: 'var(--color-card)',
              border: '1px solid var(--color-border)',
              borderRadius: '8px',
            }}
            labelStyle={{ color: 'var(--color-foreground)' }}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  )
}

export function ApprovalStatsChart({ title = 'Approval Statistics', height = 300 }: ChartProps) {
  return (
    <div className="bg-card rounded-2xl p-6 border border-border">
      {title && <h3 className="font-semibold text-foreground mb-4">{title}</h3>}
      <ResponsiveContainer width="100%" height={height}>
        <BarChart data={approvalStatsData}>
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
          <Legend />
          <Bar dataKey="approved" fill="var(--color-primary)" radius={[8, 8, 0, 0]} />
          <Bar dataKey="pending" fill="var(--color-accent)" radius={[8, 8, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
