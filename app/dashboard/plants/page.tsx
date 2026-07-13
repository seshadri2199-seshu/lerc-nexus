'use client'

import React, { useState } from 'react'
import { DashboardLayout } from '@/components/layouts/dashboard-layout'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Search, Plus, MoreHorizontal, MapPin, Users, Box, TrendingUp } from 'lucide-react'

const plants = [
  {
    id: 'PLT-001',
    name: 'Plant A - Mumbai',
    location: 'Mumbai, Maharashtra',
    equipment: 245,
    staff: 12,
    tests: 340,
    status: 'Active',
  },
  {
    id: 'PLT-002',
    name: 'Plant B - Bangalore',
    location: 'Bangalore, Karnataka',
    equipment: 189,
    staff: 9,
    tests: 267,
    status: 'Active',
  },
  {
    id: 'PLT-003',
    name: 'Plant C - Delhi',
    location: 'Delhi, NCR',
    equipment: 156,
    staff: 8,
    tests: 189,
    status: 'Active',
  },
  {
    id: 'PLT-004',
    name: 'Plant D - Chennai',
    location: 'Chennai, Tamil Nadu',
    equipment: 123,
    staff: 6,
    tests: 142,
    status: 'Active',
  },
  {
    id: 'PLT-005',
    name: 'Plant E - Kolkata',
    location: 'Kolkata, West Bengal',
    equipment: 94,
    staff: 5,
    tests: 98,
    status: 'Operational',
  },
]

export default function PlantsPage() {
  const [searchQuery, setSearchQuery] = useState('')

  const filteredPlants = plants.filter(
    (plant) =>
      plant.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      plant.location.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <DashboardLayout
      title="Plants"
      subtitle="Manage and monitor laboratory plants"
      breadcrumbs={[
        { label: 'Dashboard', href: '/dashboard' },
        { label: 'Plants' },
      ]}
    >
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-8">
        <div className="flex-1 max-w-md">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-foreground/40" />
            <Input
              placeholder="Search plants..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 h-10 bg-background border-border"
            />
          </div>
        </div>
        <Button className="flex items-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground">
          <Plus className="w-4 h-4" />
          Add Plant
        </Button>
      </div>

      {/* Plants Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredPlants.map((plant) => (
          <div
            key={plant.id}
            className="bg-card border border-border rounded-xl p-6 hover:shadow-lg transition-shadow group"
          >
            {/* Header */}
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Box className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">{plant.name}</h3>
                  <p className="text-xs text-foreground/60 flex items-center gap-1 mt-1">
                    <MapPin className="w-3 h-3" />
                    {plant.location}
                  </p>
                </div>
              </div>
              <button className="p-2 opacity-0 group-hover:opacity-100 hover:bg-accent/10 rounded-lg transition-all">
                <MoreHorizontal className="w-4 h-4 text-foreground/60" />
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-3 py-4 border-t border-b border-border">
              <div className="text-center">
                <div className="flex items-center justify-center gap-1 mb-1">
                  <Box className="w-4 h-4 text-primary/60" />
                </div>
                <p className="text-sm font-semibold text-foreground">{plant.equipment}</p>
                <p className="text-xs text-foreground/60">Equipment</p>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center gap-1 mb-1">
                  <Users className="w-4 h-4 text-accent/60" />
                </div>
                <p className="text-sm font-semibold text-foreground">{plant.staff}</p>
                <p className="text-xs text-foreground/60">Staff</p>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center gap-1 mb-1">
                  <TrendingUp className="w-4 h-4 text-green-600" />
                </div>
                <p className="text-sm font-semibold text-foreground">{plant.tests}</p>
                <p className="text-xs text-foreground/60">Tests</p>
              </div>
            </div>

            {/* Status */}
            <div className="mt-4 flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-600" />
              <span className="text-xs font-medium text-foreground/60">{plant.status}</span>
            </div>
          </div>
        ))}
      </div>
    </DashboardLayout>
  )
}
