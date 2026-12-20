'use client'

import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { useState, useEffect } from 'react'
import { Menu, X, LayoutDashboard, LogOut } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useDispatch, useSelector } from 'react-redux'
import type { RootState } from '@/lib/reudx/store'
import { logout } from '@/lib/reudx/fetchers/auth/authSlice'
import { useTranslation } from '@/lib/i18n/useTranslation'
import { cn } from '@/lib/utils'
import { LanguageSwitcher } from './LanguageSwitcher'
import donorLogo from '@/assets/DONOR.png'

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [animateHeader, setAnimateHeader] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()
  const dispatch = useDispatch()
  const user = useSelector((state: RootState) => state?.auth?.user)
  const { t } = useTranslation()

  const handleLogout = ()=>{
    dispatch(logout())
    setIsMenuOpen(false)
  }
  useEffect(() => {
    // Check if this is the first visit (sessionStorage = resets on tab close)
    const hasVisited = sessionStorage.getItem('hasSeenHeaderAnimation')
    if (!hasVisited) {
      // First time → trigger animation and store flag
      setAnimateHeader(true)
      sessionStorage.setItem('hasSeenHeaderAnimation', 'true')
    }
  }, [])

  // Add a soft shadow once the page scrolls
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 4)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleAnimationEnd = () => {
    setAnimateHeader(false) // remove animation class after it finishes
  }

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + '/')

  const desktopLinks = [
    { href: '/campaigns', label: t('nav.campaigns') },
    { href: '/fundraiser', label: t('nav.startFundraiser') },
    { href: '/contact', label: t('nav.contactUs') },
  ]

  const mobileLinks = [
    { href: '/campaigns', label: t('nav.campaigns') },
    { href: '/donate-money', label: t('nav.donateMoney') },
    { href: '/fundraiser', label: t('nav.startFundraiser') },
    { href: '/contact', label: t('nav.contactUs') },
  ]

  return (
    <header
      className={cn(
        'sticky top-0 z-50 border-b bg-white/90 backdrop-blur-md transition-[box-shadow,border-color] duration-300 supports-[backdrop-filter]:bg-white/80',
        scrolled ? 'border-border/70 shadow-sm shadow-black/[0.03]' : 'border-transparent',
        animateHeader && 'animate-in slide-in-from-top-3 duration-500'
      )}
      onAnimationEnd={handleAnimationEnd}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          <Link href="/" className="flex shrink-0 items-center gap-2.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40">
            <Image
              src={donorLogo}
              alt="DONAR"
              priority
              className="h-9 w-auto sm:h-10"
            />
          </Link>

          <nav className="hidden md:flex items-center gap-1" aria-label="Main">
            {desktopLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive(link.href) ? 'page' : undefined}
                className={cn(
                  'relative rounded-lg px-3.5 py-2 text-sm font-medium transition-colors lg:px-4',
                  isActive(link.href)
                    ? 'text-primary'
                    : 'text-foreground/70 hover:bg-muted/60 hover:text-foreground'
                )}
              >
                {link.label}
                {isActive(link.href) && (
                  <span className="absolute inset-x-3.5 -bottom-[13px] h-0.5 rounded-full bg-primary lg:inset-x-4" aria-hidden />
                )}
              </Link>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-2">
            <LanguageSwitcher />
            {
              user ? <>
              <Button onClick={handleLogout} variant="ghost" className="text-foreground/70" asChild><Link href="/#">{t('common.logout')}</Link></Button>
              <Button asChild><Link href="/dashboard"><LayoutDashboard className="size-4" />{t('common.dashboard')}</Link></Button>
              </>
              :
            <Button variant="outline" asChild><Link href="/auth">{t('common.signIn')}</Link></Button>}

          </div>

          <div className="md:hidden flex items-center gap-1">
            <LanguageSwitcher />
            <button
              className="flex size-10 items-center justify-center rounded-lg transition-colors hover:bg-muted"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label={t('nav.toggleMenu')}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-nav"
            >
              {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <nav id="mobile-nav" className="md:hidden border-t border-border/60 py-3 animate-in fade-in-0 slide-in-from-top-2 duration-200" aria-label="Mobile">
            <div className="space-y-1">
              {mobileLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsMenuOpen(false)}
                  aria-current={isActive(link.href) ? 'page' : undefined}
                  className={cn(
                    'block rounded-lg px-3 py-2.5 text-[0.9375rem] font-medium transition-colors',
                    isActive(link.href) ? 'bg-primary/10 text-primary' : 'text-foreground/80 hover:bg-muted'
                  )}
                >
                  {link.label}
                </Link>
              ))}
              {user && (
                <Link
                  href="/dashboard"
                  onClick={() => setIsMenuOpen(false)}
                  className="flex items-center gap-2 rounded-lg px-3 py-2.5 text-[0.9375rem] font-medium text-foreground/80 transition-colors hover:bg-muted"
                >
                  <LayoutDashboard className="size-4 text-muted-foreground" />
                  {t('common.dashboard')}
                </Link>
              )}
            </div>
            <div className="mt-3 grid gap-2 border-t border-border/60 pt-3">
              {
                user ?
                <Button onClick={handleLogout} variant="outline" asChild className="w-full"><Link href="#"><LogOut className="size-4" />{t('common.logout')}</Link></Button>
                :
              <Button variant="outline" asChild className="w-full"><Link href="/auth" onClick={() => setIsMenuOpen(false)}>{t('common.signIn')}</Link></Button>}
              <Button asChild className="w-full"><Link href="/donate-money" onClick={() => setIsMenuOpen(false)}>{t('common.donateNow')}</Link></Button>
            </div>
          </nav>
        )}
      </div>
    </header>
  )
}
