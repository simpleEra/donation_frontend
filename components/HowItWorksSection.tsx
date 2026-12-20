'use client';

import { ArrowRight } from 'lucide-react';
import { useTranslation } from '@/lib/i18n/useTranslation';

interface Step {
  step?: number;
  title: string;
  description: string;
  icon: React.ReactNode;
}

interface HowItWorksSectionProps {
  steps?: Step[];
}

export function HowItWorksSection({ steps: stepsProp }: HowItWorksSectionProps) {
  const { t, tArr } = useTranslation();
  const steps = stepsProp ?? tArr<Step>('howItWorks.steps');

  return (
    <section id="how-it-works" className="scroll-mt-20 py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-transparent to-primary/5">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12 sm:mb-14 text-center max-w-2xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">{t('howItWorks.title')}</h2>
          <p className="text-lg leading-relaxed text-foreground/60">{t('howItWorks.subtitle')}</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              <div className="surface-card surface-card-hover h-full p-6 sm:p-7">
                <div className="mb-5 flex size-14 items-center justify-center rounded-2xl bg-primary/10 text-2xl ring-1 ring-primary/15">
                  {step.icon}
                </div>
                <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-primary">{t('howItWorks.stepLabel')} {step.step ?? index + 1}</div>
                <h3 className="text-lg font-bold text-foreground mb-2">{step.title}</h3>
                <p className="text-sm leading-relaxed text-foreground/60">{step.description}</p>
              </div>

              {index < steps.length - 1 && (
                <div className="hidden lg:flex absolute top-1/2 -right-[18px] z-10 size-7 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-white text-primary/60 shadow-sm" aria-hidden>
                  <ArrowRight className="size-3.5" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
