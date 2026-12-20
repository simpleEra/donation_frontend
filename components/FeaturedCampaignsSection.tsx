
'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { useGetCampaignsQuery } from '@/lib/reudx/fetchers/campain/campainApi';
import { CampaignCard } from './CampaignCard';
import { CampaignSkeleton } from './CampaignSkeleton';
import { Campaign } from '@/lib/types';
import { useTranslation } from '@/lib/i18n/useTranslation';



export function FeaturedCampaigns() {
  const { t } = useTranslation();
  const { data, isLoading, error } = useGetCampaignsQuery(undefined);
  const campaigns = data?.data || [];

  if (error) {
    return (
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-md mx-auto rounded-2xl border border-destructive/20 bg-destructive/5 px-6 py-10 text-center">
          <p className="font-medium text-destructive mb-4">{t('featured.failedToLoad')}</p>
          <Button variant="outline" onClick={() => window.location.reload()}>{t('common.tryAgain')}</Button>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-background to-secondary/20">
      <div className="max-w-6xl mx-auto">
        <div className="mb-10 sm:mb-12 text-center md:text-left">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            {t('featured.title')}
          </h2>
          <p className="text-lg leading-relaxed text-foreground/60 max-w-2xl mx-auto md:mx-0">
            {t('featured.subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {isLoading
            ? Array.from({ length: 3 }).map((_, idx) => <CampaignSkeleton key={idx} />)
            : campaigns?.map((item:Campaign)=> <CampaignCard key={item.id} campaign={item} />)}
        </div>

        {!isLoading && campaigns.length > 0 && (
          <div className="mt-12 text-center">
            <Button asChild size="lg" variant="default" className="rounded-full px-7">
              <Link href="/campaigns">
                {t('featured.viewAll', { count: campaigns.length })}
                <ArrowRight className="size-4" />
              </Link>
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
