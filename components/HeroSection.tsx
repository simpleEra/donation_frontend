'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Heart, Users, TrendingUp, CheckCircle } from 'lucide-react';
import { useGetBannersQuery } from '@/lib/reudx/fetchers/banner/bannerApi';
import { useTranslation } from '@/lib/i18n/useTranslation';
import { Skeleton } from '@/components/ui/skeleton';

export function HeroSection() {
  const { t } = useTranslation();
  const { data, isLoading } = useGetBannersQuery({});
  const banners = data?.data || [];
  const activeBanner = banners.find((banner: any) => banner.isActive === true);

  const fallback = {
    badge: t('hero.badge'),
    title: t('hero.title'),
    gradientText: t('hero.gradient'),
    description: t('hero.description'),
    image: '/placeholder.jpg',
  };

  const badgeText = activeBanner?.short_title || fallback.badge;
  const mainTitle = activeBanner?.title || fallback.title;
  const gradientPart = activeBanner?.title ? '' : fallback.gradientText;
  const descriptionText = activeBanner?.description || fallback.description;
  const imageUrl = activeBanner?.photo || fallback.image;

  if (isLoading) {
    return (
      <section className="relative flex min-h-[600px] items-center px-4 sm:min-h-[700px] sm:px-6 lg:px-8" aria-busy="true">
        <div className="mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-2">
          <div className="space-y-5 text-center lg:text-left">
            <Skeleton className="mx-auto h-7 w-40 rounded-full lg:mx-0" />
            <Skeleton className="mx-auto h-12 w-full max-w-md lg:mx-0" />
            <Skeleton className="mx-auto h-12 w-3/4 max-w-sm lg:mx-0" />
            <Skeleton className="mx-auto h-5 w-full max-w-lg lg:mx-0" />
            <div className="flex justify-center gap-4 lg:justify-start">
              <Skeleton className="h-11 w-40 rounded-full" />
              <Skeleton className="h-11 w-40 rounded-full" />
            </div>
          </div>
          <Skeleton className="h-[300px] rounded-3xl sm:h-[400px] lg:h-[500px]" />
        </div>
      </section>
    );
  }

  return (
    <section className="relative isolate min-h-[600px] sm:min-h-[700px] flex items-center px-4 py-16 sm:px-6 lg:px-8 overflow-hidden">
      <div className="absolute inset-0 -z-10" aria-hidden>
        <div className="absolute -top-24 -left-24 w-[28rem] h-[28rem] bg-primary/15 rounded-full blur-3xl" />
        <div className="absolute -bottom-32 right-0 w-[28rem] h-[28rem] bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgb(0_0_0/0.04)_1px,transparent_0)] [background-size:24px_24px] [mask-image:linear-gradient(to_bottom,black,transparent)]" />
      </div>

      <div className="max-w-6xl mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="text-center lg:text-left space-y-6 animate-in fade-in-0 slide-in-from-bottom-4 duration-700">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-primary/20 bg-primary/10 text-primary text-sm font-semibold">
              <CheckCircle className="w-4 h-4" />
              {badgeText}
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.08] text-foreground">
              {mainTitle}
              {gradientPart && (
                <span className="text-gradient-brand">
                  {' '}{gradientPart}
                </span>
              )}
            </h1>
            <p className="text-lg leading-relaxed text-foreground/70 max-w-xl mx-auto lg:mx-0">
              {descriptionText}
            </p>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center lg:justify-start pt-2">
              <Button asChild size="lg" className="rounded-full px-7">
                <Link href="/campaigns">{t('hero.exploreCampaigns')}</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="rounded-full px-7">
                <Link href="/fundraiser">{t('hero.startFundraising')}</Link>
              </Button>
            </div>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 justify-center lg:justify-start pt-2 text-sm text-foreground/60">
              <div className="flex items-center gap-1.5">
                <Heart className="w-4 h-4 text-primary" />
                <span>{t('hero.statCampaigns')}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Users className="w-4 h-4 text-primary" />
                <span>{t('hero.statDonors')}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <TrendingUp className="w-4 h-4 text-primary" />
                <span>{t('hero.statRaised')}</span>
              </div>
            </div>
          </div>

          <div className="relative h-[300px] sm:h-[400px] lg:h-[500px] rounded-3xl overflow-hidden shadow-2xl shadow-primary/10 ring-1 ring-black/5 animate-in fade-in-0 zoom-in-95 duration-700">
            <Image
              src={imageUrl}
              alt={activeBanner?.title || t('hero.imageAlt')}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}