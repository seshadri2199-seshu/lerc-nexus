'use client'

import React, { useState } from 'react'
import { DashboardLayout } from '@/components/layouts/dashboard-layout'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Search, Plus, MoreHorizontal, Mail, Phone, Badge, User } from 'lucide-react'

const staff = [
  {
    id: 'STF-001',
    name: 'Dr. Rajesh Kumar',
    role: 'Senior Lab Manager',
    plant: 'Plant A',
    email: 'rajesh@lerc.com',
    phone: '+91-9876543210',
    status: 'Active',
  },
  {
    id: 'STF-002',
    name: 'Priya Sharma',
    role: 'Test Technician',
    plant: 'Plant A',
    email: 'priya@lerc.com',
    phone: '+91-9876543211',
    status: 'Active',
  },
  {
    id: 'STF-003',
    name: 'Amit Patel',
    role: 'Quality Assurance',
    plant: 'Plant B',
    email: 'amit@lerc.com',
    phone: '+91-9876543212',
    status: 'Active',
  },
  {
    id: 'STF-004',
    name: 'Neha Singh',
    role: 'Test Technician',
    plant: 'Plant C',
    email: 'neha@lerc.com',
    phone: '+91-9876543213',
    status: 'Active',
  },
  {
    id: 'STF-005',
    name: 'Vikram Desai',
    role: 'Equipment Specialist',
    plant: 'Plant D',
    email: 'vikram@lerc.com',
    phone: '+91-9876543214',
    status: 'Active',
  },
  {
    id: 'STF-006',
    name: 'Deepak Verma',
    role: 'Lab Assistant',
    plant: 'Plant E',
    email: 'deepak@lerc.com',
    phone: '+91-9876543215',
    status: 'On Leave',
  },
]

const roleColors: Record<string, string> = {
  'Senior Lab Manager': 'bg-purple-50 text-purple-700 border-purple-200',
  'Test Technician': 'bg-blue-50 text-blue-700 border-blue-200',
  'Quality Assurance': 'bg-green-50 text-green-700 border-green-200',
  'Equipment Specialist': 'bg-orange-50 text-orange-700 border-orange-200',
  'Lab Assistant': 'bg-yellow-50 text-yellow-700 border-yellow-200',
}

export default function LabStaffPage() {
  const [searchQuery, setSearchQuery] = useState('')

  const filteredStaff = staff.filter(
    (person) =>
      person.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      person.role.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <DashboardLayout
      title="Lab Staff"
      subtitle="Manage laboratory team members"
      breadcrumbs={[
        { label: 'Dashboard', href: '/dashboard' },
        { label: 'Lab Staff' },
      ]}
    >
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-8">
        <div className="flex-1 max-w-md">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-foreground/40" />
            <Input
              placeholder="Search staff..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 h-10 bg-background border-border"
            />
          </div>
        </div>
        <Button className="flex items-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground">
          <Plus className="w-4 h-4" />
          Add Staff Member
        </Button>
      </div>

      {/* Staff Table */}
      <div className="bg-card border border-border rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-background border-b border-border">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-semibold text-foreground/60 uppercase">Name</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-foreground/60 uppercase">Role</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-foreground/60 uppercase">Plant</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-foreground/60 uppercase">Contact</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-foreground/60 uppercase">Status</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-foreground/60 uppercase">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filteredStaff.map((person) => (
                <tr key={person.id} className="hover:bg-background/50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                        <User className="w-4 h-4 text-primary" />
                      </div>
                      <div>
                        <p className="font-semibold text-foreground text-sm">{person.name}</p>
                        <p className="text-xs text-foreground/60">{person.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className={`inline-flex items-center gap-1 px-2 py-1 rounded-full border text-xs font-medium ${roleColors[person.role]}`}>
                      <Badge className="w-3 h-3" />
                      {person.role}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-sm text-foreground">{person.plant}</p>
                  </td>
                  <td className="px-6 py-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-1 text-xs text-foreground/60">
                        <Mail className="w-3 h-3" />
                        {person.email}
                      </div>
                      <div className="flex items-center gap-1 text-xs text-foreground/60">
                        <Phone className="w-3 h-3" />
                        {person.phone}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${
                      person.status === 'Active'
                        ? 'bg-green-50 text-green-700'
                        : 'bg-yellow-50 text-yellow-700'
                    }`}>
                      <div className={`w-2 h-2 rounded-full ${
                        person.status === 'Active' ? 'bg-green-600' : 'bg-yellow-600'
                      }`} />
                      {person.status}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <button className="p-2 hover:bg-accent/10 rounded-lg transition-colors">
                      <MoreHorizontal className="w-4 h-4 text-foreground/60" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </DashboardLayout>
  )
}
