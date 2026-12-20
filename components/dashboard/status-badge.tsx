import { cn } from '@/lib/utils'

type Tone = 'amber' | 'blue' | 'violet' | 'emerald' | 'rose' | 'slate' | 'primary'

const TONES: Record<Tone, string> = {
  amber: 'bg-amber-50 text-amber-700 ring-amber-600/20',
  blue: 'bg-blue-50 text-blue-700 ring-blue-600/20',
  violet: 'bg-violet-50 text-violet-700 ring-violet-600/20',
  emerald: 'bg-emerald-50 text-emerald-700 ring-emerald-600/20',
  rose: 'bg-rose-50 text-rose-700 ring-rose-600/20',
  slate: 'bg-slate-100 text-slate-700 ring-slate-500/20',
  primary: 'bg-primary/10 text-primary-strong ring-primary/25',
}

const DOTS: Record<Tone, string> = {
  amber: 'bg-amber-500',
  blue: 'bg-blue-500',
  violet: 'bg-violet-500',
  emerald: 'bg-emerald-500',
  rose: 'bg-rose-500',
  slate: 'bg-slate-400',
  primary: 'bg-primary',
}

/** Known statuses across item donations, payments, campaigns and inquiries. */
const STATUS_MAP: Record<string, { label: string; tone: Tone }> = {
  // item donations
  pending: { label: 'Pending', tone: 'amber' },
  assigned: { label: 'Assigned', tone: 'blue' },
  picked_up: { label: 'Picked Up', tone: 'violet' },
  delivered: { label: 'Delivered', tone: 'emerald' },
  cancelled: { label: 'Cancelled', tone: 'rose' },
  // payments
  paid: { label: 'Paid', tone: 'emerald' },
  succeeded: { label: 'Succeeded', tone: 'emerald' },
  failed: { label: 'Failed', tone: 'rose' },
  refunded: { label: 'Refunded', tone: 'slate' },
  // campaigns
  active: { label: 'Active', tone: 'primary' },
  completed: { label: 'Completed', tone: 'emerald' },
  rejected: { label: 'Rejected', tone: 'rose' },
  inactive: { label: 'Inactive', tone: 'slate' },
  // inquiries
  responded: { label: 'Responded', tone: 'blue' },
  resolved: { label: 'Resolved', tone: 'emerald' },
  archived: { label: 'Archived', tone: 'slate' },
}

function humanize(value: string) {
  return value.replace(/[_-]+/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())
}

export function getStatusMeta(status?: string | null) {
  const key = (status || '').toLowerCase()
  return STATUS_MAP[key] ?? { label: status ? humanize(status) : '—', tone: 'slate' as Tone }
}

interface StatusBadgeProps {
  status?: string | null
  /** Override the label; the colour still follows the status. */
  label?: string
  tone?: Tone
  className?: string
}

/** Pill showing a record's status with a consistent colour across the app. */
export function StatusBadge({ status, label, tone, className }: StatusBadgeProps) {
  const meta = getStatusMeta(status)
  const finalTone = tone ?? meta.tone
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset',
        TONES[finalTone],
        className,
      )}
    >
      <span className={cn('size-1.5 rounded-full', DOTS[finalTone])} aria-hidden />
      {label ?? meta.label}
    </span>
  )
}
