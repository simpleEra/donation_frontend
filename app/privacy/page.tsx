'use client'

import { Footer } from "@/components/Footer"
import { Header } from "@/components/Header"
import { useTranslation } from "@/lib/i18n/useTranslation"
import { PageHero } from "@/components/PageHero"

export default function PrivacyPage() {
  const { t, tArr } = useTranslation()
  const personalDataItems = tArr<string>('privacy.personalDataItems')
  const useItems = tArr<string>('privacy.useItems')

  return (
    <>
      <Header />
      <main className="bg-white">
        <PageHero title={t('privacy.title')} />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="max-w-none space-y-10 text-[0.9375rem] leading-7 text-foreground/70 sm:text-base">
            <section>
              <h2 className="text-xl sm:text-2xl font-semibold text-foreground mb-3">{t('privacy.introTitle')}</h2>
              <p>{t('privacy.introBody')}</p>
            </section>

            <section>
              <h2 className="text-xl sm:text-2xl font-semibold text-foreground mb-3">{t('privacy.collectionTitle')}</h2>
              <p>{t('privacy.collectionBody')}</p>

              <h3 className="text-lg font-semibold text-foreground mt-5 mb-2">{t('privacy.typesTitle')}</h3>
              <ul className="list-disc pl-5 marker:text-primary space-y-2">
                <li>
                  <strong>{t('privacy.personalDataLabel')}:</strong> {t('privacy.personalDataIntro')}
                  <ul className="list-disc pl-5 marker:text-primary ml-4 mt-2">
                    {personalDataItems.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </li>
                <li>
                  <strong>{t('privacy.usageDataLabel')}:</strong> {t('privacy.usageDataBody')}
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl sm:text-2xl font-semibold text-foreground mb-3">{t('privacy.useTitle')}</h2>
              <p>{t('privacy.useIntro')}</p>
              <ul className="list-disc pl-5 marker:text-primary space-y-2">
                {useItems.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </section>

            <section>
              <h2 className="text-xl sm:text-2xl font-semibold text-foreground mb-3">{t('privacy.securityTitle')}</h2>
              <p>{t('privacy.securityBody')}</p>
            </section>

            <section>
              <h2 className="text-xl sm:text-2xl font-semibold text-foreground mb-3">{t('privacy.linksTitle')}</h2>
              <p>{t('privacy.linksBody')}</p>
            </section>

            <section>
              <h2 className="text-xl sm:text-2xl font-semibold text-foreground mb-3">{t('privacy.changesTitle')}</h2>
              <p>{t('privacy.changesBody')}</p>
            </section>

            <section>
              <h2 className="text-xl sm:text-2xl font-semibold text-foreground mb-3">{t('privacy.contactTitle')}</h2>
              <p>{t('privacy.contactBody')}</p>
            </section>

            <p className="border-t border-border/60 pt-6 text-sm text-foreground/50">{t('privacy.lastUpdated')}</p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
