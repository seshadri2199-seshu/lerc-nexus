'use client'

import React, { useState } from 'react'
import { DashboardLayout } from '@/components/layouts/dashboard-layout'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import {
  Search,
  Plus,
  MoreHorizontal,
  Globe,
  Phone,
  Mail,
  Star,
  TrendingUp,
  Package,
} from 'lucide-react'

const vendors = [
  {
    id: 'VND-001',
    name: 'TechEquip Solutions',
    category: 'Equipment Supplier',
    contact: 'John Martin',
    email: 'john@techequip.com',
    phone: '+91-9876543220',
    website: 'www.techequip.com',
    rating: 4.8,
    orders: 245,
    status: 'Active',
  },
  {
    id: 'VND-002',
    name: 'PrecisionTest Labs',
    category: 'Testing Services',
    contact: 'Sarah Johnson',
    email: 'sarah@precisiontest.com',
    phone: '+91-9876543221',
    website: 'www.precisiontest.com',
    rating: 4.6,
    orders: 187,
    status: 'Active',
  },
  {
    id: 'VND-003',
    name: 'Global Parts Inc',
    category: 'Parts & Components',
    contact: 'Mike Chen',
    email: 'mike@globalparts.com',
    phone: '+91-9876543222',
    website: 'www.globalparts.com',
    rating: 4.5,
    orders: 156,
    status: 'Active',
  },
  {
    id: 'VND-004',
    name: 'Quality Compliance Ltd',
    category: 'Certification Services',
    contact: 'Emma Wilson',
    email: 'emma@qualitycompliance.com',
    phone: '+91-9876543223',
    website: 'www.qualitycompliance.com',
    rating: 4.9,
    orders: 203,
    status: 'Active',
  },
  {
    id: 'VND-005',
    name: 'Advanced Materials Co',
    category: 'Materials & Chemicals',
    contact: 'David Brown',
    email: 'david@advmaterials.com',
    phone: '+91-9876543224',
    website: 'www.advmaterials.com',
    rating: 4.3,
    orders: 92,
    status: 'Inactive',
  },
]

const categoryColors: Record<string, string> = {
  'Equipment Supplier': 'bg-blue-50 text-blue-700 border-blue-200',
  'Testing Services': 'bg-green-50 text-green-700 border-green-200',
  'Parts & Components': 'bg-purple-50 text-purple-700 border-purple-200',
  'Certification Services': 'bg-orange-50 text-orange-700 border-orange-200',
  'Materials & Chemicals': 'bg-red-50 text-red-700 border-red-200',
}

export default function VendorsPage() {
  const [searchQuery, setSearchQuery] = useState('')

  const filteredVendors = vendors.filter(
    (vendor) =>
      vendor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      vendor.category.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <DashboardLayout
      title="Vendors"
      subtitle="Manage supplier and vendor relationships"
      breadcrumbs={[
        { label: 'Dashboard', href: '/dashboard' },
        { label: 'Vendors' },
      ]}
    >
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-8">
        <div className="flex-1 max-w-md">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-foreground/40" />
            <Input
              placeholder="Search vendors..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 h-10 bg-background border-border"
            />
          </div>
        </div>
        <Button className="flex items-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground">
          <Plus className="w-4 h-4" />
          Add Vendor
        </Button>
      </div>

      {/* Vendors Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredVendors.map((vendor) => (
          <div
            key={vendor.id}
            className="bg-card border border-border rounded-xl p-6 hover:shadow-lg transition-shadow group"
          >
            {/* Header */}
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <h3 className="font-semibold text-foreground text-lg">{vendor.name}</h3>
                <div className={`inline-flex items-center gap-1 px-2 py-1 rounded-full border text-xs font-medium mt-2 ${categoryColors[vendor.category]}`}>
                  <Package className="w-3 h-3" />
                  {vendor.category}
                </div>
              </div>
              <button className="p-2 opacity-0 group-hover:opacity-100 hover:bg-accent/10 rounded-lg transition-all">
                <MoreHorizontal className="w-4 h-4 text-foreground/60" />
              </button>
            </div>

            {/* Contact Info */}
            <div className="space-y-2 my-4 pb-4 border-b border-border">
              <div className="text-sm text-foreground/60">
                <span className="font-medium text-foreground">Contact:</span> {vendor.contact}
              </div>
              <div className="flex items-center gap-2 text-sm text-foreground/60">
                <Mail className="w-4 h-4" />
                <a href={`mailto:${vendor.email}`} className="hover:text-primary">
                  {vendor.email}
                </a>
              </div>
              <div className="flex items-center gap-2 text-sm text-foreground/60">
                <Phone className="w-4 h-4" />
                <a href={`tel:${vendor.phone}`} className="hover:text-primary">
                  {vendor.phone}
                </a>
              </div>
              <div className="flex items-center gap-2 text-sm text-foreground/60">
                <Globe className="w-4 h-4" />
                <a href={`https://${vendor.website}`} target="_blank" rel="noopener noreferrer" className="hover:text-primary">
                  {vendor.website}
                </a>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-3 mb-4">
              <div className="text-center">
                <div className="flex items-center justify-center gap-1 mb-1">
                  <Star className="w-4 h-4 text-yellow-500" />
                </div>
                <p className="text-sm font-semibold text-foreground">{vendor.rating}</p>
                <p className="text-xs text-foreground/60">Rating</p>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center gap-1 mb-1">
                  <TrendingUp className="w-4 h-4 text-green-600" />
                </div>
                <p className="text-sm font-semibold text-foreground">{vendor.orders}</p>
                <p className="text-xs text-foreground/60">Orders</p>
              </div>
              <div className="text-center">
                <div className={`w-2 h-2 rounded-full mx-auto mb-1 ${
                  vendor.status === 'Active' ? 'bg-green-600' : 'bg-gray-400'
                }`} />
                <p className="text-xs font-medium text-foreground/60">{vendor.status}</p>
              </div>
            </div>

            {/* Action Button */}
            <Button
              variant="outline"
              className="w-full"
            >
              View Details
            </Button>
          </div>
        ))}
      </div>
    </DashboardLayout>
  )
}
