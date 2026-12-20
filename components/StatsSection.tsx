'use client';

import { Heart, Smile, TrendingUp, Users } from 'lucide-react';
import { useTranslation } from '@/lib/i18n/useTranslation';

interface Stat {
  value: string;
  label: string;
}

interface StatsSectionProps {
  stats?: Stat[];
}

export function StatsSection({ stats: statsProp }: StatsSectionProps) {
  const { tArr } = useTranslation();
  const stats = statsProp ?? tArr<Stat>('stats.items');

  return (
    <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-primary/5 to-transparent">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="surface-card surface-card-hover p-5 text-center sm:p-8"
            >
              <div className="mx-auto mb-4 flex size-12 items-center justify-center rounded-2xl bg-primary/10 text-primary sm:size-14">
                {index === 0 && <Heart className="size-6 sm:size-7" />}
                {index === 1 && <Smile className="size-6 sm:size-7" />}
                {index === 2 && <TrendingUp className="size-6 sm:size-7" />}
                {index === 3 && <Users className="size-6 sm:size-7" />}
              </div>
              <p className="text-2xl sm:text-4xl font-bold tracking-tight tabular-nums text-gradient-brand mb-1.5">
                {stat.value}
              </p>
              <p className="text-sm sm:text-base text-foreground/65 font-medium">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
