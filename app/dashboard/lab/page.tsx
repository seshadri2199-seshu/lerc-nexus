'use client'

import React, { useState } from 'react'
import { DashboardLayout } from '@/components/layouts/dashboard-layout'
import { KPICard } from '@/components/dashboard/kpi-card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Clock, CheckCircle, AlertCircle, TrendingUp, Search, Filter, Plus } from 'lucide-react'

const labStats = [
  {
    title: 'Incoming Samples',
    value: '24',
    subtitle: '+3 this week',
    icon: <AlertCircle className="w-5 h-5" />,
  },
  {
    title: 'Testing Queue',
    value: '12',
    subtitle: '-2 completed',
    icon: <Clock className="w-5 h-5" />,
  },
  {
    title: 'Pending Reports',
    value: '8',
    subtitle: '+1 awaiting approval',
    icon: <AlertCircle className="w-5 h-5" />,
  },
  {
    title: 'Completed Today',
    value: '5',
    subtitle: 'On track',
    icon: <CheckCircle className="w-5 h-5" />,
  },
  {
    title: 'Avg Processing Time',
    value: '2.3h',
    subtitle: '-0.5h vs last week',
    icon: <TrendingUp className="w-5 h-5" />,
  },
  {
    title: 'Lab Utilization',
    value: '78%',
    subtitle: 'Optimal efficiency',
    icon: <TrendingUp className="w-5 h-5" />,
  },
]

const incomingSamples = [
  {
    id: 'REQ-2401-001',
    equipment: 'Pressure Regulator',
    manufacturer: 'Bharat Gas Ltd',
    received: '2024-01-15',
    urgency: 'High',
    tests: 'Pressure, Safety',
    assignedTo: 'Unassigned',
  },
  {
    id: 'REQ-2401-002',
    equipment: 'LPG Cylinder',
    manufacturer: 'IndianOil',
    received: '2024-01-14',
    urgency: 'Normal',
    tests: 'Valve, Performance',
    assignedTo: 'Priya Sharma',
  },
  {
    id: 'REQ-2401-003',
    equipment: 'Safety Valve',
    manufacturer: 'ISGEC',
    received: '2024-01-13',
    urgency: 'Critical',
    tests: 'Pressure, Safety, Performance',
    assignedTo: 'Unassigned',
  },
  {
    id: 'REQ-2401-004',
    equipment: 'Burner Assembly',
    manufacturer: 'Sunflame',
    received: '2024-01-12',
    urgency: 'Normal',
    tests: 'Performance',
    assignedTo: 'Amit Patel',
  },
]

const testingQueue = [
  {
    id: 'REQ-2312-048',
    equipment: 'LPG Cylinder',
    test: 'Pressure Test',
    startedBy: 'Neha Singh',
    startTime: '09:30 AM',
    estimatedEnd: '11:00 AM',
    progress: 65,
  },
  {
    id: 'REQ-2312-047',
    equipment: 'Regulator Assembly',
    test: 'Safety Test',
    startedBy: 'Vikram Desai',
    startTime: '08:45 AM',
    estimatedEnd: '01:30 PM',
    progress: 45,
  },
  {
    id: 'REQ-2312-046',
    equipment: 'Valve Unit',
    test: 'Performance Test',
    startedBy: 'Priya Sharma',
    startTime: '10:00 AM',
    estimatedEnd: '02:00 PM',
    progress: 30,
  },
]

const pendingReports = [
  {
    id: 'RPT-2401-089',
    sampleId: 'REQ-2312-050',
    equipment: 'Pressure Gauge',
    completedBy: 'Amit Patel',
    submittedOn: '2024-01-15 04:20 PM',
    status: 'Awaiting QA Review',
  },
  {
    id: 'RPT-2401-088',
    sampleId: 'REQ-2312-049',
    equipment: 'Safety Valve',
    completedBy: 'Neha Singh',
    submittedOn: '2024-01-15 02:15 PM',
    status: 'Awaiting Approval',
  },
  {
    id: 'RPT-2401-087',
    sampleId: 'REQ-2312-051',
    equipment: 'Burner Assembly',
    completedBy: 'Vikram Desai',
    submittedOn: '2024-01-15 01:00 PM',
    status: 'Awaiting QA Review',
  },
]

const getUrgencyColor = (urgency: string) => {
  switch (urgency) {
    case 'Critical':
      return 'bg-red-100 text-red-800'
    case 'High':
      return 'bg-orange-100 text-orange-800'
    case 'Normal':
      return 'bg-blue-100 text-blue-800'
    default:
      return 'bg-gray-100 text-gray-800'
  }
}

const getStatusColor = (status: string) => {
  if (status.includes('QA')) return 'bg-yellow-100 text-yellow-800'
  if (status.includes('Approval')) return 'bg-orange-100 text-orange-800'
  return 'bg-gray-100 text-gray-800'
}

export default function LabPage() {
  const [search, setSearch] = useState('')
  const [activeTab, setActiveTab] = useState('incoming')

  return (
    <DashboardLayout title="Laboratory Dashboard">
      <div className="space-y-6">
        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {labStats.map((stat, i) => (
            <KPICard
              key={i}
              title={stat.title}
              value={stat.value}
              subtitle={stat.subtitle}
              icon={stat.icon}
            />
          ))}
        </div>

        {/* Tabs */}
        <div className="flex gap-2 border-b border-border">
          <button
            onClick={() => setActiveTab('incoming')}
            className={`px-4 py-2 font-medium transition-colors ${
              activeTab === 'incoming'
                ? 'border-b-2 border-primary text-primary'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            Incoming Samples ({incomingSamples.length})
          </button>
          <button
            onClick={() => setActiveTab('testing')}
            className={`px-4 py-2 font-medium transition-colors ${
              activeTab === 'testing'
                ? 'border-b-2 border-primary text-primary'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            Testing Queue ({testingQueue.length})
          </button>
          <button
            onClick={() => setActiveTab('reports')}
            className={`px-4 py-2 font-medium transition-colors ${
              activeTab === 'reports'
                ? 'border-b-2 border-primary text-primary'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            Pending Reports ({pendingReports.length})
          </button>
        </div>

        {/* Incoming Samples Tab */}
        {activeTab === 'incoming' && (
          <div className="space-y-4">
            <div className="flex gap-2">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search by sample ID or equipment..."
                  className="pl-10"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
              <Button variant="outline" size="icon">
                <Filter className="w-4 h-4" />
              </Button>
            </div>

            <div className="bg-card rounded-lg border border-border overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-muted/50 border-b border-border">
                    <tr>
                      <th className="px-4 py-3 text-left font-medium">Sample ID</th>
                      <th className="px-4 py-3 text-left font-medium">Equipment</th>
                      <th className="px-4 py-3 text-left font-medium">Manufacturer</th>
                      <th className="px-4 py-3 text-left font-medium">Received</th>
                      <th className="px-4 py-3 text-left font-medium">Urgency</th>
                      <th className="px-4 py-3 text-left font-medium">Tests Required</th>
                      <th className="px-4 py-3 text-left font-medium">Assigned To</th>
                      <th className="px-4 py-3 text-left font-medium">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {incomingSamples.map((sample) => (
                      <tr key={sample.id} className="hover:bg-muted/50">
                        <td className="px-4 py-3 font-medium text-primary">{sample.id}</td>
                        <td className="px-4 py-3">{sample.equipment}</td>
                        <td className="px-4 py-3 text-muted-foreground">{sample.manufacturer}</td>
                        <td className="px-4 py-3 text-sm">{sample.received}</td>
                        <td className="px-4 py-3">
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getUrgencyColor(sample.urgency)}`}>
                            {sample.urgency}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-sm">{sample.tests}</td>
                        <td className="px-4 py-3">
                          <span className={sample.assignedTo === 'Unassigned' ? 'text-orange-600 font-medium' : ''}>
                            {sample.assignedTo}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <Button size="sm" variant="outline">
                            Assign
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Testing Queue Tab */}
        {activeTab === 'testing' && (
          <div className="grid grid-cols-1 gap-4">
            {testingQueue.map((item) => (
              <div key={item.id} className="bg-card rounded-lg border border-border p-4">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="font-semibold text-primary">{item.id}</h3>
                    <p className="text-sm text-muted-foreground">{item.equipment}</p>
                  </div>
                  <span className="px-3 py-1 bg-blue-100 text-blue-800 text-xs font-medium rounded-full">
                    {item.test}
                  </span>
                </div>

                <div className="space-y-2 mb-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Started by: {item.startedBy}</span>
                    <span className="text-muted-foreground">{item.startTime} - {item.estimatedEnd}</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2.5">
                    <div
                      className="bg-gradient-to-r from-primary to-accent h-2.5 rounded-full transition-all"
                      style={{ width: `${item.progress}%` }}
                    />
                  </div>
                  <div className="text-xs text-muted-foreground text-right">{item.progress}% Complete</div>
                </div>

                <div className="flex gap-2">
                  <Button size="sm" variant="outline">
                    Update Status
                  </Button>
                  <Button size="sm" variant="outline">
                    Add Notes
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Pending Reports Tab */}
        {activeTab === 'reports' && (
          <div className="bg-card rounded-lg border border-border overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-muted/50 border-b border-border">
                  <tr>
                    <th className="px-4 py-3 text-left font-medium">Report ID</th>
                    <th className="px-4 py-3 text-left font-medium">Sample ID</th>
                    <th className="px-4 py-3 text-left font-medium">Equipment</th>
                    <th className="px-4 py-3 text-left font-medium">Completed By</th>
                    <th className="px-4 py-3 text-left font-medium">Submitted</th>
                    <th className="px-4 py-3 text-left font-medium">Status</th>
                    <th className="px-4 py-3 text-left font-medium">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {pendingReports.map((report) => (
                    <tr key={report.id} className="hover:bg-muted/50">
                      <td className="px-4 py-3 font-medium text-primary">{report.id}</td>
                      <td className="px-4 py-3 text-muted-foreground">{report.sampleId}</td>
                      <td className="px-4 py-3">{report.equipment}</td>
                      <td className="px-4 py-3">{report.completedBy}</td>
                      <td className="px-4 py-3 text-xs">{report.submittedOn}</td>
                      <td className="px-4 py-3">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(report.status)}`}>
                          {report.status}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <Button size="sm" variant="outline">
                          Review
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  )
}
