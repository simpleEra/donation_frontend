'use client'

import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { Heart, CheckCircle, Users, TrendingUp } from 'lucide-react'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { useTranslation } from '@/lib/i18n/useTranslation'
import { PageHero } from '@/components/PageHero'

const BENEFIT_ICONS = [CheckCircle, Users, TrendingUp, Heart]

type Step = { title: string; description: string }
type Benefit = { title: string; description: string }
type Success = { value: string; description: string; note: string }

export default function FundraiserPage() {
  const { t, tArr } = useTranslation()
  const steps = tArr<Step>('fundraiserPage.steps')
  const benefits = tArr<Benefit>('fundraiserPage.benefits')
  const successItems = tArr<Success>('fundraiserPage.successItems')

  return (
    <>
      <Header />
      <main className="bg-white">
        <PageHero
          eyebrow={<><Heart className="w-3.5 h-3.5" />{t('fundraiserPage.heroBadge')}</>}
          title={t('fundraiserPage.heroTitle')}
          subtitle={t('fundraiserPage.heroDescription')}
        >
          <Button asChild size="lg" className="rounded-full px-7 font-semibold">
            <Link href="/campaigns">{t('fundraiserPage.startBtn')}</Link>
          </Button>
        </PageHero>

        <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-10 sm:mb-12">{t('fundraiserPage.stepsTitle')}</h2>
          <div className="grid md:grid-cols-3 gap-5 lg:gap-6">
            {steps.map((step, idx) => (
              <div key={idx} className="surface-card surface-card-hover space-y-4 p-6 sm:p-7">
                <div className="w-12 h-12 rounded-2xl bg-primary text-primary-foreground shadow-md shadow-primary/25 flex items-center justify-center text-lg font-bold tabular-nums">
                  {idx + 1}
                </div>
                <h3 className="text-xl font-semibold text-foreground">{step.title}</h3>
                <p className="leading-relaxed text-foreground/65">{step.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 border-t border-border/50">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-10 sm:mb-12">{t('fundraiserPage.benefitsTitle')}</h2>
          <div className="grid md:grid-cols-2 gap-5 lg:gap-6">
            {benefits.map((benefit, idx) => {
              const Icon = BENEFIT_ICONS[idx] ?? Heart
              return (
                <div key={idx} className="flex gap-4 rounded-2xl border border-border/60 p-5 transition-colors hover:border-primary/25 hover:bg-primary/[0.02] sm:p-6">
                  <div className="w-11 h-11 rounded-xl bg-primary/10 ring-1 ring-primary/15 flex items-center justify-center flex-shrink-0">
                    <Icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-1.5">{benefit.title}</h3>
                    <p className="leading-relaxed text-foreground/65">{benefit.description}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </section>

        <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 border-t border-border/50">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-10 sm:mb-12">{t('fundraiserPage.successTitle')}</h2>
          <div className="grid md:grid-cols-3 gap-5 lg:gap-6">
            {successItems.map((item, idx) => (
              <div key={idx} className="surface-card surface-card-hover p-6 sm:p-7">
                <p className="text-4xl font-bold tracking-tight text-gradient-brand mb-2">{item.value}</p>
                <p className="text-foreground/70 mb-4">{item.description}</p>
                <p className="text-sm text-foreground/60">{item.note}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 border-t border-border/50 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">{t('fundraiserPage.ctaTitle')}</h2>
          <p className="text-lg text-foreground/70 mb-8 max-w-2xl mx-auto">{t('fundraiserPage.ctaDescription')}</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="rounded-full px-7">
              <Link href="/campaigns">{t('fundraiserPage.startBtn')}</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="rounded-full px-7">
              <Link href="/about">{t('fundraiserPage.learnMoreBtn')}</Link>
            </Button>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
