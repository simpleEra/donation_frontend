'use client'

import { Heart, Users, TrendingUp, Shield } from 'lucide-react'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { useTranslation } from '@/lib/i18n/useTranslation'
import { PageHero } from '@/components/PageHero'

const VALUE_ICONS = [Heart, Shield, Users, TrendingUp]

type ValueItem = { title: string; description: string }
type ImpactItem = { value: string; label: string }

export default function AboutPage() {
  const { t, tArr } = useTranslation()
  const values = tArr<ValueItem>('about.values')
  const impactItems = tArr<ImpactItem>('about.impactItems')

  return (
    <>
      <Header />
      <main className="bg-white">
        <PageHero title={t('about.heroTitle')} subtitle={t('about.heroDescription')} />

        <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-10 sm:mb-12">{t('about.valuesTitle')}</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
            {values.map((value, idx) => {
              const Icon = VALUE_ICONS[idx] ?? Heart
              return (
                <div key={idx} className="surface-card surface-card-hover space-y-4 p-6">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 ring-1 ring-primary/15 flex items-center justify-center">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground">{value.title}</h3>
                  <p className="text-sm leading-relaxed text-foreground/65">{value.description}</p>
                </div>
              )
            })}
          </div>
        </section>

        <section className="bg-gradient-to-b from-primary/5 to-transparent">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-10 sm:mb-12">{t('about.impactTitle')}</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            {impactItems.map((item, idx) => (
              <div key={idx} className="surface-card p-6 text-center">
                <p className="text-3xl sm:text-4xl font-bold tracking-tight tabular-nums text-gradient-brand mb-1.5">{item.value}</p>
                <p className="text-sm sm:text-base text-foreground/65">{item.label}</p>
              </div>
            ))}
          </div>
          </div>
        </section>

        <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">{t('about.ctaTitle')}</h2>
          <p className="text-lg text-foreground/70 mb-8 max-w-2xl mx-auto">{t('about.ctaDescription')}</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="rounded-full px-7">
              <Link href="/donate-money">{t('about.donateBtn')}</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="rounded-full px-7">
              <Link href="/campaigns">{t('about.viewCampaignsBtn')}</Link>
            </Button>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
