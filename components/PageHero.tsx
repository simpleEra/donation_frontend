import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface PageHeroProps {
  title: ReactNode
  subtitle?: ReactNode
  eyebrow?: ReactNode
  align?: 'left' | 'center'
  children?: ReactNode
  className?: string
}

/** Tinted, full-width heading band used at the top of public listing and content pages. */
export function PageHero({ title, subtitle, eyebrow, align = 'left', children, className }: PageHeroProps) {
  const centered = align === 'center'
  return (
    <section
      className={cn(
        'relative isolate overflow-hidden border-b border-primary/10 bg-gradient-to-br from-primary/10 via-primary/5 to-transparent',
        className,
      )}
    >
      <div
        className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_1px_1px,rgb(0_0_0/0.045)_1px,transparent_0)] [background-size:24px_24px] [mask-image:linear-gradient(to_bottom,black,transparent)]"
        aria-hidden
      />
      <div className="absolute -right-24 -top-24 -z-10 size-72 rounded-full bg-primary/10 blur-3xl" aria-hidden />
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className={cn('max-w-2xl', centered && 'mx-auto text-center')}>
          {eyebrow && <div className="eyebrow mb-5">{eyebrow}</div>}
          <h1 className="text-3xl font-bold leading-tight text-foreground sm:text-4xl lg:text-5xl">{title}</h1>
          {subtitle && <p className="mt-4 text-base leading-relaxed text-foreground/65 sm:text-lg">{subtitle}</p>}
        </div>
        {children && <div className={cn('mt-8', centered && 'mx-auto max-w-xl')}>{children}</div>}
      </div>
    </section>
  )
}
