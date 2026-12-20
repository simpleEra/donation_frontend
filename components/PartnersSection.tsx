'use client';

import { useTranslation } from '@/lib/i18n/useTranslation';

interface PartnersSectionProps {
  partners?: string[];
}

export function PartnersSection({ partners: partnersProp }: PartnersSectionProps) {
  const { t, tArr } = useTranslation();
  const partners = partnersProp ?? tArr<string>('partners.items');

  return (
    <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 border-y border-border/50 bg-muted/20">
      <div className="max-w-6xl mx-auto">
        <p className="text-center text-xs font-semibold text-foreground/50 uppercase tracking-[0.18em] mb-8">
          {t('partners.title')}
        </p>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4 items-center">
          {partners.map((partner, index) => (
            <div
              key={`${partner}-${index}`}
              className="flex h-16 items-center justify-center rounded-xl border border-border/60 bg-white px-4 text-center transition-all hover:border-primary/25 hover:shadow-sm"
            >
              <span className="text-sm font-semibold text-foreground/55">{partner}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
