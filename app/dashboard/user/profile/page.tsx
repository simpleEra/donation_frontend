'use client'

import Link from 'next/link'
import { useSelector } from 'react-redux'
import { Mail, ShieldCheck, User as UserIcon, HandHeart, Receipt } from 'lucide-react'
import type { RootState } from '@/lib/reudx/store'
import { PageHeader } from '@/components/dashboard/page-header'
import { Button } from '@/components/ui/button'

function getInitials(name?: string) {
  if (!name) return 'U'
  return name
    .split(' ')
    .filter(Boolean)
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)
}

function InfoRow({ icon: Icon, label, value }: { icon: typeof Mail; label: string; value?: string | null }) {
  return (
    <div className="flex items-start gap-3 px-5 py-4">
      <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground">
        <Icon className="size-4" />
      </div>
      <div className="min-w-0">
        <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">{label}</p>
        <p className="mt-0.5 truncate text-sm font-medium text-foreground">{value || '—'}</p>
      </div>
    </div>
  )
}

export default function ProfilePage() {
  const user = useSelector((state: RootState) => state?.auth?.user)
  if (!user) return null

  const avatar = user.avatar || user.profile_picture

  return (
    <div className="space-y-6">
      <PageHeader title="Profile" description="Your account details." icon={UserIcon} />

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="rounded-2xl border border-border/70 bg-card p-6 text-center shadow-sm">
          {avatar ? (
            <img src={avatar} alt={user.name} className="mx-auto size-20 rounded-full object-cover ring-4 ring-primary/10" />
          ) : (
            <div className="mx-auto flex size-20 items-center justify-center rounded-full bg-primary/10 text-2xl font-semibold text-primary ring-4 ring-primary/5">
              {getInitials(user.name)}
            </div>
          )}
          <h2 className="mt-4 text-lg font-semibold text-foreground">{user.name || 'Donor'}</h2>
          <p className="text-sm text-muted-foreground">{user.email}</p>
          <span className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-medium capitalize text-primary">
            <ShieldCheck className="size-3.5" />
            {user.role?.toLowerCase()}
          </span>
        </div>

        <div className="rounded-2xl border border-border/70 bg-card shadow-sm lg:col-span-2">
          <div className="border-b border-border/60 px-5 py-4">
            <h2 className="text-sm font-semibold text-foreground">Account information</h2>
          </div>
          <div className="divide-y divide-border/60">
            <InfoRow icon={UserIcon} label="Full name" value={user.name} />
            <InfoRow icon={Mail} label="Email" value={user.email} />
            <InfoRow icon={ShieldCheck} label="Role" value={user.role} />
          </div>
          <div className="flex flex-col gap-2 border-t border-border/60 px-5 py-4 sm:flex-row">
            <Button asChild variant="outline" size="sm">
              <Link href="/dashboard/user/my-donations">
                <HandHeart className="size-4" />
                My item donations
              </Link>
            </Button>
            <Button asChild variant="outline" size="sm">
              <Link href="/dashboard/user/payment-history">
                <Receipt className="size-4" />
                Donation history
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
