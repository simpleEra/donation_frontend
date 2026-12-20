'use client'

import { Footer } from "@/components/Footer"
import { Header } from "@/components/Header"
import { useTranslation } from "@/lib/i18n/useTranslation"
import { PageHero } from "@/components/PageHero"

export default function TermsPage() {
  const { t, tArr } = useTranslation()
  const s2Items = tArr<string>('terms.s2Items')

  return (
    <>
      <Header />
      <main className="bg-white">
        <PageHero title={t('terms.title')} />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="max-w-none space-y-10 text-[0.9375rem] leading-7 text-foreground/70 sm:text-base">
            <section>
              <h2 className="text-xl sm:text-2xl font-semibold text-foreground mb-3">{t('terms.s1Title')}</h2>
              <p>{t('terms.s1Body')}</p>
            </section>

            <section>
              <h2 className="text-xl sm:text-2xl font-semibold text-foreground mb-3">{t('terms.s2Title')}</h2>
              <p>{t('terms.s2Body')}</p>
              <ul className="list-disc pl-5 marker:text-primary space-y-2 mt-4">
                {s2Items.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </section>

            <section>
              <h2 className="text-xl sm:text-2xl font-semibold text-foreground mb-3">{t('terms.s3Title')}</h2>
              <p>{t('terms.s3Body')}</p>
            </section>

            <section>
              <h2 className="text-xl sm:text-2xl font-semibold text-foreground mb-3">{t('terms.s4Title')}</h2>
              <p>{t('terms.s4Body')}</p>
            </section>

            <section>
              <h2 className="text-xl sm:text-2xl font-semibold text-foreground mb-3">{t('terms.s5Title')}</h2>
              <p>{t('terms.s5Body')}</p>
            </section>

            <section>
              <h2 className="text-xl sm:text-2xl font-semibold text-foreground mb-3">{t('terms.s6Title')}</h2>
              <p>{t('terms.s6Body')}</p>
            </section>

            <section>
              <h2 className="text-xl sm:text-2xl font-semibold text-foreground mb-3">{t('terms.s7Title')}</h2>
              <p>{t('terms.s7Body')}</p>
            </section>

            <section>
              <h2 className="text-xl sm:text-2xl font-semibold text-foreground mb-3">{t('terms.s8Title')}</h2>
              <p>{t('terms.s8Body')}</p>
            </section>

            <p className="border-t border-border/60 pt-6 text-sm text-foreground/50">{t('terms.lastUpdated')}</p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
