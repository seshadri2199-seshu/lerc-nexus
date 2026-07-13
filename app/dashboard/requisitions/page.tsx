'use client'

import React, { useState } from 'react'
import { DashboardLayout } from '@/components/layouts/dashboard-layout'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Plus,
  Search,
  ChevronRight,
  Check,
  Clock,
  AlertCircle,
  FileText,
  MoreHorizontal,
} from 'lucide-react'

const requisitions = [
  {
    id: 'REQ-2024-001',
    equipment: 'Industrial Pressure Gauge',
    plant: 'Plant A',
    status: 'Completed',
    progress: 100,
    date: '2024-06-15',
    type: 'Electrical Test',
  },
  {
    id: 'REQ-2024-002',
    equipment: 'Thermal Flow Meter',
    plant: 'Plant B',
    status: 'Testing',
    progress: 65,
    date: '2024-06-18',
    type: 'Thermal Analysis',
  },
  {
    id: 'REQ-2024-003',
    equipment: 'Chemical Analyzer',
    plant: 'Plant C',
    status: 'Pending',
    progress: 20,
    date: '2024-06-20',
    type: 'Chemical Test',
  },
  {
    id: 'REQ-2024-004',
    equipment: 'Mechanical Tensile Tester',
    plant: 'Plant A',
    status: 'Verification',
    progress: 80,
    date: '2024-06-19',
    type: 'Mechanical Test',
  },
  {
    id: 'REQ-2024-005',
    equipment: 'Vibration Monitor',
    plant: 'Plant D',
    status: 'Completed',
    progress: 100,
    date: '2024-06-14',
    type: 'Mechanical Test',
  },
]

const statusConfig = {
  Completed: { color: 'bg-green-50 text-green-700 border-green-200', icon: Check },
  Testing: { color: 'bg-blue-50 text-blue-700 border-blue-200', icon: Clock },
  Pending: { color: 'bg-yellow-50 text-yellow-700 border-yellow-200', icon: AlertCircle },
  Verification: { color: 'bg-purple-50 text-purple-700 border-purple-200', icon: FileText },
}

export default function RequisitionsPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [showWizard, setShowWizard] = useState(false)
  const [wizardStep, setWizardStep] = useState(1)

  const filteredRequisitions = requisitions.filter(
    (req) =>
      req.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      req.equipment.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <DashboardLayout
      title="Test Requisitions"
      subtitle="Manage and track test requests across all plants"
      breadcrumbs={[
        { label: 'Dashboard', href: '/dashboard' },
        { label: 'Requisitions' },
      ]}
    >
      {/* Header with search and action */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-8">
        <div className="flex-1 max-w-md">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-foreground/40" />
            <Input
              placeholder="Search by ID or equipment..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 h-10 bg-background border-border"
            />
          </div>
        </div>
        <Button
          onClick={() => {
            setShowWizard(true)
            setWizardStep(1)
          }}
          className="flex items-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground"
        >
          <Plus className="w-4 h-4" />
          New Requisition
        </Button>
      </div>

      {/* Requisitions List */}
      <div className="space-y-3">
        {filteredRequisitions.map((req) => {
          const StatusIcon = statusConfig[req.status as keyof typeof statusConfig]?.icon || Clock
          const statusStyle = statusConfig[req.status as keyof typeof statusConfig]?.color || ''

          return (
            <div
              key={req.id}
              className="bg-card border border-border rounded-xl p-4 hover:shadow-md transition-shadow group"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="font-semibold text-foreground">{req.id}</h3>
                    <div className={`flex items-center gap-1 px-2 py-1 rounded-full border text-xs font-medium ${statusStyle}`}>
                      <StatusIcon className="w-3 h-3" />
                      {req.status}
                    </div>
                  </div>
                  <p className="text-sm text-foreground/60">{req.equipment}</p>
                  <div className="flex items-center gap-4 mt-2 text-xs text-foreground/50">
                    <span>{req.plant}</span>
                    <span>{req.type}</span>
                    <span>{req.date}</span>
                  </div>
                </div>
                <button className="p-2 opacity-0 group-hover:opacity-100 hover:bg-accent/10 rounded-lg transition-all">
                  <MoreHorizontal className="w-4 h-4 text-foreground/60" />
                </button>
              </div>

              {/* Progress bar */}
              <div className="flex items-center gap-3">
                <div className="flex-1 h-2 bg-background rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-primary to-accent rounded-full transition-all"
                    style={{ width: `${req.progress}%` }}
                  />
                </div>
                <span className="text-xs font-medium text-foreground/60 min-w-fit">{req.progress}%</span>
              </div>
            </div>
          )
        })}
      </div>

      {/* Wizard Modal */}
      {showWizard && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-card border border-border rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            {/* Wizard Header */}
            <div className="sticky top-0 bg-card border-b border-border p-6">
              <h2 className="text-2xl font-bold text-foreground mb-4">New Test Requisition</h2>

              {/* Progress steps */}
              <div className="flex items-center justify-between">
                {[1, 2, 3, 4, 5].map((step) => (
                  <React.Fragment key={step}>
                    <div className="flex flex-col items-center gap-2">
                      <div
                        className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${
                          step <= wizardStep
                            ? 'bg-primary text-primary-foreground'
                            : 'bg-background border border-border text-foreground/60'
                        }`}
                      >
                        {step < wizardStep ? <Check className="w-5 h-5" /> : step}
                      </div>
                      <span className="text-xs text-foreground/60 hidden sm:inline">
                        {['Equipment', 'Details', 'Tests', 'Review', 'Confirm'][step - 1]}
                      </span>
                    </div>
                    {step < 5 && (
                      <div
                        className={`flex-1 h-1 mx-2 ${
                          step < wizardStep ? 'bg-primary' : 'bg-border'
                        }`}
                      />
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>

            {/* Wizard Content */}
            <div className="p-6 space-y-6">
              {wizardStep === 1 && (
                <div className="space-y-4">
                  <h3 className="font-semibold text-foreground">Select Equipment</h3>
                  <div className="space-y-2">
                    {['Pressure Gauge', 'Temperature Sensor', 'Flow Meter', 'Analyzer Unit'].map((item) => (
                      <label
                        key={item}
                        className="flex items-center gap-3 p-3 border border-border rounded-lg hover:bg-accent/5 cursor-pointer"
                      >
                        <input type="radio" name="equipment" className="w-4 h-4 accent-primary" />
                        <span className="text-sm text-foreground">{item}</span>
                      </label>
                    ))}
                  </div>
                </div>
              )}

              {wizardStep === 2 && (
                <div className="space-y-4">
                  <h3 className="font-semibold text-foreground">Equipment Details</h3>
                  <div className="space-y-3">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-1">Equipment ID</label>
                      <Input placeholder="EQ-2024-001" className="h-10 bg-background border-border" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-1">Manufacturer</label>
                      <Input placeholder="Enter manufacturer name" className="h-10 bg-background border-border" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-1">Model Number</label>
                      <Input placeholder="e.g., Model-X100" className="h-10 bg-background border-border" />
                    </div>
                  </div>
                </div>
              )}

              {wizardStep === 3 && (
                <div className="space-y-4">
                  <h3 className="font-semibold text-foreground">Select Tests</h3>
                  <div className="space-y-2">
                    {['Electrical Test', 'Thermal Analysis', 'Mechanical Test', 'Chemical Analysis'].map(
                      (test) => (
                        <label
                          key={test}
                          className="flex items-center gap-3 p-3 border border-border rounded-lg hover:bg-accent/5 cursor-pointer"
                        >
                          <input type="checkbox" className="w-4 h-4 accent-primary" />
                          <span className="text-sm text-foreground">{test}</span>
                        </label>
                      )
                    )}
                  </div>
                </div>
              )}

              {wizardStep === 4 && (
                <div className="space-y-4">
                  <h3 className="font-semibold text-foreground">Review Information</h3>
                  <div className="space-y-3 bg-background rounded-lg p-4">
                    <div className="flex justify-between">
                      <span className="text-sm text-foreground/60">Equipment:</span>
                      <span className="font-medium text-foreground">Selected Equipment</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-foreground/60">Tests:</span>
                      <span className="font-medium text-foreground">Multiple Selected</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-foreground/60">Priority:</span>
                      <span className="font-medium text-foreground">Standard</span>
                    </div>
                  </div>
                </div>
              )}

              {wizardStep === 5 && (
                <div className="space-y-4">
                  <h3 className="font-semibold text-foreground">Confirmation</h3>
                  <div className="bg-green-50 border border-green-200 rounded-lg p-4 text-center">
                    <Check className="w-12 h-12 text-green-600 mx-auto mb-2" />
                    <p className="font-semibold text-green-900">Requisition Created Successfully!</p>
                    <p className="text-sm text-green-700 mt-1">Your test request has been submitted for processing.</p>
                  </div>
                </div>
              )}
            </div>

            {/* Wizard Footer */}
            <div className="sticky bottom-0 bg-card border-t border-border p-6 flex items-center justify-between">
              <Button
                onClick={() => (wizardStep > 1 ? setWizardStep(wizardStep - 1) : setShowWizard(false))}
                variant="outline"
              >
                {wizardStep === 1 ? 'Cancel' : 'Back'}
              </Button>
              <Button
                onClick={() => {
                  if (wizardStep < 5) {
                    setWizardStep(wizardStep + 1)
                  } else {
                    setShowWizard(false)
                  }
                }}
                className="bg-primary hover:bg-primary/90 text-primary-foreground flex items-center gap-2"
              >
                {wizardStep === 5 ? 'Done' : 'Next'}
                {wizardStep < 5 && <ChevronRight className="w-4 h-4" />}
              </Button>
            </div>
          </div>
        </div>
      )}
    </DashboardLayout>
  )
}
