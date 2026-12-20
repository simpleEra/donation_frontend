'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight, Loader2 } from 'lucide-react';
import { CharityCard, type CharityCardData } from './CharityCard';
import { useTranslation } from '@/lib/i18n/useTranslation';
import { useGetCharitiesQuery } from '@/lib/reudx/fetchers/charity/charityApi';

function CharitySection() {
  const { t } = useTranslation();
  const { data, isLoading } = useGetCharitiesQuery({ page: 1, limit: 3 });
  const charities = data?.data || [];

  return (
    <section className="bg-gradient-to-b from-muted/40 to-white px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-6xl">
        {/* Hero Section */}
        <div className="mx-auto mb-12 max-w-2xl text-center sm:mb-14">
          <h2 className="text-3xl font-bold text-foreground sm:text-4xl">
            {t('charity.sectionTitle')}
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-foreground/60">
            {t('charity.sectionSubtitle')}
          </p>
        </div>

        {/* Charities Grid */}
        {isLoading ? (
          <div className="flex justify-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        ) : charities.length === 0 ? (
          <p className="py-8 text-center text-muted-foreground">No charities yet.</p>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {charities.map((charity: CharityCardData) => (
              <CharityCard
                key={charity.id}
                charity={charity}
                labels={{ verified: t('common.verified'), learnMore: t('common.learnMore'), visit: t('common.visit') }}
              />
            ))}
          </div>
        )}

        {/* Call to Action Section */}
        <div className="mx-auto mt-14 max-w-3xl rounded-2xl border border-primary/15 bg-gradient-to-r from-primary/10 to-primary/5 p-8 text-center sm:p-10">
          <h3 className="mb-2 text-2xl font-bold text-foreground">{t('charity.ctaTitle')}</h3>
          <p className="mb-6 text-foreground/65">{t('charity.ctaSubtitle')}</p>
          <Button asChild size="lg" className="rounded-full px-8">
            <Link href="/charity">
              {t('charity.ctaButton')}
              <ArrowRight className="size-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}


export default CharitySection
