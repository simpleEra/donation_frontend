'use client'

import { BarChart3, Users, Gift, TrendingUp, AlertCircle, Settings, Receipt } from 'lucide-react'
import { RoleShell, type RoleShellItem } from '@/components/dashboard/role-shell'

const sidebarItems: RoleShellItem[] = [
  { icon: BarChart3, label: 'Analytics', href: '/admin' },
  { icon: Users, label: 'Users', href: '/admin/users' },
  { icon: TrendingUp, label: 'Campaigns', href: '/admin/campaigns' },
  { icon: Gift, label: 'Item Pickups', href: '/admin/pickups' },
  { icon: Receipt, label: 'Transactions', href: '/admin/transactions' },
  { icon: AlertCircle, label: 'Reports', href: '/admin/reports' },
  { icon: Settings, label: 'Settings', href: '/admin/settings' },
]

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <RoleShell items={sidebarItems} roleLabel="Admin Panel" initials="AD" rootHref="/admin">
      {children}
    </RoleShell>
  )
}
