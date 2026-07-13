'use client'

import React from 'react'
import { Beaker, Shield, Hexagon } from 'lucide-react'

interface AuthLayoutProps {
  children: React.ReactNode
  title?: string
  subtitle?: string
}

export function AuthLayout({ children, title, subtitle }: AuthLayoutProps) {
  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2 bg-background">
      {/* Left side - Hero section */}
      <div className="hidden lg:flex flex-col justify-between p-8 lg:p-12 bg-gradient-to-br from-primary/5 via-accent/5 to-primary/10">
        <div className="space-y-6">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <img src="/lerc-logo.png" alt="LERC Nexus" className="h-12 w-auto" />
          </div>

          {/* Hero content */}
          <div className="space-y-4 pt-12">
            <h1 className="text-4xl font-bold text-foreground leading-tight">
              Enterprise Lab & Research Platform
            </h1>
            <p className="text-lg text-foreground/70">
              Streamline equipment testing, certification, and compliance management across your laboratory ecosystem.
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 pt-8">
            <div className="space-y-2">
              <div className="text-2xl font-bold text-primary">1,200+</div>
              <p className="text-sm text-foreground/60">Equipment Units</p>
            </div>
            <div className="space-y-2">
              <div className="text-2xl font-bold text-accent">450+</div>
              <p className="text-sm text-foreground/60">Test Reports</p>
            </div>
            <div className="space-y-2">
              <div className="text-2xl font-bold text-primary">98%</div>
              <p className="text-sm text-foreground/60">Compliance Rate</p>
            </div>
          </div>
        </div>

        {/* Footer stats */}
        <div className="flex items-center gap-2 text-sm text-foreground/60">
          <div className="w-2 h-2 rounded-full bg-accent" />
          <span>Trusted by 50+ organizations</span>
        </div>
      </div>

      {/* Right side - Form */}
      <div className="flex items-center justify-center p-6 lg:p-12">
        <div className="w-full max-w-md space-y-6">
          {title && (
            <div className="space-y-2">
              <h2 className="text-3xl font-bold text-foreground">{title}</h2>
              {subtitle && <p className="text-foreground/60">{subtitle}</p>}
            </div>
          )}
          {children}
        </div>
      </div>
    </div>
  )
}
