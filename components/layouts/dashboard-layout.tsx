'use client'

import React, { useState } from 'react'
import { Menu, X, LogOut, Settings, User, Beaker, Shield, Hexagon, Bell } from 'lucide-react'
import { Button } from '@/components/ui/button'
import Link from 'next/link'

interface DashboardLayoutProps {
  children: React.ReactNode
  title?: string
  subtitle?: string
  breadcrumbs?: Array<{ label: string; href?: string }>
}

export function DashboardLayout({
  children,
  title,
  subtitle,
  breadcrumbs,
}: DashboardLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const menuItems = [
    { label: 'Dashboard', href: '/dashboard', icon: '📊' },
    { label: 'Requisitions', href: '/dashboard/requisitions', icon: '📋' },
    { label: 'Reports', href: '/dashboard/reports', icon: '📄' },
    { label: 'Certificates', href: '/dashboard/certificates', icon: '🎓' },
    { label: 'Lab Dashboard', href: '/dashboard/lab', icon: '🔬' },
    { label: 'Plants', href: '/dashboard/plants', icon: '🏭' },
    { label: 'Lab Staff', href: '/dashboard/lab-staff', icon: '👥' },
    { label: 'Vendors', href: '/dashboard/vendors', icon: '🤝' },
    { label: 'Admin', href: '/dashboard/admin', icon: '⚙️' },
    { label: 'Analytics', href: '/dashboard/analytics', icon: '📈' },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Mobile header */}
      <div className="lg:hidden sticky top-0 z-50 bg-card border-b border-border">
        <div className="flex items-center justify-between p-4">
          <Link href="/dashboard" className="flex items-center gap-2">
            <img src="/lerc-logo.png" alt="LERC Nexus" className="h-8 w-auto" />
          </Link>
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 hover:bg-accent/10 rounded-lg"
          >
            {sidebarOpen ? (
              <X className="w-6 h-6 text-foreground" />
            ) : (
              <Menu className="w-6 h-6 text-foreground" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/50 z-40 top-16"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <div className="flex">
        {/* Sidebar */}
        <aside
          className={`fixed lg:static inset-y-0 left-0 w-64 bg-card border-r border-border transform lg:transform-none transition-transform duration-300 z-40 ${
            sidebarOpen ? 'translate-x-0' : '-translate-x-full'
          } flex flex-col lg:mt-16`}
        >
          {/* Sidebar header with logo */}
          <div className="hidden lg:flex items-center justify-center p-4 border-b border-border">
            <img src="/lerc-logo.png" alt="LERC Nexus" className="h-10 w-auto" />
          </div>

          <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
            {menuItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setSidebarOpen(false)}
                className="flex items-center gap-3 px-4 py-2.5 text-sm font-medium text-foreground hover:bg-primary/10 hover:text-primary rounded-lg transition-colors group"
              >
                <span className="text-lg">{item.icon}</span>
                <span>{item.label}</span>
              </Link>
            ))}
          </nav>

          {/* Sidebar footer */}
          <div className="border-t border-border p-4 space-y-2">
            <Link
              href="/dashboard/settings"
              onClick={() => setSidebarOpen(false)}
              className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-foreground hover:bg-accent/10 rounded-lg transition-colors"
            >
              <Settings className="w-4 h-4" />
              <span>Settings</span>
            </Link>
            <button className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-foreground hover:bg-destructive/10 hover:text-destructive rounded-lg transition-colors">
              <LogOut className="w-4 h-4" />
              <span>Logout</span>
            </button>
          </div>
        </aside>

        {/* Main content */}
        <main className="flex-1 lg:mt-16">
          {/* Top navbar (desktop) */}
          <div className="hidden lg:flex sticky top-0 z-30 items-center justify-between bg-card border-b border-border px-8 py-4">
            <div>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <Beaker className="w-4 h-4 text-white" />
                </div>
                <span className="font-bold text-foreground">LERC Nexus</span>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <button className="p-2 hover:bg-accent/10 rounded-lg transition-colors">
                <Bell className="w-5 h-5 text-foreground" />
              </button>
              <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                <User className="w-4 h-4 text-primary" />
              </div>
            </div>
          </div>

          {/* Page content */}
          <div className="p-6 lg:p-8">
            {/* Breadcrumbs */}
            {breadcrumbs && breadcrumbs.length > 0 && (
              <div className="flex items-center gap-2 mb-6 text-sm">
                {breadcrumbs.map((crumb, idx) => (
                  <React.Fragment key={idx}>
                    {idx > 0 && <span className="text-foreground/40">/</span>}
                    {crumb.href ? (
                      <Link href={crumb.href} className="text-primary hover:underline">
                        {crumb.label}
                      </Link>
                    ) : (
                      <span className="text-foreground/60">{crumb.label}</span>
                    )}
                  </React.Fragment>
                ))}
              </div>
            )}

            {/* Page header */}
            {title && (
              <div className="mb-8">
                <h1 className="text-3xl font-bold text-foreground mb-2">{title}</h1>
                {subtitle && <p className="text-foreground/60">{subtitle}</p>}
              </div>
            )}

            {/* Page body */}
            {children}
          </div>
        </main>
      </div>
    </div>
  )
}
