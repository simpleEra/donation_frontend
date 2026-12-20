'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname, useRouter } from 'next/navigation'
import { useSelector, useDispatch } from 'react-redux'
import { Menu, X, LogOut, Bell, ExternalLink } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { ScrollArea } from '@/components/ui/scroll-area'
import { cn } from '@/lib/utils'
import { adminSidebarItems, userSidebarItems } from '@/components/sidebar/sidebar'
import { logout } from '@/lib/reudx/fetchers/auth/authSlice'
import type { RootState } from '@/lib/reudx/store'
import donorLogo from '@/assets/DONOR.png'

function getInitials(name?: string, fallback = 'U') {
  if (!name) return fallback
  return name
    .split(' ')
    .filter(Boolean)
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)
}

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const pathname = usePathname()
  const router = useRouter()
  const dispatch = useDispatch()

  // Get user and loading state from Redux
  const user = useSelector((state: RootState) => state?.auth?.user)
  // Replace 'isLoading' with your actual loading flag (e.g., state.auth.status === 'loading')
  const isLoading = useSelector((state: RootState) => (state?.auth as { isLoading?: boolean })?.isLoading)

  const role = user?.role === 'ADMIN' ? 'ADMIN' : 'USER'
  const sidebarItems = role === 'ADMIN' ? adminSidebarItems : userSidebarItems

  // "/dashboard" is the overview: only exact matches count, otherwise it would stay highlighted on every page
  const isActive = (href: string) =>
    href === '/dashboard' ? pathname === href : pathname === href || pathname.startsWith(href + '/')
  const currentItem = sidebarItems.find((item) => isActive(item.href))

  // Auto-logout if no user exists after loading finishes
  useEffect(() => {
    if (!isLoading && !user) {
      dispatch(logout())
      router.push('/auth') // Redirect to your login page
    }
  }, [user, isLoading, dispatch, router])

  // Close the mobile drawer on Escape
  useEffect(() => {
    if (!sidebarOpen) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setSidebarOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [sidebarOpen])

  // Show loading spinner while checking authentication
  if (isLoading) {
    return (
      <div className="flex h-screen items-center justify-center bg-background">
        <div className="text-center">
          <div className="mx-auto mb-4 size-10 animate-spin rounded-full border-2 border-primary/20 border-t-primary" />
          <p className="text-sm text-muted-foreground">Loading dashboard...</p>
        </div>
      </div>
    )
  }

  // If still no user after loading (the useEffect will redirect, but this prevents flash)
  if (!user) {
    return null
  }

  const handleLogout = () => {
    dispatch(logout())
    router.push('/auth')
  }

  const displayName = user?.name || user?.email || (role === 'ADMIN' ? 'Admin' : 'Account')

  return (
    <div className="flex h-screen overflow-hidden bg-muted/40">
      {/* Sidebar */}
      <aside
        className={cn(
          'fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-sidebar-border bg-sidebar transition-transform duration-300 ease-out md:relative md:translate-x-0',
          sidebarOpen ? 'translate-x-0 shadow-2xl' : '-translate-x-full'
        )}
        aria-label="Dashboard navigation"
      >
        {/* Logo */}
        <div className="flex h-16 shrink-0 items-center justify-between border-b border-sidebar-border px-5">
          <Link href="/" className="flex items-center gap-3 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40">
            <Image src={donorLogo} alt="DonateBridge" className="h-8 w-auto" priority />
            <span className="rounded-md bg-primary/10 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-primary">
              {role === 'ADMIN' ? 'Admin' : 'Donor'}
            </span>
          </Link>

          <button
            onClick={() => setSidebarOpen(false)}
            className="flex size-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground md:hidden"
            aria-label="Close menu"
          >
            <X className="size-5" />
          </button>
        </div>

        {/* Navigation */}
        <ScrollArea className="min-h-0 flex-1">
          <div className="px-3 py-5">
            <p className="px-3 pb-2 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground/80">
              {role === 'ADMIN' ? 'Admin Panel' : 'Donor Dashboard'}
            </p>
            <nav className="space-y-1">
              {sidebarItems.map((item) => {
                const active = isActive(item.href)

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setSidebarOpen(false)}
                    aria-current={active ? 'page' : undefined}
                    className={cn(
                      'group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-200',
                      active
                        ? 'bg-primary text-primary-foreground shadow-sm shadow-primary/25'
                        : 'text-muted-foreground hover:bg-sidebar-accent hover:text-foreground'
                    )}
                  >
                    <item.icon
                      className={cn(
                        'size-[18px] shrink-0 transition-colors',
                        active ? 'text-primary-foreground' : 'text-muted-foreground group-hover:text-primary'
                      )}
                    />
                    <span className="truncate">{item.label}</span>
                  </Link>
                )
              })}
            </nav>
          </div>
        </ScrollArea>

        {/* Footer - account + logout */}
        <div className="shrink-0 space-y-2 border-t border-sidebar-border p-3">
          <div className="flex items-center gap-3 rounded-xl px-2 py-2">
            <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary">
              {getInitials(user?.name, role === 'ADMIN' ? 'A' : 'U')}
            </div>
            <div className="min-w-0">
              <p className="truncate text-sm font-medium leading-tight text-foreground">{displayName}</p>
              {user?.email && <p className="truncate text-xs text-muted-foreground">{user.email}</p>}
            </div>
          </div>
          <Button
            variant="ghost"
            onClick={handleLogout}
            className="w-full justify-start rounded-xl text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
          >
            <LogOut className="size-4" />
            Logout
          </Button>
        </div>
      </aside>

      {/* Main content area */}
      <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
        {/* Header */}
        <header className="flex h-16 shrink-0 items-center justify-between gap-3 border-b border-border/70 bg-background/85 px-4 backdrop-blur md:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="-ml-1 flex size-9 items-center justify-center rounded-lg text-foreground transition-colors hover:bg-muted md:hidden"
              aria-label="Open menu"
            >
              <Menu className="size-5" />
            </button>

            <div className="min-w-0">
              <h1 className="truncate text-base font-semibold leading-tight sm:text-lg">
                {currentItem?.label ?? 'Dashboard'}
              </h1>
              <p className="hidden truncate text-xs text-muted-foreground sm:block">
                {role === 'ADMIN'
                  ? 'Manage donations & campaigns'
                  : 'Track your donations & activity'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2">
            <Button asChild variant="ghost" size="sm" className="hidden text-muted-foreground sm:inline-flex">
              <Link href="/">
                <ExternalLink className="size-4" />
                View site
              </Link>
            </Button>

            {/* Notification Bell */}
            <button
              className="relative flex size-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              aria-label="Notifications"
            >
              <Bell className="size-[18px]" />
            </button>

            {/* User Profile */}
            <div className="flex items-center gap-2.5 rounded-xl border border-border/70 bg-background py-1.5 pl-1.5 pr-1.5 md:pr-3">
              <div className="flex size-7 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary">
                {getInitials(user?.name, role === 'ADMIN' ? 'A' : 'U')}
              </div>
              <div className="hidden text-left md:block">
                <p className="max-w-[10rem] truncate text-sm font-medium leading-none">{displayName}</p>
                <p className="mt-1 text-[11px] capitalize leading-none text-muted-foreground">
                  {role.toLowerCase()}
                </p>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto">
          <div className="mx-auto w-full max-w-[1400px] p-4 sm:p-6 lg:p-8">{children}</div>
        </main>
      </div>

      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 backdrop-blur-[2px] animate-in fade-in-0 md:hidden"
          onClick={() => setSidebarOpen(false)}
          aria-hidden
        />
      )}
    </div>
  )
}
