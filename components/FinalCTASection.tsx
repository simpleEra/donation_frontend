'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Heart, Gift, Smile } from 'lucide-react';
import { useTranslation } from '@/lib/i18n/useTranslation';

export function FinalCTASection() {
  const { t } = useTranslation();

  return (
    <section className="px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <div className="relative mx-auto max-w-5xl overflow-hidden rounded-3xl border border-primary/15 bg-gradient-to-br from-primary/10 via-white to-primary/5 px-6 py-14 text-center shadow-sm sm:px-12 sm:py-20 space-y-8">
        <div className="pointer-events-none absolute -right-20 -top-20 size-64 rounded-full bg-primary/15 blur-3xl" aria-hidden />
        <div className="pointer-events-none absolute -bottom-24 -left-16 size-64 rounded-full bg-primary/10 blur-3xl" aria-hidden />
        <div className="relative space-y-4">
          <h2 className="text-3xl sm:text-5xl font-bold leading-tight text-foreground">
            {t('finalCTA.title')}
          </h2>
          <p className="text-lg sm:text-xl leading-relaxed text-foreground/70 max-w-2xl mx-auto">
            {t('finalCTA.description')}
          </p>
        </div>

        <div className="relative flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center pt-2">
          <Button asChild size="lg" className="h-12 rounded-xl px-8 font-semibold">
            <Link href="/donate-money">
              <Heart className="size-5" />
              {t('finalCTA.donateMoney')}
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="h-12 rounded-xl border-primary/40 bg-white/70 px-8 font-semibold text-primary hover:bg-primary/10 hover:text-primary">
            <Link href="/donate-items">
              <Gift className="size-5" />
              {t('finalCTA.donateItems')}
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="h-12 rounded-xl border-primary/40 bg-white/70 px-8 font-semibold text-primary hover:bg-primary/10 hover:text-primary">
            <Link href="/fundraiser">
              <Smile className="size-5" />
              {t('finalCTA.startFundraiser')}
            </Link>
          </Button>
        </div>

        <p className="relative text-sm text-foreground/60">
          {t('finalCTA.trust')}
        </p>
      </div>
    </section>
  );
}