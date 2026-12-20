import type { ReactNode } from 'react'
import { TableCell, TableRow } from '@/components/ui/table'
import { Skeleton } from '@/components/ui/skeleton'
import { cn } from '@/lib/utils'

/** Bordered surface that holds a table, its toolbar and its pagination. */
export function DataCard({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn('overflow-hidden rounded-2xl border border-border/70 bg-card shadow-sm', className)}>
      {children}
    </div>
  )
}

/** Footer strip of a DataCard, usually holding the pagination bar. */
export function DataCardFooter({ children }: { children: ReactNode }) {
  return <div className="border-t border-border/60 px-4 pb-4 sm:px-5">{children}</div>
}

/** Placeholder rows shown inside a TableBody while data loads. */
export function TableRowsSkeleton({ rows = 5, columns }: { rows?: number; columns: number }) {
  return (
    <>
      {Array.from({ length: rows }).map((_, r) => (
        <TableRow key={r} className="hover:bg-transparent">
          {Array.from({ length: columns }).map((__, c) => (
            <TableCell key={c}>
              <Skeleton className={cn('h-4', c === 0 ? 'w-32' : c % 2 ? 'w-20' : 'w-24')} />
            </TableCell>
          ))}
        </TableRow>
      ))}
    </>
  )
}

/** Full-width row for an empty table. */
export function TableEmptyRow({ colSpan, children }: { colSpan: number; children: ReactNode }) {
  return (
    <TableRow className="hover:bg-transparent">
      <TableCell colSpan={colSpan} className="whitespace-normal p-0">
        {children}
      </TableCell>
    </TableRow>
  )
}
