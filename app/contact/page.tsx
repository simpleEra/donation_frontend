'use client'

import { Footer } from '@/components/Footer'
import { Header } from '@/components/Header'
import { Button } from '@/components/ui/button'
import { Mail, Phone, MapPin, Send } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { PageHero } from '@/components/PageHero'
import { useTranslation } from '@/lib/i18n/useTranslation'

export default function ContactPage() {
  const { t } = useTranslation()

  return (
    <>
      <Header />
      <main className="bg-white">
        <PageHero title={t('contact.title')} subtitle={t('contact.description')} />
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="grid lg:grid-cols-5 gap-8 lg:gap-12">
            <div className="lg:col-span-3">
              <form className="surface-card space-y-5 p-6 sm:p-8">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="contact-name">{t('contact.formName')}</Label>
                    <Input
                      id="contact-name"
                      type="text"
                      className="h-11"
                      placeholder={t('contact.formNamePlaceholder')}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="contact-email">{t('contact.formEmail')}</Label>
                    <Input
                      id="contact-email"
                      type="email"
                      className="h-11"
                      placeholder={t('contact.formEmailPlaceholder')}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="contact-message">{t('contact.formMessage')}</Label>
                  <Textarea
                    id="contact-message"
                    rows={6}
                    className="resize-none"
                    placeholder={t('contact.formMessagePlaceholder')}
                  />
                </div>
                <Button size="lg" className="w-full h-12 font-semibold sm:w-auto sm:px-8">
                  <Send className="size-4" />
                  {t('contact.sendBtn')}
                </Button>
              </form>
            </div>

            <div className="space-y-6 lg:col-span-2">
              <div>
                <h2 className="text-2xl font-bold text-foreground mb-6">{t('contact.infoTitle')}</h2>

                <div className="space-y-5">
                  <div className="flex gap-4">
                    <div className="w-11 h-11 rounded-xl bg-primary/10 ring-1 ring-primary/15 flex items-center justify-center flex-shrink-0">
                      <Mail className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-1">{t('contact.emailLabel')}</h3>
                      <p className="text-foreground/70">{t('contact.emailLine1')}</p>
                      <p className="text-foreground/70">{t('contact.emailLine2')}</p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="w-11 h-11 rounded-xl bg-primary/10 ring-1 ring-primary/15 flex items-center justify-center flex-shrink-0">
                      <Phone className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-1">{t('contact.phoneLabel')}</h3>
                      <p className="text-foreground/70">{t('contact.phoneLine1')}</p>
                      <p className="text-foreground/70">{t('contact.phoneLine2')}</p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="w-11 h-11 rounded-xl bg-primary/10 ring-1 ring-primary/15 flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-1">{t('contact.addressLabel')}</h3>
                      <p className="text-foreground/70">
                        {t('contact.addressLine1')}<br />
                        {t('contact.addressLine2')}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-primary/5 p-6 sm:p-7 rounded-2xl border border-primary/20">
                <h3 className="text-lg font-semibold text-foreground mb-4">{t('contact.quickHelpTitle')}</h3>
                <ul className="space-y-2 text-foreground/70">
                  <li className="flex items-start gap-2">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" aria-hidden />
                    <span>{t('contact.quickHelp1')}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" aria-hidden />
                    <span>{t('contact.quickHelp2')}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" aria-hidden />
                    <span>{t('contact.quickHelp3')}</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
