'use client'

import React, { useState } from 'react'
import { DashboardLayout } from '@/components/layouts/dashboard-layout'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Search, Download, Eye, Award, Calendar, CheckCircle, Share2 } from 'lucide-react'

const certificates = [
  {
    id: 'CERT-2024-001',
    equipment: 'Industrial Pressure Gauge',
    certificateNumber: 'IND-PG-001-2024',
    issuedDate: '2024-06-15',
    expiryDate: '2025-06-15',
    status: 'Valid',
    issuer: 'LERC Laboratory',
    testsPassed: 'All Tests',
  },
  {
    id: 'CERT-2024-002',
    equipment: 'Thermal Flow Meter',
    certificateNumber: 'TRM-FM-002-2024',
    issuedDate: '2024-05-20',
    expiryDate: '2025-05-20',
    status: 'Valid',
    issuer: 'LERC Laboratory',
    testsPassed: 'All Tests',
  },
  {
    id: 'CERT-2024-003',
    equipment: 'Mechanical Tensile Tester',
    certificateNumber: 'MEC-TT-003-2024',
    issuedDate: '2024-04-10',
    expiryDate: '2025-04-10',
    status: 'Expiring Soon',
    issuer: 'LERC Laboratory',
    testsPassed: 'All Tests',
  },
  {
    id: 'CERT-2024-004',
    equipment: 'Vibration Monitor',
    certificateNumber: 'VIB-VM-004-2024',
    issuedDate: '2023-06-20',
    expiryDate: '2024-06-20',
    status: 'Expired',
    issuer: 'LERC Laboratory',
    testsPassed: 'All Tests',
  },
]

const statusConfig = {
  Valid: { color: 'bg-green-50 text-green-700 border-green-200', icon: CheckCircle },
  'Expiring Soon': { color: 'bg-yellow-50 text-yellow-700 border-yellow-200', icon: Calendar },
  Expired: { color: 'bg-red-50 text-red-700 border-red-200', icon: 'X' },
}

export default function CertificatesPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCert, setSelectedCert] = useState<(typeof certificates)[0] | null>(null)

  const filteredCerts = certificates.filter(
    (cert) =>
      cert.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      cert.equipment.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <DashboardLayout
      title="Certificates"
      subtitle="View and manage equipment certifications"
      breadcrumbs={[
        { label: 'Dashboard', href: '/dashboard' },
        { label: 'Certificates' },
      ]}
    >
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-8">
        <div className="flex-1 max-w-md">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-foreground/40" />
            <Input
              placeholder="Search certificates..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 h-10 bg-background border-border"
            />
          </div>
        </div>
      </div>

      {/* Certificates Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredCerts.map((cert) => {
          const StatusConfig = statusConfig[cert.status as keyof typeof statusConfig]

          return (
            <div
              key={cert.id}
              className="bg-card border border-border rounded-xl overflow-hidden hover:shadow-lg transition-shadow group"
            >
              {/* Certificate Header */}
              <div className="bg-gradient-to-r from-primary/10 to-accent/10 border-b border-border p-4">
                <div className="flex items-start justify-between mb-2">
                  <Award className="w-6 h-6 text-primary/60" />
                  <div className={`flex items-center gap-1 px-2 py-1 rounded-full border text-xs font-medium ${StatusConfig?.color}`}>
                    {StatusConfig?.icon === CheckCircle ? (
                      <CheckCircle className="w-3 h-3" />
                    ) : StatusConfig?.icon === Calendar ? (
                      <Calendar className="w-3 h-3" />
                    ) : (
                      <span>✕</span>
                    )}
                    {cert.status}
                  </div>
                </div>
                <h3 className="font-semibold text-foreground text-lg">{cert.equipment}</h3>
              </div>

              {/* Certificate Content */}
              <div className="p-4 space-y-4">
                <div className="space-y-3">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="text-xs text-foreground/60 mb-1">Certificate Number</p>
                      <p className="font-mono text-sm font-semibold text-foreground">{cert.certificateNumber}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <p className="text-xs text-foreground/60 mb-1">Issued</p>
                      <p className="text-sm font-medium text-foreground">{cert.issuedDate}</p>
                    </div>
                    <div>
                      <p className="text-xs text-foreground/60 mb-1">Expires</p>
                      <p className="text-sm font-medium text-foreground">{cert.expiryDate}</p>
                    </div>
                  </div>

                  <div>
                    <p className="text-xs text-foreground/60 mb-1">Issuer</p>
                    <p className="text-sm text-foreground">{cert.issuer}</p>
                  </div>

                  <div>
                    <p className="text-xs text-foreground/60 mb-1">Tests Passed</p>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      <span className="text-sm text-foreground">{cert.testsPassed}</span>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2 pt-3 border-t border-border">
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => setSelectedCert(cert)}
                    className="flex-1 h-9 text-xs"
                  >
                    <Eye className="w-3 h-3 mr-1" />
                    View
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    className="flex-1 h-9 text-xs"
                  >
                    <Download className="w-3 h-3 mr-1" />
                    Download
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    className="flex-1 h-9 text-xs"
                  >
                    <Share2 className="w-3 h-3 mr-1" />
                    Share
                  </Button>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Certificate Preview Modal */}
      {selectedCert && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-card border border-border rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            {/* Header */}
            <div className="sticky top-0 bg-card border-b border-border p-6 flex items-start justify-between">
              <div>
                <h2 className="text-2xl font-bold text-foreground">Certificate</h2>
                <p className="text-foreground/60">{selectedCert.certificateNumber}</p>
              </div>
              <button
                onClick={() => setSelectedCert(null)}
                className="text-foreground/40 hover:text-foreground"
              >
                ✕
              </button>
            </div>

            {/* Certificate Content */}
            <div className="p-8">
              {/* Certificate Frame */}
              <div className="bg-white rounded-lg border-4 border-primary p-12 text-center space-y-6">
                {/* Header */}
                <div className="space-y-2 pb-4 border-b-2 border-primary/20">
                  <Award className="w-16 h-16 text-primary mx-auto" />
                  <h3 className="text-3xl font-bold text-primary">Certificate of Compliance</h3>
                </div>

                {/* Body */}
                <div className="space-y-4">
                  <p className="text-foreground/60 text-sm">This is to certify that the equipment:</p>
                  <p className="text-2xl font-bold text-foreground">{selectedCert.equipment}</p>

                  <p className="text-foreground/60 text-sm">
                    has been tested and verified to meet all applicable standards and regulations.
                  </p>

                  <div className="grid grid-cols-2 gap-6 py-4">
                    <div>
                      <p className="text-xs text-foreground/60 uppercase tracking-wide">Certificate No.</p>
                      <p className="font-mono text-lg font-bold text-foreground">{selectedCert.certificateNumber}</p>
                    </div>
                    <div>
                      <p className="text-xs text-foreground/60 uppercase tracking-wide">Plant</p>
                      <p className="font-semibold text-foreground">Plant A</p>
                    </div>
                    <div>
                      <p className="text-xs text-foreground/60 uppercase tracking-wide">Issued Date</p>
                      <p className="font-semibold text-foreground">{selectedCert.issuedDate}</p>
                    </div>
                    <div>
                      <p className="text-xs text-foreground/60 uppercase tracking-wide">Expiry Date</p>
                      <p className="font-semibold text-foreground">{selectedCert.expiryDate}</p>
                    </div>
                  </div>
                </div>

                {/* Footer */}
                <div className="pt-4 border-t-2 border-primary/20 space-y-2">
                  <p className="text-sm font-semibold text-foreground">LERC Nexus Laboratory</p>
                  <p className="text-xs text-foreground/60">Authorized Testing & Certification Laboratory</p>
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="sticky bottom-0 bg-card border-t border-border p-6 flex items-center gap-3">
              <Button
                variant="outline"
                onClick={() => setSelectedCert(null)}
                className="flex-1"
              >
                Close
              </Button>
              <Button className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground flex items-center gap-2">
                <Download className="w-4 h-4" />
                Download Certificate
              </Button>
            </div>
          </div>
        </div>
      )}
    </DashboardLayout>
  )
}
