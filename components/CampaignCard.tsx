// components/campaign/CampaignCard.tsx
'use client'

import Link from 'next/link'
import { Calendar, Target, Clock, AlertCircle } from 'lucide-react'
import { Campaign } from '@/lib/types'
import { categoryStyles, formatDate, getDaysLeft, stripHtml } from '@/lib/utils'



interface CampaignCardProps {
  campaign: Campaign
  categoryLabel?: string  // optional override, otherwise will be derived from campaign.category
}

export function CampaignCard({ campaign, categoryLabel }: CampaignCardProps) {
  const progress = (campaign.collectedAmount / campaign.goalAmount) * 100
  const daysLeft = getDaysLeft(campaign.endDate)
  const isEnded = daysLeft === 0 && new Date(campaign.endDate) < new Date()
  const plainDescription = stripHtml(campaign.description || '')
  const categoryKey = campaign.category?.toLowerCase() || 'other'
  const displayCategory = categoryLabel || campaign.category || 'Other'
  return (
    <Link
      href={`/campaigns/${campaign.id}`}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-border/70 bg-card shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/25 hover:shadow-xl hover:shadow-primary/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:ring-offset-2"
    >
      {/* Image with overlay gradient */}
      <div className="relative aspect-[16/10] overflow-hidden bg-muted">
        <img
          src={campaign.image}
          alt={campaign.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/0 to-black/10" />

        {/* Category badge */}
        <div className="absolute top-3 left-3">
          <span className={`inline-flex items-center px-2.5 py-1 text-xs font-semibold rounded-full border shadow-sm backdrop-blur-sm ${categoryStyles[categoryKey] || categoryStyles.other}`}>
            {displayCategory}
          </span>
        </div>

        {/* Days left / Ended badge */}
        {!isEnded && daysLeft > 0 && (
          <div className="absolute top-3 right-3 flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 text-xs font-semibold text-foreground shadow-sm backdrop-blur-sm">
            <Clock className="w-3 h-3" />
            {daysLeft} day{daysLeft !== 1 ? 's' : ''} left
          </div>
        )}
        {isEnded && (
          <div className="absolute top-3 right-3 flex items-center gap-1 rounded-full bg-rose-500 px-2.5 py-1 text-xs font-semibold text-white shadow-sm">
            <AlertCircle className="w-3 h-3" />
            Ended
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col gap-0 p-5">
        <h2 className="line-clamp-1 text-lg font-semibold text-foreground transition-colors group-hover:text-primary">
          {campaign.title}
        </h2>

        {/* Description */}
        <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
          {plainDescription}
        </p>

        {/* Icons */}
        {campaign.icons && campaign.icons.length > 0 && (
          <div className="flex items-center flex-wrap gap-2 mt-3">
            {campaign.icons.slice(0, 6).map((icon, i) => (
              <img
                key={`${icon}-${i}`}
                src={icon}
                alt=""
                className="size-8 rounded-lg border border-border/70 bg-white object-cover"
              />
            ))}
            {campaign.icons.length > 6 && (
              <span className="text-xs text-muted-foreground">
                +{campaign.icons.length - 6}
              </span>
            )}
          </div>
        )}

        {/* Tags */}
        {campaign.tags && campaign.tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mt-3">
            {campaign.tags.slice(0, 3).map((tag: string) => (
              <span key={tag} className="rounded-full bg-muted px-2 py-0.5 text-xs text-muted-foreground">
                #{tag}
              </span>
            ))}
            {campaign.tags.length > 3 && (
              <span className="text-xs text-muted-foreground">+{campaign.tags.length - 3}</span>
            )}
          </div>
        )}

        {/* Dates */}
        <div className="min-h-4 flex-1" aria-hidden />
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 border-t border-border/60 pt-3.5 text-xs text-muted-foreground">
          <div className="flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5" />
            <span>Starts {formatDate(campaign.startDate)}</span>
          </div>
          <div className="flex items-center gap-1">
            <Target className="w-3.5 h-3.5" />
            <span>Ends {formatDate(campaign.endDate)}</span>
          </div>
        </div>

        {/* Progress Section */}
        <div className="mt-2">
          {/* <div className="flex justify-between text-sm mb-1">
            <span className="font-medium text-gray-700">Raised</span>
            <span className="font-semibold text-primary">
              ${campaign.collectedAmount.toLocaleString()} 
              <span className="text-gray-400 font-normal"> of ${campaign.goalAmount.toLocaleString()}</span>
            </span>
          </div>
          <div className="w-full bg-gray-100 rounded-full h-2 overflow-hidden">
            <div
              className="bg-gradient-to-r from-primary to-primary/70 h-2 rounded-full transition-all duration-500"
              style={{ width: `${Math.min(progress, 100)}%` }}
            />
          </div> */}
          <div className="text-right">
            <span className="text-xs font-medium text-muted-foreground">Contributor <span className="font-semibold text-foreground">{campaign?.contributor}</span></span>
          </div>
        </div>
      </div>
    </Link>
  )
}