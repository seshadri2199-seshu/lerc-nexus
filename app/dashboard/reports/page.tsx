'use client'

import React, { useState } from 'react'
import { DashboardLayout } from '@/components/layouts/dashboard-layout'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import {
  Search,
  Download,
  Eye,
  Filter,
  FileText,
  CheckCircle,
  Clock,
  AlertCircle,
  QrCode,
} from 'lucide-react'

const reports = [
  {
    id: 'REP-2024-001',
    title: 'Pressure Gauge Calibration Report',
    equipment: 'Industrial Pressure Gauge',
    status: 'Completed',
    date: '2024-06-15',
    plant: 'Plant A',
    tests: ['Electrical Test', 'Calibration'],
    timeline: [
      { step: 'Submitted', completed: true, date: '2024-06-10' },
      { step: 'Received', completed: true, date: '2024-06-11' },
      { step: 'Testing', completed: true, date: '2024-06-12' },
      { step: 'Verification', completed: true, date: '2024-06-14' },
      { step: 'Report', completed: true, date: '2024-06-15' },
      { step: 'Certificate', completed: true, date: '2024-06-15' },
      { step: 'Completed', completed: true, date: '2024-06-15' },
    ],
  },
  {
    id: 'REP-2024-002',
    title: 'Thermal Flow Meter Analysis',
    equipment: 'Thermal Flow Meter',
    status: 'In Progress',
    date: null,
    plant: 'Plant B',
    tests: ['Thermal Analysis'],
    timeline: [
      { step: 'Submitted', completed: true, date: '2024-06-18' },
      { step: 'Received', completed: true, date: '2024-06-18' },
      { step: 'Testing', completed: true, date: '2024-06-19' },
      { step: 'Verification', completed: false, date: null },
      { step: 'Report', completed: false, date: null },
      { step: 'Certificate', completed: false, date: null },
      { step: 'Completed', completed: false, date: null },
    ],
  },
  {
    id: 'REP-2024-003',
    title: 'Chemical Analyzer Test Report',
    equipment: 'Chemical Analyzer',
    status: 'Pending',
    date: null,
    plant: 'Plant C',
    tests: ['Chemical Test'],
    timeline: [
      { step: 'Submitted', completed: true, date: '2024-06-20' },
      { step: 'Received', completed: false, date: null },
      { step: 'Testing', completed: false, date: null },
      { step: 'Verification', completed: false, date: null },
      { step: 'Report', completed: false, date: null },
      { step: 'Certificate', completed: false, date: null },
      { step: 'Completed', completed: false, date: null },
    ],
  },
]

const statusConfig = {
  Completed: { color: 'bg-green-50 text-green-700 border-green-200', icon: CheckCircle },
  'In Progress': { color: 'bg-blue-50 text-blue-700 border-blue-200', icon: Clock },
  Pending: { color: 'bg-yellow-50 text-yellow-700 border-yellow-200', icon: AlertCircle },
}

export default function ReportsPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedReport, setSelectedReport] = useState<(typeof reports)[0] | null>(null)

  const filteredReports = reports.filter(
    (report) =>
      report.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      report.title.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <DashboardLayout
      title="Test Reports"
      subtitle="View and track all test reports and certifications"
      breadcrumbs={[
        { label: 'Dashboard', href: '/dashboard' },
        { label: 'Reports' },
      ]}
    >
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-8">
        <div className="flex-1 max-w-md">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-foreground/40" />
            <Input
              placeholder="Search reports..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 h-10 bg-background border-border"
            />
          </div>
        </div>
        <Button className="flex items-center gap-2 bg-primary/10 hover:bg-primary/20 text-primary border border-primary/20">
          <Filter className="w-4 h-4" />
          Filter
        </Button>
      </div>

      {/* Reports Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {filteredReports.map((report) => {
          const StatusConfig = statusConfig[report.status as keyof typeof statusConfig]
          const StatusIcon = StatusConfig?.icon || Clock

          return (
            <div
              key={report.id}
              onClick={() => setSelectedReport(report)}
              className="bg-card border border-border rounded-xl p-5 hover:shadow-lg transition-all cursor-pointer group"
            >
              <div className="flex items-start justify-between mb-3">
                <FileText className="w-6 h-6 text-primary/60 group-hover:text-primary transition-colors" />
                <div className={`flex items-center gap-1 px-2 py-1 rounded-full border text-xs font-medium ${StatusConfig?.color}`}>
                  <StatusIcon className="w-3 h-3" />
                  {report.status}
                </div>
              </div>

              <h3 className="font-semibold text-foreground mb-2 line-clamp-2">{report.title}</h3>
              <p className="text-sm text-foreground/60 mb-3">{report.equipment}</p>

              <div className="space-y-2 mb-4 text-xs text-foreground/50">
                <div className="flex justify-between">
                  <span>Plant:</span>
                  <span className="font-medium">{report.plant}</span>
                </div>
                <div className="flex justify-between">
                  <span>Tests:</span>
                  <span className="font-medium">{report.tests.length}</span>
                </div>
              </div>

              <div className="flex items-center gap-2 pt-3 border-t border-border">
                <Button
                  size="sm"
                  variant="ghost"
                  className="flex-1 h-8 text-xs"
                  onClick={(e) => {
                    e.stopPropagation()
                  }}
                >
                  <Eye className="w-3 h-3 mr-1" />
                  View
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  className="flex-1 h-8 text-xs"
                  onClick={(e) => {
                    e.stopPropagation()
                  }}
                >
                  <Download className="w-3 h-3 mr-1" />
                  Download
                </Button>
              </div>
            </div>
          )
        })}
      </div>

      {/* Detail Modal */}
      {selectedReport && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-card border border-border rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            {/* Header */}
            <div className="sticky top-0 bg-card border-b border-border p-6 flex items-start justify-between">
              <div>
                <h2 className="text-2xl font-bold text-foreground mb-1">{selectedReport.id}</h2>
                <p className="text-foreground/60">{selectedReport.title}</p>
              </div>
              <button
                onClick={() => setSelectedReport(null)}
                className="text-foreground/40 hover:text-foreground"
              >
                ✕
              </button>
            </div>

            {/* Content */}
            <div className="p-6 space-y-6">
              {/* Info Cards */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-background rounded-lg p-4">
                  <p className="text-xs text-foreground/60 mb-1">Equipment</p>
                  <p className="font-semibold text-foreground">{selectedReport.equipment}</p>
                </div>
                <div className="bg-background rounded-lg p-4">
                  <p className="text-xs text-foreground/60 mb-1">Plant</p>
                  <p className="font-semibold text-foreground">{selectedReport.plant}</p>
                </div>
                <div className="bg-background rounded-lg p-4">
                  <p className="text-xs text-foreground/60 mb-1">Status</p>
                  <p className="font-semibold text-foreground">{selectedReport.status}</p>
                </div>
                <div className="bg-background rounded-lg p-4">
                  <p className="text-xs text-foreground/60 mb-1">Submitted</p>
                  <p className="font-semibold text-foreground">{selectedReport.timeline[0].date}</p>
                </div>
              </div>

              {/* Tests */}
              <div>
                <h3 className="font-semibold text-foreground mb-3">Tests Performed</h3>
                <div className="space-y-2">
                  {selectedReport.tests.map((test) => (
                    <div
                      key={test}
                      className="flex items-center gap-3 p-3 bg-background rounded-lg border border-border"
                    >
                      <CheckCircle className="w-5 h-5 text-green-600" />
                      <span className="text-sm text-foreground">{test}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Timeline */}
              <div>
                <h3 className="font-semibold text-foreground mb-4">Processing Timeline</h3>
                <div className="space-y-3">
                  {selectedReport.timeline.map((item, idx) => (
                    <div key={idx} className="flex items-start gap-4">
                      <div className="flex flex-col items-center">
                        <div
                          className={`w-8 h-8 rounded-full flex items-center justify-center border-2 ${
                            item.completed
                              ? 'bg-green-600 border-green-600'
                              : 'bg-background border-border'
                          }`}
                        >
                          {item.completed && (
                            <CheckCircle className="w-5 h-5 text-white" />
                          )}
                        </div>
                        {idx < selectedReport.timeline.length - 1 && (
                          <div
                            className={`w-1 h-8 ${
                              item.completed ? 'bg-green-600' : 'bg-border'
                            }`}
                          />
                        )}
                      </div>
                      <div className="pt-1">
                        <p className="font-semibold text-foreground">{item.step}</p>
                        {item.date && (
                          <p className="text-sm text-foreground/60">{item.date}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* QR Code Section */}
              <div className="bg-accent/5 rounded-lg p-4 text-center border border-accent/10">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <QrCode className="w-4 h-4 text-accent" />
                  <span className="text-sm font-medium text-foreground">QR Code</span>
                </div>
                <div className="w-32 h-32 bg-white rounded-lg mx-auto flex items-center justify-center border border-border">
                  <QrCode className="w-12 h-12 text-foreground/20" />
                </div>
                <p className="text-xs text-foreground/60 mt-2">Scan to verify certificate</p>
              </div>
            </div>

            {/* Footer */}
            <div className="sticky bottom-0 bg-card border-t border-border p-6 flex items-center gap-3">
              <Button
                variant="outline"
                onClick={() => setSelectedReport(null)}
                className="flex-1"
              >
                Close
              </Button>
              <Button className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground flex items-center gap-2">
                <Download className="w-4 h-4" />
                Download PDF
              </Button>
            </div>
          </div>
        </div>
      )}
    </DashboardLayout>
  )
}
