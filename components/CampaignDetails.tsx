'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';          // added for redirect
import { useSelector } from 'react-redux';            // added to read auth state
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import {
  Heart,
  Share2,
  Flag,
  ArrowLeft,
  Users,
  Calendar,
  TrendingUp,
  CheckCircle,
  Plus,
  Package,
  Gift,
  Sparkles,
  ChevronRight,
  Clock,
  Truck,
  Trophy,
} from 'lucide-react';

import { campaignCategories } from '@/lib/mockData';
import { useGetSingleCampaignQuery } from '@/lib/reudx/fetchers/campain/campainApi';
import ItemDonationForm from './form/itemDonationForm';

interface CampaignDetailsProps {
  id: string;
}

function stripHtml(html: string) {
  if (!html) return '';
  return html
    .replace(/<[^>]*>/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function formatDate(dateString?: string) {
  if (!dateString) return 'TBD';
  return new Date(dateString).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

function formatAmount(amount: number) {
  if (amount >= 1000) {
    return `${(amount / 1000).toFixed(1)}K`;
  }
  return `${amount}`;
}

function getDaysLeft(endDate?: string) {
  if (!endDate) return 0;
  const end = new Date(endDate);
  const today = new Date();
  if (end < today) return 0;
  const diffTime = end.getTime() - today.getTime();
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
}

const categoryStyles: Record<string, string> = {
  emergency: 'bg-red-100 text-red-800',
  education: 'bg-blue-100 text-blue-800',
  health: 'bg-green-100 text-green-800',
  food: 'bg-amber-100 text-amber-800',
  environment: 'bg-emerald-100 text-emerald-800',
  animal: 'bg-purple-100 text-purple-800',
};

// Helper to get initials from name
function getInitials(name: string) {
  return name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
}

// Random pastel color based on name (for avatar background)
function getAvatarColor(name: string) {
  const colors = [
    'bg-red-200 text-red-800',
    'bg-blue-200 text-blue-800',
    'bg-green-200 text-green-800',
    'bg-yellow-200 text-yellow-800',
    'bg-purple-200 text-purple-800',
    'bg-pink-200 text-pink-800',
    'bg-indigo-200 text-indigo-800',
    'bg-teal-200 text-teal-800',
  ];
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  const index = Math.abs(hash) % colors.length;
  return colors[index];
}

export function CampaignDetails({ id }: CampaignDetailsProps) {
  const router = useRouter();
  // Adjust the selector path to match your actual auth state (e.g., state.auth.user)
  const isAuthenticated = useSelector((state: any) => !!state.auth?.user);

  const { data, isLoading, error } = useGetSingleCampaignQuery(id);
  const campaign = data?.data;

  const [showForm, setShowForm] = useState(false);
  const [showAllDonors, setShowAllDonors] = useState(false);
  const [showAllItems, setShowAllItems] = useState(false);

  const isCompleted = campaign?.status === 'completed';

  const completedToastShownFor = useRef<string | null>(null);
  useEffect(() => {
    if (isCompleted && campaign?.id && completedToastShownFor.current !== campaign.id) {
      completedToastShownFor.current = campaign.id;
      toast.success('This campaign has been completed', {
        description: 'Donations are closed. See the success story below.',
      });
      if (showForm) setShowForm(false);
    }
  }, [isCompleted, campaign?.id, showForm]);

  // Handlers with auth check
  const handleDonateMoney = () => {
    if (isCompleted) return;
    if ((campaign?.goalAmount ?? 0) <= 0) return;
    if (!isAuthenticated) {
      router.push('/auth');
      return;
    }
    router.push(`/donate-money?campaign=${campaign?.id}`);
  };

  const handleDonateItemsClick = () => {
    if (isCompleted) return;
    if (!isAuthenticated) {
      router.push('/auth');
      return;
    }
    setShowForm(!showForm);
  };

  if (isLoading) {
    return <CampaignDetailsSkeleton />;
  }

  if (error || !campaign) {
    return (
      <div className="mx-auto max-w-md px-4 py-24 text-center">
        <div className="mx-auto mb-5 flex size-14 items-center justify-center rounded-2xl bg-muted text-muted-foreground">
          <Flag className="size-6" />
        </div>
        <p className="mb-6 text-lg font-medium text-foreground">
          {error ? 'Failed to load campaign.' : 'Campaign not found.'}
        </p>
        <Button asChild>
          <Link href="/campaigns">
            <ArrowLeft className="size-4" />
            Back to Campaigns
          </Link>
        </Button>
      </div>
    );
  }

  const acceptsMoney = (campaign.goalAmount ?? 0) > 0;
  const progressPercent = acceptsMoney
    ? (campaign.collectedAmount / campaign.goalAmount) * 100
    : 0;
  const daysLeft = getDaysLeft(campaign.endDate);
  const categoryKey = campaign.category?.toLowerCase() || 'other';
  const categoryLabel =
    campaignCategories.find((c) => c.id === campaign.category)?.name ||
    campaign.category ||
    'Other';
  const plainStory = stripHtml(campaign.story || '');
  const plainDescription = stripHtml(campaign.description || '');

  // Filter completed donations (exclude pending)
  const completedDonations =
    campaign.donations?.filter((donation: any) => donation.status !== 'pending') || [];

  const displayedDonors = showAllDonors ? completedDonations : completedDonations.slice(0, 5);
  const displayedItems = showAllItems ? campaign.itemDonations || [] : (campaign.itemDonations || []).slice(0, 3);

  // Helper to get item status icon
  const getItemStatusIcon = (status?: string) => {
    switch (status) {
      case 'delivered':
        return <Truck className="w-3.5 h-3.5 text-green-600" />;
      case 'pending':
        return <Clock className="w-3.5 h-3.5 text-amber-600" />;
      default:
        return <Gift className="w-3.5 h-3.5 text-gray-500" />;
    }
  };

  return (
    <div className="bg-gradient-to-b from-muted/30 to-white">
      {/* top */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-5 sm:pt-8">
        <Link
          href="/campaigns"
          className="group inline-flex items-center gap-2 rounded-full border border-border/70 bg-white px-3.5 py-1.5 text-sm font-medium text-foreground/70 shadow-xs transition-colors hover:border-primary/30 hover:text-primary"
        >
          <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-0.5" />
          Back to Campaigns
        </Link>
      </div>

      {/* body */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="grid lg:grid-cols-3 gap-8 lg:gap-10">
          {/* left column */}
          <div className="lg:col-span-2 space-y-8">
            {/* image */}
            <div className="relative aspect-[16/10] max-h-[28rem] w-full overflow-hidden rounded-3xl bg-muted shadow-lg shadow-black/5 ring-1 ring-black/5">
              <img
                src={campaign.image}
                alt={campaign.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-4 left-4">
                <span
                  className={`px-3.5 py-1.5 rounded-full text-sm font-semibold shadow-sm backdrop-blur-sm ${
                    categoryStyles[categoryKey] || 'bg-gray-100 text-gray-800'
                  }`}
                >
                  {categoryLabel}
                </span>
              </div>
            </div>

            {/* title */}
            <div className="space-y-4">
              <h1 className="text-3xl sm:text-4xl font-bold text-foreground tracking-tight leading-tight">
                {campaign.title}
              </h1>
              <div className="grid grid-cols-1 gap-3 rounded-2xl border border-border/70 bg-white p-4 text-muted-foreground shadow-xs sm:grid-cols-3 sm:p-5">
                <div className="flex items-center gap-3">
                  <Users className="w-5 h-5 text-primary" />
                  <div>
                    <p className="text-sm">Creator</p>
                    <p className="font-semibold text-gray-900">
                      {campaign.creatorId || 'Anonymous'}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Calendar className="w-5 h-5 text-primary" />
                  <div>
                    <p className="text-sm">Start</p>
                    <p className="font-semibold text-gray-900">
                      {formatDate(campaign.startDate)}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <TrendingUp className="w-5 h-5 text-primary" />
                  <div>
                    <p className="text-sm">End</p>
                    <p className="font-semibold text-gray-900">
                      {formatDate(campaign.endDate)}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* success story (only when campaign is completed) */}
            {isCompleted && (campaign.successStory || (campaign.successImages?.length ?? 0) > 0) && (
              <div className="rounded-2xl border border-emerald-200 bg-gradient-to-br from-emerald-50 to-white p-6 sm:p-8 shadow-sm">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 rounded-full bg-emerald-100 text-emerald-700">
                    <Trophy className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-emerald-900">Success Story</h2>
                    {campaign.completedAt && (
                      <p className="text-xs text-emerald-700/80">
                        Completed on {formatDate(campaign.completedAt)}
                      </p>
                    )}
                  </div>
                </div>

                {campaign.successStory && (
                  <div
                    className="prose prose-sm sm:prose-base max-w-none text-gray-800"
                    dangerouslySetInnerHTML={{ __html: campaign.successStory }}
                  />
                )}

                {campaign.successImages?.length > 0 && (
                  <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {campaign.successImages.map((src: string, i: number) => (
                      <a
                        key={`${src}-${i}`}
                        href={src}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block aspect-square rounded-lg overflow-hidden border border-emerald-100 bg-white"
                      >
                        <img
                          src={src}
                          alt={`Success image ${i + 1}`}
                          className="w-full h-full object-cover hover:scale-[1.02] transition-transform"
                        />
                      </a>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* story & help */}
            <div className="space-y-8">
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-foreground mb-3">The Story</h2>
                <p className="text-foreground/75 leading-7 sm:leading-8">{plainStory}</p>
              </div>
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-foreground mb-3">How You Can Help</h2>
                <p className="text-foreground/75 leading-7 sm:leading-8">{plainDescription}</p>
              </div>
            </div>

            {/* ============ PREMIUM MONETARY DONATIONS SECTION ============ */}
            {completedDonations.length > 0 && (
              <div className="rounded-2xl border border-border/70 bg-white p-5 shadow-sm sm:p-6">
                <div className="flex items-center justify-between mb-5">
                  <div className="flex items-center gap-2">
                    <div className="p-2 rounded-full bg-primary/10 text-primary">
                      <Heart className="w-5 h-5" />
                    </div>
                    <h3 className="text-lg font-semibold text-foreground">Recent Donors</h3>
                  </div>
                  <Sparkles className="w-4 h-4 text-amber-400" />
                </div>

                <div className="space-y-4">
                  {displayedDonors.map((donation: any, idx: number) => {
                    const isAnonymous = donation.anonymous === true;
                    const donorName = isAnonymous
                      ? 'Anonymous'
                      : donation.donor?.name || donation.donorName || 'Supporter';
                    const avatarColor = !isAnonymous ? getAvatarColor(donorName) : 'bg-gray-200 text-gray-500';
                    const initials = getInitials(donorName);
                    const amount = formatAmount(donation.amount);
                    const date = new Date(donation.createdAt).toLocaleDateString(undefined, {
                      month: 'short',
                      day: 'numeric',
                    });

                    return (
                      <div
                        key={donation.id}
                        className="group flex items-center gap-4 p-3 rounded-xl transition-all hover:bg-white hover:shadow-sm"
                      >
                        <div
                          className={`w-12 h-12 rounded-full flex items-center justify-center font-medium shadow-sm ${avatarColor}`}
                        >
                          {!isAnonymous && donation.donor?.avatar ? (
                            <img
                              src={donation.donor.avatar}
                              alt=""
                              className="w-full h-full rounded-full object-cover"
                            />
                          ) : (
                            <span className="text-sm font-bold">{initials}</span>
                          )}
                        </div>
                        <div className="flex-1">
                          <div className="flex flex-wrap items-baseline justify-between gap-1">
                            <p className="font-semibold text-gray-800">{donorName}</p>
                            <span className="text-xs text-gray-400">{date}</span>
                          </div>
                          <div className="flex items-center gap-2 mt-1">
                            <span className="text-sm font-bold text-primary">{amount}</span>
                            <span className="text-xs text-gray-400">•</span>
                            <span className="text-xs text-gray-400">Monetary</span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {completedDonations.length > 5 && (
                  <button
                    onClick={() => setShowAllDonors(!showAllDonors)}
                    className="mt-5 w-full text-center text-sm text-primary hover:text-primary/80 font-medium flex items-center justify-center gap-1 transition"
                  >
                    {showAllDonors ? 'Show less' : `View all ${completedDonations.length} donors`}
                    <ChevronRight className={`w-4 h-4 transition-transform ${showAllDonors ? 'rotate-90' : ''}`} />
                  </button>
                )}
              </div>
            )}

            {/* ============ PREMIUM ITEM DONATIONS SECTION ============ */}
            {campaign.itemDonations?.length > 0 && (
              <div className="rounded-2xl border border-border/70 bg-white p-5 shadow-sm sm:p-6">
                <div className="flex items-center justify-between mb-5">
                  <div className="flex items-center gap-2">
                    <div className="p-2 rounded-full bg-primary/10 text-primary">
                      <Package className="w-5 h-5" />
                    </div>
                    <h3 className="text-lg font-semibold text-foreground">Item Donations</h3>
                  </div>
                  <Gift className="w-4 h-4 text-primary/60" />
                </div>

                <div className="space-y-5">
                  {displayedItems.map((item: any) => (
                    <div
                      key={item.id}
                      className="bg-white rounded-xl border border-gray-100 p-4 transition-all hover:shadow-md hover:border-primary/20"
                    >
                      <div className="flex items-start gap-4">
                        {/* donor avatar */}
                        <div
                          className={`w-11 h-11 rounded-full flex items-center justify-center font-medium shadow-sm ${
                            item.donor?.avatar
                              ? ''
                              : getAvatarColor(item.donor?.name || 'Anonymous')
                          }`}
                        >
                          {item.donor?.avatar ? (
                            <img
                              src={item.donor.avatar}
                              alt=""
                              className="w-full h-full rounded-full object-cover"
                            />
                          ) : (
                            <span className="text-sm font-bold">
                              {getInitials(item.donor?.name || 'Anonymous')}
                            </span>
                          )}
                        </div>

                        <div className="flex-1">
                          <div className="flex flex-wrap justify-between items-start gap-2">
                            <div>
                              <p className="font-semibold text-gray-800">
                                {item.donor?.name || 'Anonymous'}
                              </p>
                              <div className="flex flex-wrap gap-2 mt-1">
                                <span className="text-xs px-2 py-0.5 rounded-full bg-gray-100 text-gray-700">
                                  {item.category}
                                </span>
                                <span className="text-xs text-gray-500">
                                  {item.quantity} item{item.quantity !== 1 ? 's' : ''}
                                </span>
                                {item.status && (
                                  <span className="inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded-full bg-gray-100">
                                    {getItemStatusIcon(item.status)}
                                    <span className="capitalize">{item.status}</span>
                                  </span>
                                )}
                              </div>
                            </div>
                            <span className="text-xs text-gray-400">
                              {formatDate(item.createdAt)}
                            </span>
                          </div>

                          {item.description && (
                            <p className="text-sm text-gray-600 mt-2 line-clamp-2">
                              {item.description}
                            </p>
                          )}

                          {item.photos?.length > 0 && (
                            <div className="flex gap-2 mt-3">
                              {item.photos.slice(0, 3).map((img: string, i: number) => (
                                <img
                                  key={i}
                                  src={img}
                                  alt="donation item"
                                  className="w-14 h-14 rounded-lg object-cover border border-gray-200"
                                />
                              ))}
                              {item.photos.length > 3 && (
                                <div className="w-14 h-14 rounded-lg bg-gray-100 flex items-center justify-center text-xs font-medium text-gray-500">
                                  +{item.photos.length - 3}
                                </div>
                              )}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {campaign.itemDonations.length > 3 && (
                  <button
                    onClick={() => setShowAllItems(!showAllItems)}
                    className="mt-5 w-full text-center text-sm text-primary hover:text-primary/80 font-medium flex items-center justify-center gap-1 transition"
                  >
                    {showAllItems ? 'Show less' : `View all ${campaign.itemDonations.length} item donations`}
                    <ChevronRight className={`w-4 h-4 transition-transform ${showAllItems ? 'rotate-90' : ''}`} />
                  </button>
                )}
              </div>
            )}
          </div>

          {/* right sidebar */}
          <div className="space-y-6 lg:sticky lg:top-24 lg:self-start">
            {/* progress / stats card */}
            <div className="rounded-2xl border border-border/70 bg-white p-6 shadow-lg shadow-black/[0.03]">
              <div className="space-y-5">
                {acceptsMoney ? (
                  <>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Collected</p>
                      <h3 className="mt-1 text-4xl font-bold tracking-tight tabular-nums text-primary">
                        {(campaign.collectedAmount / 1000).toFixed(1)}K
                      </h3>
                      <p className="text-sm text-gray-500">
                        of {(campaign.goalAmount / 1000).toFixed(1)}K goal
                      </p>
                    </div>
                    <div>
                      <div className="h-2.5 rounded-full bg-muted overflow-hidden">
                        <div
                          className="h-2.5 rounded-full bg-gradient-to-r from-primary to-primary-strong transition-[width] duration-700"
                          style={{ width: `${Math.min(progressPercent, 100)}%` }}
                        />
                      </div>
                      <p className="text-sm mt-2 font-medium">{Math.round(progressPercent)}% funded</p>
                    </div>
                  </>
                ) : (
                  <div>
                    <p className="text-sm text-gray-500">Campaign type</p>
                    <h3 className="text-2xl font-bold text-primary">Items only</h3>
                    <p className="text-sm text-gray-500">This campaign accepts item donations only.</p>
                  </div>
                )}
                <div className={`grid grid-cols-2 gap-4 ${acceptsMoney ? 'pt-4 border-t' : ''}`}>
                  <div>
                    <p className="text-2xl font-bold tabular-nums text-foreground">{daysLeft}</p>
                    <p className="text-xs font-medium text-muted-foreground">Days Left</p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold">
                      {completedDonations.length + (campaign.itemDonations?.length || 0)}
                    </p>
                    <p className="text-xs font-medium text-muted-foreground">Supporters</p>
                  </div>
                </div>
                {/* Money Donation Button — only when this campaign accepts money */}
                {acceptsMoney && (
                  <Button
                    size="lg"
                    className="w-full"
                    onClick={handleDonateMoney}
                    disabled={isCompleted}
                    aria-disabled={isCompleted}
                    title={isCompleted ? 'This campaign is completed' : undefined}
                  >
                    <Heart className="w-4 h-4 mr-2" />
                    {isCompleted ? 'Campaign Completed' : 'Donate Money'}
                  </Button>
                )}
              </div>
            </div>

            {/* accepted items */}
            {campaign.acceptedItems?.length > 0 && (
              <div className="rounded-2xl border border-border/70 bg-white p-6 shadow-sm">
                <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                  <Package className="w-5 h-5 text-primary" />
                  Items You Can Donate
                </h3>
                <div className="space-y-3 mb-5">
                  {campaign.acceptedItems.map((item: string, index: number) => (
                    <div key={index} className="flex items-center gap-2.5 rounded-lg bg-muted/50 px-3 py-2 text-sm text-foreground/80">
                      <CheckCircle className="size-4 shrink-0 text-primary" />
                      {item}
                    </div>
                  ))}
                </div>
                {/* Item Donation Button with auth check */}
                <Button
                  variant="outline"
                  className="w-full"
                  onClick={handleDonateItemsClick}
                  disabled={isCompleted}
                  aria-disabled={isCompleted}
                  title={isCompleted ? 'This campaign is completed' : undefined}
                >
                  <Plus className="w-4 h-4 mr-2" />
                  {isCompleted ? 'Campaign Completed' : 'Donate Items'}
                </Button>
              </div>
            )}

            {/* item donation form */}
            {showForm && !isCompleted && (
              <ItemDonationForm
                campaignId={campaign.id}
                acceptedItems={campaign.acceptedItems || []}
                onSuccess={() => setShowForm(false)}
              />
            )}

            {/* trust badges */}
            <div className="space-y-3 rounded-2xl border border-border/70 bg-white p-5 text-sm text-foreground/70">
              <div className="flex gap-3 items-center">
                <CheckCircle className="w-5 h-5 text-primary" />
                <span>Campaign verified</span>
              </div>
              <div className="flex gap-3 items-center">
                <CheckCircle className="w-5 h-5 text-primary" />
                <span>Transparent fund management</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Skeleton loader with improved matching design
function CampaignDetailsSkeleton() {
  return (
    <div>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-5 sm:pt-8">
        <Skeleton className="h-8 w-44 rounded-full" />
      </div>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 grid lg:grid-cols-3 gap-8 lg:gap-10">
        <div className="lg:col-span-2 space-y-6">
          <Skeleton className="aspect-[16/10] max-h-[28rem] w-full rounded-3xl" />
          <Skeleton className="h-10 w-2/3" />
          <Skeleton className="h-32 w-full" />
          <Skeleton className="h-32 w-full" />
          <Skeleton className="h-64 rounded-2xl" /> {/* donors skeleton */}
          <Skeleton className="h-80 rounded-2xl" /> {/* items skeleton */}
        </div>
        <div className="space-y-6">
          <Skeleton className="h-80 rounded-2xl" />
          <Skeleton className="h-52 rounded-2xl" />
        </div>
      </div>
    </div>
  );
}