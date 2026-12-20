'use client'

import { useEffect, useMemo, useState } from 'react'
import { Input } from '@/components/ui/input'
import { Search, Filter, Clock } from 'lucide-react'
import { useGetCampaignsQuery } from '@/lib/reudx/fetchers/campain/campainApi'
import { campaignCategories } from '@/lib/mockData'
import { CampaignCard } from './CampaignCard'
import { CampaignSkeleton } from './CampaignSkeleton'
import { PaginationBar } from './share/PaginationBar'
import { Campaign } from '@/lib/types'
import { useTranslation } from '@/lib/i18n/useTranslation'
import { PageHero } from './PageHero'

export function CampaignListing() {
  const { t } = useTranslation()
  const [page, setPage] = useState(1)
  const [limit] = useState(9)
  const [searchInput, setSearchInput] = useState('')
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('')
  const [sortBy, setSortBy] = useState('recent')

  const sortOptions = useMemo(
    () => [
      { label: t('campaignsPage.sortRecent'), value: 'recent' },
      { label: t('campaignsPage.sortTrending'), value: 'trending' },
      { label: t('campaignsPage.sortUrgent'), value: 'urgent' },
      { label: t('campaignsPage.sortEndingSoon'), value: 'ending-soon' },
    ],
    [t]
  )

  useEffect(() => {
    const id = setTimeout(() => {
      setSearch(searchInput)
      setPage(1)
    }, 300)
    return () => clearTimeout(id)
  }, [searchInput])

  const { data, isLoading } = useGetCampaignsQuery({ page, limit, search, category, sortBy })
  const campaigns: Campaign[] = data?.data || []
  const meta = data?.meta

  const pill = (active: boolean) =>
    `rounded-full px-3.5 py-1.5 text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 ${
      active
        ? 'bg-primary text-primary-foreground shadow-sm shadow-primary/25'
        : 'border border-border bg-white text-foreground/70 hover:border-primary/30 hover:bg-primary/5 hover:text-foreground'
    }`

  return (
    <div className="min-h-screen bg-gradient-to-b from-muted/30 to-white">
      <PageHero title={t('campaignsPage.heroTitle')} subtitle={t('campaignsPage.heroSubtitle')}>
        <div className="relative max-w-md">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder={t('campaignsPage.searchPlaceholder')}
            aria-label={t('campaignsPage.searchPlaceholder')}
            className="h-12 rounded-full border-border/80 bg-white pl-11 shadow-sm"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
          />
        </div>
      </PageHero>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-8 rounded-2xl border border-border/70 bg-white p-4 shadow-sm sm:p-6 lg:mb-10">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:gap-10">
            <div className="min-w-0">
              <h3 className="mb-3 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                <Filter className="h-3.5 w-3.5" /> {t('campaignsPage.filterCategoryLabel')}
              </h3>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  aria-pressed={category === ''}
                  onClick={() => { setCategory(''); setPage(1) }}
                  className={pill(category === '')}
                >
                  {t('campaignsPage.all')}
                </button>
                {campaignCategories.slice(0, 5).map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    aria-pressed={category === c.id}
                    onClick={() => { setCategory(c.id); setPage(1) }}
                    className={pill(category === c.id)}
                  >
                    {c.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="hidden w-px self-stretch bg-border/70 lg:block" aria-hidden />

            <div className="min-w-0">
              <h3 className="mb-3 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                <Clock className="h-3.5 w-3.5" /> {t('campaignsPage.filterSortLabel')}
              </h3>
              <div className="flex flex-wrap gap-2">
                {sortOptions.map((sort) => (
                  <button
                    key={sort.value}
                    type="button"
                    aria-pressed={sortBy === sort.value}
                    onClick={() => { setSortBy(sort.value); setPage(1) }}
                    className={pill(sortBy === sort.value)}
                  >
                    {sort.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {isLoading
            ? Array.from({ length: limit }).map((_, i) => <CampaignSkeleton key={i} />)
            : campaigns.map((campaign) => {
                const categoryObj = campaignCategories.find(c => c.id === campaign.category)
                const categoryLabel = categoryObj?.name || campaign.category || t('campaignsPage.categoryOther')
                return <CampaignCard key={campaign.id} campaign={campaign} categoryLabel={categoryLabel} />
              })}
        </div>

        {!isLoading && campaigns.length === 0 && (
          <div className="mx-auto max-w-md rounded-2xl border border-dashed border-border bg-white px-6 py-16 text-center">
            <div className="mx-auto mb-4 flex size-14 items-center justify-center rounded-2xl bg-muted text-muted-foreground">
              <Search className="size-6" />
            </div>
            <h3 className="text-lg font-semibold text-foreground">{t('campaignsPage.emptyTitle')}</h3>
            <p className="mt-2 text-muted-foreground">
              {search ? t('campaignsPage.emptyMatch', { query: search }) : t('campaignsPage.emptyDefault')}
            </p>
          </div>
        )}

        {meta && (
          <div className="mt-10">
            <PaginationBar
              page={meta.page}
              totalPages={meta.totalPages}
              total={meta.total}
              limit={meta.limit}
              onPageChange={(p) => {
                setPage(p)
                window.scrollTo({ top: 0, behavior: 'smooth' })
              }}
            />
          </div>
        )}
      </div>
    </div>
  )
}
