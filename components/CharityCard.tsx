'use client'

import Link from 'next/link'
import { ArrowRight, CheckCircle, Mail, MapPin, Phone } from 'lucide-react'
import { Button } from '@/components/ui/button'

export interface CharityCardData {
  id: string
  name: string
  logo?: string
  banner?: string
  verified?: boolean
  mission?: string
  description?: string
  address?: string
  email?: string
  phone?: string
  website?: string
}

interface CharityCardProps {
  charity: CharityCardData
  labels?: { verified?: string; learnMore?: string; visit?: string }
}

/** Charity summary card used on the homepage and the charity directory. */
export function CharityCard({ charity, labels }: CharityCardProps) {
  const verifiedLabel = labels?.verified ?? 'Verified'
  const learnMoreLabel = labels?.learnMore ?? 'Learn More'
  const visitLabel = labels?.visit ?? 'Visit'

  return (
    <div className="group relative flex flex-col overflow-hidden rounded-2xl border border-border/70 bg-card shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/25 hover:shadow-xl hover:shadow-primary/5">
      {/* Card Image with Gradient Overlay */}
      <div className="relative h-48 overflow-hidden bg-muted sm:h-52">
        <img
          src={charity.banner || charity.logo}
          alt={charity.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />

        {/* Verified Badge */}
        {charity.verified && (
          <div className="absolute right-3 top-3 flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 text-xs font-semibold text-primary-strong shadow-sm backdrop-blur-sm">
            <CheckCircle className="h-3.5 w-3.5 text-primary" />
            {verifiedLabel}
          </div>
        )}

        {/* Logo floating on image */}
        <div className="absolute -bottom-7 left-5">
          <div className="size-14 rounded-xl bg-white p-1 shadow-lg ring-4 ring-white">
            <img
              src={charity.logo}
              alt={`${charity.name} logo`}
              loading="lazy"
              className="h-full w-full rounded-lg object-contain"
            />
          </div>
        </div>
      </div>

      {/* Card Content */}
      <div className="flex flex-1 flex-col p-5 pt-10">
        <h3 className="line-clamp-1 text-lg font-semibold text-foreground">{charity.name}</h3>

        {/* Mission Statement */}
        {charity.mission && (
          <div
            className="mt-1.5 line-clamp-2 text-sm font-medium italic text-primary-strong"
            dangerouslySetInnerHTML={{ __html: `"${charity.mission}"` }}
          />
        )}

        {/* Description */}
        <div
          className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground"
          dangerouslySetInnerHTML={{ __html: charity.description || '' }}
        />

        {/* Contact Information (Compact) */}
        <div className="mt-4 space-y-2 text-xs text-muted-foreground">
          {charity.address && (
            <div className="flex items-center gap-2">
              <MapPin className="h-3.5 w-3.5 flex-shrink-0 text-primary/70" />
              <span className="truncate">{charity.address}</span>
            </div>
          )}
          {charity.email && (
            <div className="flex items-center gap-2">
              <Mail className="h-3.5 w-3.5 flex-shrink-0 text-primary/70" />
              <a href={`mailto:${charity.email}`} className="truncate transition-colors hover:text-primary">
                {charity.email}
              </a>
            </div>
          )}
          {charity.phone && (
            <div className="flex items-center gap-2">
              <Phone className="h-3.5 w-3.5 flex-shrink-0 text-primary/70" />
              <a href={`tel:${charity.phone}`} className="transition-colors hover:text-primary">
                {charity.phone}
              </a>
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="min-h-4 flex-1" aria-hidden />
        <div className="flex items-center gap-2.5 border-t border-border/60 pt-4">
          <Button asChild className="flex-1">
            <Link href={`/charity/${charity.id}`}>
              {learnMoreLabel}
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </Button>

          {charity.website && (
            <Button asChild variant="outline">
              <a href={charity.website} target="_blank" rel="noopener noreferrer">
                {visitLabel}
              </a>
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}
