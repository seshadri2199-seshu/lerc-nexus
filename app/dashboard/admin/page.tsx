'use client'

import React, { useState } from 'react'
import { DashboardLayout } from '@/components/layouts/dashboard-layout'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Users,
  Building2,
  Shield,
  Settings,
  Plus,
  Search,
  MoreHorizontal,
  CheckCircle,
  AlertCircle,
  Lock,
  Unlock,
} from 'lucide-react'

const AdminTabs = [
  { id: 'users', label: 'User Management', icon: Users },
  { id: 'organizations', label: 'Organizations', icon: Building2 },
  { id: 'roles', label: 'Roles & Permissions', icon: Shield },
  { id: 'audit', label: 'Audit Logs', icon: Settings },
]

const users = [
  {
    id: 'USR-001',
    name: 'Rajesh Kumar',
    email: 'rajesh@lerc.com',
    role: 'Administrator',
    organization: 'LERC Nexus',
    status: 'Active',
    lastLogin: '2024-06-20',
  },
  {
    id: 'USR-002',
    name: 'Priya Sharma',
    email: 'priya@lerc.com',
    role: 'Lab Manager',
    organization: 'Plant A',
    status: 'Active',
    lastLogin: '2024-06-20',
  },
  {
    id: 'USR-003',
    name: 'Amit Patel',
    email: 'amit@lerc.com',
    role: 'Quality Assurance',
    organization: 'Plant B',
    status: 'Active',
    lastLogin: '2024-06-19',
  },
  {
    id: 'USR-004',
    name: 'Neha Singh',
    email: 'neha@lerc.com',
    role: 'Vendor',
    organization: 'TechEquip',
    status: 'Inactive',
    lastLogin: '2024-06-10',
  },
]

const auditLogs = [
  {
    id: 'LOG-001',
    action: 'User Login',
    user: 'Rajesh Kumar',
    timestamp: '2024-06-20 10:30:45',
    status: 'Success',
    details: 'Login from IP: 192.168.1.100',
  },
  {
    id: 'LOG-002',
    action: 'Report Downloaded',
    user: 'Priya Sharma',
    timestamp: '2024-06-20 10:15:20',
    status: 'Success',
    details: 'Downloaded report REP-2024-001',
  },
  {
    id: 'LOG-003',
    action: 'Permission Changed',
    user: 'Rajesh Kumar',
    timestamp: '2024-06-20 09:45:10',
    status: 'Success',
    details: 'Granted Lab Manager role to user USR-003',
  },
  {
    id: 'LOG-004',
    action: 'Failed Login Attempt',
    user: 'Unknown',
    timestamp: '2024-06-20 08:30:00',
    status: 'Failed',
    details: 'Failed login attempt from IP: 203.0.113.45',
  },
]

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState('users')
  const [searchQuery, setSearchQuery] = useState('')

  const filteredUsers = users.filter(
    (user) =>
      user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.email.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const filteredLogs = auditLogs.filter(
    (log) =>
      log.action.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.user.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <DashboardLayout
      title="Administration"
      subtitle="Manage system settings, users, and security"
      breadcrumbs={[
        { label: 'Dashboard', href: '/dashboard' },
        { label: 'Admin' },
      ]}
    >
      {/* Tabs */}
      <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
        {AdminTabs.map((tab) => {
          const Icon = tab.icon
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors whitespace-nowrap ${
                activeTab === tab.id
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-card border border-border text-foreground hover:border-primary'
              }`}
            >
              <Icon className="w-4 h-4" />
              {tab.label}
            </button>
          )
        })}
      </div>

      {/* User Management Tab */}
      {activeTab === 'users' && (
        <div className="space-y-6">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-6">
            <div className="flex-1 max-w-md">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-foreground/40" />
                <Input
                  placeholder="Search users..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 h-10 bg-background border-border"
                />
              </div>
            </div>
            <Button className="flex items-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground">
              <Plus className="w-4 h-4" />
              Add User
            </Button>
          </div>

          <div className="bg-card border border-border rounded-xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-background border-b border-border">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-foreground/60 uppercase">Name</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-foreground/60 uppercase">Email</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-foreground/60 uppercase">Role</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-foreground/60 uppercase">Organization</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-foreground/60 uppercase">Status</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-foreground/60 uppercase">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {filteredUsers.map((user) => (
                    <tr key={user.id} className="hover:bg-background/50 transition-colors">
                      <td className="px-6 py-4">
                        <p className="font-semibold text-foreground text-sm">{user.name}</p>
                        <p className="text-xs text-foreground/60">{user.id}</p>
                      </td>
                      <td className="px-6 py-4">
                        <p className="text-sm text-foreground">{user.email}</p>
                      </td>
                      <td className="px-6 py-4">
                        <div className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-accent/10 text-accent text-xs font-medium border border-accent/20">
                          <Shield className="w-3 h-3" />
                          {user.role}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <p className="text-sm text-foreground/60">{user.organization}</p>
                      </td>
                      <td className="px-6 py-4">
                        <div className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${
                          user.status === 'Active'
                            ? 'bg-green-50 text-green-700 border border-green-200'
                            : 'bg-gray-50 text-gray-700 border border-gray-200'
                        }`}>
                          {user.status === 'Active' ? (
                            <CheckCircle className="w-3 h-3" />
                          ) : (
                            <AlertCircle className="w-3 h-3" />
                          )}
                          {user.status}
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
        </div>
      )}

      {/* Audit Logs Tab */}
      {activeTab === 'audit' && (
        <div className="space-y-6">
          <div className="flex-1 max-w-md">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-foreground/40" />
              <Input
                placeholder="Search logs..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 h-10 bg-background border-border"
              />
            </div>
          </div>

          <div className="space-y-3">
            {filteredLogs.map((log) => (
              <div
                key={log.id}
                className="bg-card border border-border rounded-lg p-4 hover:shadow-md transition-shadow"
              >
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h4 className="font-semibold text-foreground">{log.action}</h4>
                    <p className="text-xs text-foreground/60 mt-1">{log.details}</p>
                  </div>
                  <div className={`flex items-center gap-1 px-2 py-1 rounded-full border text-xs font-medium ${
                    log.status === 'Success'
                      ? 'bg-green-50 text-green-700 border-green-200'
                      : 'bg-red-50 text-red-700 border-red-200'
                  }`}>
                    {log.status === 'Success' ? (
                      <CheckCircle className="w-3 h-3" />
                    ) : (
                      <AlertCircle className="w-3 h-3" />
                    )}
                    {log.status}
                  </div>
                </div>
                <div className="flex items-center justify-between text-xs text-foreground/60">
                  <span>{log.user}</span>
                  <span>{log.timestamp}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Organizations Tab */}
      {activeTab === 'organizations' && (
        <div className="bg-card border border-border rounded-xl p-8 text-center">
          <Building2 className="w-12 h-12 text-foreground/20 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-foreground mb-2">Organization Management</h3>
          <p className="text-foreground/60">Organization settings coming soon</p>
        </div>
      )}

      {/* Roles & Permissions Tab */}
      {activeTab === 'roles' && (
        <div className="bg-card border border-border rounded-xl p-8 text-center">
          <Shield className="w-12 h-12 text-foreground/20 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-foreground mb-2">Roles & Permissions</h3>
          <p className="text-foreground/60">Role management settings coming soon</p>
        </div>
      )}
    </DashboardLayout>
  )
}
