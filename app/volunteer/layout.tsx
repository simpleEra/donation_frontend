'use client'

import { MapPin, Truck, CheckCircle, MessageSquare, Settings } from 'lucide-react'
import { RoleShell, type RoleShellItem } from '@/components/dashboard/role-shell'

const sidebarItems: RoleShellItem[] = [
  { icon: MapPin, label: 'Nearby Pickups', href: '/volunteer' },
  { icon: Truck, label: 'My Tasks', href: '/volunteer/tasks' },
  { icon: CheckCircle, label: 'Completed', href: '/volunteer/completed' },
  { icon: MessageSquare, label: 'Messages', href: '/volunteer/messages' },
  { icon: Settings, label: 'Profile', href: '/volunteer/profile' },
]

export default function VolunteerLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <RoleShell items={sidebarItems} roleLabel="Volunteer" initials="VL" rootHref="/volunteer">
      {children}
    </RoleShell>
  )
}
