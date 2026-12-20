'use client'

import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Mail, Trash2, Users } from 'lucide-react'
import { PageHeader } from '@/components/dashboard/page-header'
import { SearchInput } from '@/components/dashboard/search-input'
import { StatusBadge } from '@/components/dashboard/status-badge'
import { EmptyState } from '@/components/dashboard/empty-state'
import { DataCard, DataCardFooter, TableEmptyRow, TableRowsSkeleton } from '@/components/dashboard/data-card'
import { useGetUsersQuery, useDeleteUserMutation } from '@/lib/reudx/fetchers/user/userApi'
import { PaginationBar } from '@/components/share/PaginationBar'

export default function AdminUsersPage() {
  const [page, setPage] = useState(1)
  const [limit] = useState(10)
  const [searchInput, setSearchInput] = useState('')
  const [search, setSearch] = useState('')

  useEffect(() => {
    const t = setTimeout(() => {
      setSearch(searchInput)
      setPage(1)
    }, 300)
    return () => clearTimeout(t)
  }, [searchInput])

  const { data, isLoading } = useGetUsersQuery({ page, limit, search })
  const [deleteUser, { isLoading: isDeleting }] = useDeleteUserMutation()

  const users = data?.data || []
  const meta = data?.meta

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this user?')) return
    try {
      await deleteUser(id).unwrap()
    } catch {
      alert('Delete failed')
    }
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="User Management"
        description="Manage and verify user accounts"
        icon={Users}
        badge={meta ? `${meta.total} total` : undefined}
        actions={
          <SearchInput
            value={searchInput}
            onChange={setSearchInput}
            placeholder="Search users by name, email, phone…"
          />
        }
      />

      <DataCard>
        <Table className="min-w-[760px]">
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Phone</TableHead>
              <TableHead>Role</TableHead>
              <TableHead>Joined</TableHead>
              <TableHead className="text-right">Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              <TableRowsSkeleton columns={6} />
            ) : users.length === 0 ? (
              <TableEmptyRow colSpan={6}>
                <EmptyState
                  icon={Users}
                  title="No users found."
                  description={search ? `No matches for "${search}".` : undefined}
                />
              </TableEmptyRow>
            ) : (
              users.map((user: any) => (
                <TableRow key={user.id}>
                  <TableCell className="font-medium text-foreground">{user.name}</TableCell>
                  <TableCell className="text-muted-foreground">{user.email}</TableCell>
                  <TableCell className="text-muted-foreground">{user.phone || '—'}</TableCell>
                  <TableCell>
                    <StatusBadge status={user.role} tone={user.role === 'ADMIN' ? 'primary' : 'slate'} />
                  </TableCell>
                  <TableCell className="text-muted-foreground">
                    {user.createdAt ? new Date(user.createdAt).toLocaleDateString() : '—'}
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center justify-end gap-1">
                      <Button
                        size="icon-sm"
                        variant="ghost"
                        asChild
                        className="text-muted-foreground hover:bg-primary/10 hover:text-primary"
                      >
                        <a href={`mailto:${user.email}`} aria-label={`Email ${user.name}`}>
                          <Mail className="size-4" />
                        </a>
                      </Button>
                      <Button
                        size="icon-sm"
                        variant="ghost"
                        onClick={() => handleDelete(user.id)}
                        disabled={isDeleting}
                        aria-label={`Delete ${user.name}`}
                        className="text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
                      >
                        <Trash2 className="size-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>

        {meta && (
          <DataCardFooter>
            <PaginationBar
              page={meta.page}
              totalPages={meta.totalPages}
              total={meta.total}
              limit={meta.limit}
              onPageChange={setPage}
            />
          </DataCardFooter>
        )}
      </DataCard>
    </div>
  )
}
