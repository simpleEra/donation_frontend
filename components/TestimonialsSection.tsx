'use client';

import Image from 'next/image';
import { Star } from 'lucide-react';
import { useTranslation } from '@/lib/i18n/useTranslation';

interface Testimonial {
  text: string;
  name: string;
  role: string;
  avatar?: string;
}

interface TestimonialsSectionProps {
  testimonials?: Testimonial[];
}

const fallbackAvatars = [
  'https://plus.unsplash.com/premium_photo-1689977927774-401b12d137d6?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8bWFuJTIwYXZhdGFyfGVufDB8fDB8fHww',
  'https://static.vecteezy.com/system/resources/thumbnails/033/129/417/small/a-business-man-stands-against-white-background-with-his-arms-crossed-ai-generative-photo.jpg',
  'https://img.magnific.com/free-photo/young-attractive-man-classic-suit-straightens-his-tie_171337-9532.jpg?semt=ais_hybrid&w=740&q=80',
];

export function TestimonialsSection({ testimonials: testimonialsProp }: TestimonialsSectionProps) {
  const { t, tArr } = useTranslation();
  const testimonials = testimonialsProp ?? tArr<Testimonial>('testimonials.items');

  return (
    <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-primary/5 to-transparent">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12 sm:mb-14 text-center max-w-2xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">{t('testimonials.title')}</h2>
          <p className="text-lg text-foreground/60">{t('testimonials.subtitle')}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="surface-card surface-card-hover group relative flex flex-col p-6 sm:p-8"
            >
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="flex-1 text-foreground/75 text-base leading-relaxed mb-6">
                &quot;{testimonial.text}&quot;
              </p>
              <div className="flex items-center gap-3.5 border-t border-border/60 pt-5">
                <div className="relative w-11 h-11 shrink-0">
                  <Image
                    src={testimonial.avatar ?? fallbackAvatars[index % fallbackAvatars.length]}
                    alt={testimonial.name}
                    fill
                    sizes="48px"
                    className="rounded-full object-cover ring-2 ring-white shadow-sm"
                  />
                </div>
                <div>
                  <p className="font-semibold text-foreground text-sm">{testimonial.name}</p>
                  <p className="text-xs text-foreground/60">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}