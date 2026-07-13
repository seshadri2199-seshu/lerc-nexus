'use client'

import React, { useState } from 'react'
import { DashboardLayout } from '@/components/layouts/dashboard-layout'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { User, Lock, Bell, Shield, LogOut, Save, Camera } from 'lucide-react'

const settingsTabs = [
  { id: 'profile', label: 'Profile', icon: User },
  { id: 'password', label: 'Security', icon: Lock },
  { id: 'notifications', label: 'Notifications', icon: Bell },
  { id: 'privacy', label: 'Privacy', icon: Shield },
]

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState('profile')
  const [formData, setFormData] = useState({
    firstName: 'Rajesh',
    lastName: 'Kumar',
    email: 'rajesh@lerc.com',
    phone: '+91-9876543210',
    role: 'Administrator',
    organization: 'LERC Nexus',
    department: 'System Administration',
  })

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  return (
    <DashboardLayout
      title="Settings"
      subtitle="Manage your account and preferences"
      breadcrumbs={[
        { label: 'Dashboard', href: '/dashboard' },
        { label: 'Settings' },
      ]}
    >
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar Tabs */}
        <div className="lg:col-span-1">
          <div className="space-y-2">
            {settingsTabs.map((tab) => {
              const Icon = tab.icon
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-colors text-left ${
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
        </div>

        {/* Main Content */}
        <div className="lg:col-span-3">
          {/* Profile Tab */}
          {activeTab === 'profile' && (
            <div className="space-y-6">
              <div className="bg-card border border-border rounded-xl p-8">
                <h2 className="text-xl font-semibold text-foreground mb-6">Profile Information</h2>

                {/* Avatar Section */}
                <div className="flex items-center gap-6 mb-8 pb-8 border-b border-border">
                  <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-bold text-2xl">
                    RK
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground/60 mb-2">Profile Picture</p>
                    <Button variant="outline" size="sm" className="gap-2">
                      <Camera className="w-4 h-4" />
                      Change Avatar
                    </Button>
                  </div>
                </div>

                {/* Form Fields */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">First Name</label>
                    <Input
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleInputChange}
                      className="bg-background border-border"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Last Name</label>
                    <Input
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleInputChange}
                      className="bg-background border-border"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Email Address</label>
                    <Input
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="bg-background border-border"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Phone Number</label>
                    <Input
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="bg-background border-border"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Role</label>
                    <Input
                      name="role"
                      value={formData.role}
                      disabled
                      className="bg-muted border-border"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Organization</label>
                    <Input
                      name="organization"
                      value={formData.organization}
                      disabled
                      className="bg-muted border-border"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-foreground mb-2">Department</label>
                    <Input
                      name="department"
                      value={formData.department}
                      onChange={handleInputChange}
                      className="bg-background border-border"
                    />
                  </div>
                </div>

                <div className="flex gap-3">
                  <Button className="gap-2 bg-primary hover:bg-primary/90 text-primary-foreground">
                    <Save className="w-4 h-4" />
                    Save Changes
                  </Button>
                  <Button variant="outline">Cancel</Button>
                </div>
              </div>
            </div>
          )}

          {/* Security Tab */}
          {activeTab === 'password' && (
            <div className="bg-card border border-border rounded-xl p-8">
              <h2 className="text-xl font-semibold text-foreground mb-6">Security Settings</h2>

              <div className="space-y-6 max-w-xl">
                <div>
                  <h3 className="font-medium text-foreground mb-4">Change Password</h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">Current Password</label>
                      <Input type="password" placeholder="••••••••" className="bg-background border-border" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">New Password</label>
                      <Input type="password" placeholder="••••••••" className="bg-background border-border" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">Confirm New Password</label>
                      <Input type="password" placeholder="••••••••" className="bg-background border-border" />
                    </div>
                  </div>
                  <Button className="mt-4 gap-2 bg-primary hover:bg-primary/90 text-primary-foreground">
                    <Lock className="w-4 h-4" />
                    Update Password
                  </Button>
                </div>

                <div className="pt-6 border-t border-border">
                  <h3 className="font-medium text-foreground mb-3">Two-Factor Authentication</h3>
                  <p className="text-sm text-foreground/60 mb-4">Add an extra layer of security to your account</p>
                  <Button variant="outline">Enable 2FA</Button>
                </div>

                <div className="pt-6 border-t border-border">
                  <h3 className="font-medium text-foreground mb-3">Active Sessions</h3>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 bg-background rounded-lg border border-border">
                      <div>
                        <p className="font-medium text-sm">Chrome on Windows</p>
                        <p className="text-xs text-foreground/60">Last active: 2 hours ago</p>
                      </div>
                      <Button size="sm" variant="outline">
                        Revoke
                      </Button>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-background rounded-lg border border-border">
                      <div>
                        <p className="font-medium text-sm">Safari on iPhone</p>
                        <p className="text-xs text-foreground/60">Last active: 1 day ago</p>
                      </div>
                      <Button size="sm" variant="outline">
                        Revoke
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Notifications Tab */}
          {activeTab === 'notifications' && (
            <div className="bg-card border border-border rounded-xl p-8">
              <h2 className="text-xl font-semibold text-foreground mb-6">Notification Preferences</h2>

              <div className="space-y-4 max-w-lg">
                {[
                  { id: 'email', label: 'Email Notifications', checked: true },
                  { id: 'samples', label: 'Sample Status Updates', checked: true },
                  { id: 'reports', label: 'Report Approvals', checked: true },
                  { id: 'system', label: 'System Announcements', checked: false },
                  { id: 'marketing', label: 'Marketing Emails', checked: false },
                ].map((item) => (
                  <div key={item.id} className="flex items-center gap-3 p-3 bg-background rounded-lg border border-border">
                    <input
                      type="checkbox"
                      id={item.id}
                      defaultChecked={item.checked}
                      className="w-4 h-4 rounded border-border cursor-pointer accent-primary"
                    />
                    <label htmlFor={item.id} className="flex-1 text-sm font-medium text-foreground cursor-pointer">
                      {item.label}
                    </label>
                  </div>
                ))}
              </div>

              <Button className="mt-6 gap-2 bg-primary hover:bg-primary/90 text-primary-foreground">
                <Save className="w-4 h-4" />
                Save Preferences
              </Button>
            </div>
          )}

          {/* Privacy Tab */}
          {activeTab === 'privacy' && (
            <div className="bg-card border border-border rounded-xl p-8">
              <h2 className="text-xl font-semibold text-foreground mb-6">Privacy & Sharing</h2>

              <div className="space-y-4 max-w-lg">
                {[
                  { id: 'profile', label: 'Make profile visible to organization', checked: true },
                  { id: 'reports', label: 'Allow sharing of my reports', checked: true },
                  { id: 'analytics', label: 'Share analytics data for improvement', checked: false },
                  { id: 'directory', label: 'List me in organization directory', checked: true },
                ].map((item) => (
                  <div key={item.id} className="flex items-center gap-3 p-3 bg-background rounded-lg border border-border">
                    <input
                      type="checkbox"
                      id={item.id}
                      defaultChecked={item.checked}
                      className="w-4 h-4 rounded border-border cursor-pointer accent-primary"
                    />
                    <label htmlFor={item.id} className="flex-1 text-sm font-medium text-foreground cursor-pointer">
                      {item.label}
                    </label>
                  </div>
                ))}
              </div>

              <div className="mt-8 pt-8 border-t border-border">
                <h3 className="font-medium text-foreground mb-3">Danger Zone</h3>
                <div className="space-y-3">
                  <Button variant="outline" className="w-full text-destructive border-destructive/50 hover:bg-destructive/5">
                    Download My Data
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full text-destructive border-destructive/50 hover:bg-destructive/5 gap-2"
                  >
                    <LogOut className="w-4 h-4" />
                    Log Out of All Sessions
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  )
}
