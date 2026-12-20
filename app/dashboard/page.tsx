'use client'

import Link from 'next/link'
import { useSelector } from 'react-redux'
import {
  ArrowRight,
  HandHeart,
  Inbox,
  Megaphone,
  Package,
  Receipt,
  TrendingUp,
} from 'lucide-react'
import type { RootState } from '@/lib/reudx/store'
import { useGetDonationsQuery, useGetMyDonationsQuery as useGetMyMoneyDonationsQuery } from '@/lib/reudx/fetchers/donation/donationApi'
import {
  useGetItemDonationsQuery,
  useGetMyDonationsQuery as useGetMyItemDonationsQuery,
} from '@/lib/reudx/fetchers/itemDonation.tsx/itemDonationApi'
import { useGetCampaignsQuery } from '@/lib/reudx/fetchers/campain/campainApi'
import { useGetInquiriesQuery } from '@/lib/reudx/fetchers/charityInquiry/charityInquiryApi'
import { Button } from '@/components/ui/button'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { PageHeader } from '@/components/dashboard/page-header'
import { StatCard } from '@/components/dashboard/stat-card'
import { StatusBadge } from '@/components/dashboard/status-badge'
import { DataCard, TableEmptyRow, TableRowsSkeleton } from '@/components/dashboard/data-card'
import { EmptyState } from '@/components/dashboard/empty-state'

interface DonationRow {
  id: string
  amount?: number
  status?: string
  createdAt: string
  donorName?: string
  campaign?: { title?: string }
}

const formatNumber = (n?: number) => (typeof n === 'number' ? n.toLocaleString() : '—')
const formatDate = (d?: string) => (d ? new Date(d).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' }) : '—')

function SectionTitle({ title, href, linkLabel }: { title: string; href: string; linkLabel: string }) {
  return (
    <div className="flex items-center justify-between gap-3 border-b border-border/60 px-5 py-4">
      <h2 className="text-sm font-semibold text-foreground">{title}</h2>
      <Button asChild variant="ghost" size="sm" className="-mr-2 text-primary hover:text-primary">
        <Link href={href}>
          {linkLabel}
          <ArrowRight className="size-3.5" />
        </Link>
      </Button>
    </div>
  )
}

function AdminOverview() {
  const donations = useGetDonationsQuery({ page: 1, limit: 5 })
  const items = useGetItemDonationsQuery({ page: 1, limit: 1 })
  const campaigns = useGetCampaignsQuery({ page: 1, limit: 1 })
  const inquiries = useGetInquiriesQuery({ page: 1, limit: 1, status: 'pending' })

  const recent: DonationRow[] = donations.data?.data || []

  return (
    <div className="space-y-6">
      <PageHeader
        title="Overview"
        description="A snapshot of donations, campaigns and messages across the platform."
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Money donations" value={formatNumber(donations.data?.meta?.total)} icon={TrendingUp} loading={donations.isLoading} />
        <StatCard label="Item donations" value={formatNumber(items.data?.meta?.total)} icon={Package} loading={items.isLoading} />
        <StatCard label="Campaigns" value={formatNumber(campaigns.data?.meta?.total)} icon={Megaphone} loading={campaigns.isLoading} />
        <StatCard label="Pending inquiries" value={formatNumber(inquiries.data?.meta?.total)} icon={Inbox} loading={inquiries.isLoading} />
      </div>

      <DataCard>
        <SectionTitle title="Recent money donations" href="/dashboard/admin/donations" linkLabel="View all" />
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Donor</TableHead>
              <TableHead>Campaign</TableHead>
              <TableHead className="text-right">Amount</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Date</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {donations.isLoading ? (
              <TableRowsSkeleton columns={5} rows={4} />
            ) : recent.length === 0 ? (
              <TableEmptyRow colSpan={5}>
                <EmptyState icon={TrendingUp} title="No donations yet" description="New money donations will show up here." />
              </TableEmptyRow>
            ) : (
              recent.map((d) => (
                <TableRow key={d.id}>
                  <TableCell className="font-medium text-foreground">{d.donorName || 'Anonymous'}</TableCell>
                  <TableCell className="max-w-[16rem] truncate text-muted-foreground">{d.campaign?.title || '—'}</TableCell>
                  <TableCell className="text-right font-semibold tabular-nums">{formatNumber(d.amount)}</TableCell>
                  <TableCell><StatusBadge status={d.status} /></TableCell>
                  <TableCell className="text-muted-foreground">{formatDate(d.createdAt)}</TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </DataCard>
    </div>
  )
}

function UserOverview({ name }: { name?: string }) {
  const money = useGetMyMoneyDonationsQuery({ page: 1, limit: 5 })
  const items = useGetMyItemDonationsQuery({ page: 1, limit: 1 })

  const recent: DonationRow[] = money.data?.data || []

  return (
    <div className="space-y-6">
      <PageHeader
        title={name ? `Welcome back, ${name.split(' ')[0]}` : 'Welcome back'}
        description="Track your contributions and see where your support goes."
        actions={
          <Button asChild>
            <Link href="/campaigns">
              <HandHeart className="size-4" />
              Browse campaigns
            </Link>
          </Button>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2">
        <StatCard label="Money donations" value={formatNumber(money.data?.meta?.total)} icon={Receipt} loading={money.isLoading} />
        <StatCard label="Item donations" value={formatNumber(items.data?.meta?.total)} icon={Package} loading={items.isLoading} />
      </div>

      <DataCard>
        <SectionTitle title="Recent donations" href="/dashboard/user/payment-history" linkLabel="View history" />
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Campaign</TableHead>
              <TableHead className="text-right">Amount</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Date</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {money.isLoading ? (
              <TableRowsSkeleton columns={4} rows={3} />
            ) : recent.length === 0 ? (
              <TableEmptyRow colSpan={4}>
                <EmptyState
                  icon={HandHeart}
                  title="No donations yet"
                  description="When you support a campaign, it will appear here."
                  action={
                    <Button asChild variant="outline" size="sm">
                      <Link href="/campaigns">Find a campaign</Link>
                    </Button>
                  }
                />
              </TableEmptyRow>
            ) : (
              recent.map((d) => (
                <TableRow key={d.id}>
                  <TableCell className="max-w-[18rem] truncate font-medium text-foreground">{d.campaign?.title || '—'}</TableCell>
                  <TableCell className="text-right font-semibold tabular-nums">{formatNumber(d.amount)}</TableCell>
                  <TableCell><StatusBadge status={d.status} /></TableCell>
                  <TableCell className="text-muted-foreground">{formatDate(d.createdAt)}</TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </DataCard>
    </div>
  )
}

export default function DashboardOverviewPage() {
  const user = useSelector((state: RootState) => state?.auth?.user)
  if (!user) return null
  return user.role === 'ADMIN' ? <AdminOverview /> : <UserOverview name={user.name} />
}
