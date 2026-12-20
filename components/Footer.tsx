'use client'

import Link from 'next/link'
import Image from 'next/image'
import {
  Globe,
  MessageCircle,
  Camera,
  Mail,
  Heart
} from 'lucide-react'
import { useTranslation } from '@/lib/i18n/useTranslation'
import donorLogo from '@/assets/DONOR.png'

type FooterLink = { href: string; label: string; external?: boolean; icon?: typeof Mail }

function FooterColumn({ title, links }: { title: string; links: FooterLink[] }) {
  return (
    <div>
      <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">{title}</h4>
      <ul className="space-y-3 text-sm">
        {links.map((link) => {
          const className =
            'inline-flex items-center gap-2 text-white/65 transition-colors hover:text-primary focus-visible:text-primary focus-visible:outline-none'
          const content = (
            <>
              {link.icon && <link.icon className="h-4 w-4" />}
              {link.label}
            </>
          )
          return (
            <li key={link.label}>
              {link.external ? (
                <a href={link.href} className={className}>{content}</a>
              ) : (
                <Link href={link.href} className={className}>{content}</Link>
              )}
            </li>
          )
        })}
      </ul>
    </div>
  )
}

export function Footer() {
  const { t } = useTranslation()

  const explore: FooterLink[] = [
    { href: '/campaigns', label: t('footer.browseCampaigns') },
    // { href: '/donate-money', label: t('nav.donateMoney') },
    // { href: '/donate-items', label: t('nav.donateItems') },
    { href: '/fundraiser', label: t('nav.startFundraiser') },
  ]

  const company: FooterLink[] = [
    { href: '/about', label: t('nav.aboutUs') },
    { href: '/#how-it-works', label: t('nav.howItWorks') },
    { href: '/contact', label: t('nav.contactUs') },
    // { href: '#', label: t('nav.blog') },
  ]

  const legal: FooterLink[] = [
    { href: '/privacy', label: t('nav.privacy') },
    { href: '/terms', label: t('nav.terms') },
    { href: '#', label: t('nav.trustSafety') },
    { href: '#', label: t('nav.accessibility') },
  ]

  const support: FooterLink[] = [
    { href: 'mailto:support@donatebridge.com', label: t('nav.emailSupport'), external: true, icon: Mail },
    { href: '/faq', label: t('nav.faq') },
  ]

  const socials = [
    { icon: Globe, label: t('footer.socialWebsite') },
    { icon: MessageCircle, label: t('footer.socialCommunity') },
    { icon: Camera, label: t('footer.socialGallery') },
  ]

  return (
    <footer className="relative mt-auto overflow-hidden bg-slate-950 text-white">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent" aria-hidden />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[40rem] -translate-x-1/2 rounded-full bg-primary/10 blur-3xl" aria-hidden />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Newsletter Section */}
        <div className="border-b border-white/10 py-12 sm:py-16">
          <div className="max-w-2xl mx-auto text-center">
            <div className="mx-auto mb-5 flex size-12 items-center justify-center rounded-2xl bg-primary/15 ring-1 ring-primary/30">
              <Heart className="h-6 w-6 text-primary" />
            </div>

            <h3 className="text-2xl sm:text-3xl font-bold mb-3">
              {t('footer.newsletterTitle')}
            </h3>

            <p className="text-white/65 mb-7 leading-relaxed">
              {t('footer.newsletterDesc')}
            </p>

            <form
              className="mx-auto flex max-w-md flex-col gap-2 sm:flex-row"
              onSubmit={(e) => e.preventDefault()}
            >
              <label htmlFor="footer-newsletter" className="sr-only">{t('common.yourEmail')}</label>
              <input
                id="footer-newsletter"
                type="email"
                placeholder={t('common.yourEmail')}
                className="h-12 flex-1 rounded-xl border border-white/15 bg-white/5 px-4 text-white placeholder-white/40 outline-none transition-[border-color,box-shadow] focus:border-primary/60 focus:ring-4 focus:ring-primary/15"
              />

              <button
                type="submit"
                className="h-12 rounded-xl bg-primary px-6 font-semibold text-white shadow-lg shadow-primary/20 transition-all hover:bg-primary-strong active:scale-[0.98]"
              >
                {t('common.subscribe')}
              </button>
            </form>
          </div>
        </div>

        {/* Main Footer */}
        <div className="py-12 sm:py-16">
          <div className="mb-12 grid grid-cols-2 gap-x-8 gap-y-10 md:grid-cols-4 lg:grid-cols-6">
            {/* Brand */}
            <div className="col-span-2">
              <Link href="/" className="mb-4 inline-flex items-center gap-2 group">
                <Image
                  src={donorLogo}
                  alt={t('common.appName')}
                  className="h-9 w-auto group-hover:opacity-90 transition-opacity"
                />
              </Link>

              <p className="max-w-xs text-sm leading-relaxed text-white/55">
                {t('footer.brandDesc')}
              </p>
            </div>

            <FooterColumn title={t('nav.explore')} links={explore} />
            <FooterColumn title={t('nav.company')} links={company} />
            <FooterColumn title={t('nav.legal')} links={legal} />
            <FooterColumn title={t('nav.support')} links={support} />
          </div>

          {/* Bottom Section */}
          <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-6">
            <p className="text-sm text-white/50">
              {t('footer.copyright')}
            </p>

            <div className="flex gap-2">
              {socials.map(({ icon: Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  className="flex size-10 items-center justify-center rounded-xl border border-white/10 text-white/60 transition-all hover:border-primary/40 hover:bg-primary/10 hover:text-primary"
                  aria-label={label}
                >
                  <Icon className="h-[18px] w-[18px]" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
