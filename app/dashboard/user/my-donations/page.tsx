'use client';

import { useEffect, useState } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { useDeleteItemDonationMutation, useGetMyDonationsQuery } from '@/lib/reudx/fetchers/itemDonation.tsx/itemDonationApi';
import { Package, ImageIcon, Trash2, RefreshCw, HandHeart } from 'lucide-react';
import { format } from 'date-fns';
import { toast } from 'sonner';
import { PaginationBar } from '@/components/share/PaginationBar';
import { PageHeader } from '@/components/dashboard/page-header';
import { SearchInput } from '@/components/dashboard/search-input';
import { StatusBadge } from '@/components/dashboard/status-badge';
import { EmptyState } from '@/components/dashboard/empty-state';
import { PhotoGalleryDialog } from '@/components/dashboard/photo-gallery-dialog';
import { DataCard, DataCardFooter, TableEmptyRow, TableRowsSkeleton } from '@/components/dashboard/data-card';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';

export default function MyDonationsPage() {
  const [page, setPage] = useState(1);
  const [limit] = useState(10);
  const [searchInput, setSearchInput] = useState('');
  const [search, setSearch] = useState('');

  useEffect(() => {
    const t = setTimeout(() => {
      setSearch(searchInput);
      setPage(1);
    }, 300);
    return () => clearTimeout(t);
  }, [searchInput]);

  const { data, isLoading, refetch } = useGetMyDonationsQuery({ page, limit, search });
  const donations = data?.data || [];
  const meta = data?.meta;
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [deleteMyDonations] = useDeleteItemDonationMutation(undefined)
  const [selectedPhotos, setSelectedPhotos] = useState<string[] | null>(null);
  const [isPhotoModalOpen, setIsPhotoModalOpen] = useState(false);

  const openPhotoGallery = (photos: string[]) => {
    setSelectedPhotos(photos);
    setIsPhotoModalOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this donation?')) return;
    setDeletingId(id);
    try{
      const response = await deleteMyDonations(id).unwrap()
      if(response.success){
        toast.success(response.message)
      }
    }catch(error){
      console.log(error)
    } finally {
      setDeletingId(null)
    }
  };

  return (
    <TooltipProvider>
      <div className="space-y-6">
        <PageHeader
          title="My Item Donations"
          description="Items you've offered to campaigns and their pickup status."
          icon={HandHeart}
          badge={meta ? `${meta.total} total` : undefined}
          actions={
            <div className="flex items-center gap-2">
              <SearchInput
                value={searchInput}
                onChange={setSearchInput}
                placeholder="Search my donations…"
              />
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button variant="outline" size="icon" onClick={() => refetch()} aria-label="Refresh list" className="size-10 shrink-0">
                    <RefreshCw className="size-4" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>Refresh list</TooltipContent>
              </Tooltip>
            </div>
          }
        />

        <DataCard>
          <Table className="min-w-[900px]">
            <TableHeader>
              <TableRow>
                <TableHead>Item</TableHead>
                <TableHead>Quantity</TableHead>
                <TableHead>Photos</TableHead>
                <TableHead>Preferred Date & Time</TableHead>
                <TableHead>Campaign</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-center">Actions</TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {isLoading ? (
                <TableRowsSkeleton columns={7} />
              ) : !donations.length ? (
                <TableEmptyRow colSpan={7}>
                  <EmptyState
                    icon={Package}
                    title="No donations"
                    description={search ? `No matches for "${search}".` : "Your donations will appear here once you contribute."}
                    action={
                      !search && (
                        <Button asChild variant="outline" size="sm">
                          <Link href="/campaigns">Browse campaigns</Link>
                        </Button>
                      )
                    }
                  />
                </TableEmptyRow>
              ) : (
                donations.map((item: any) => {
                  const photos = item.photos || [];
                  const hasPhotos = photos.length > 0;

                  return (
                    <TableRow key={item.id}>
                      {/* Item */}
                      <TableCell>
                        <p className="font-medium text-foreground">
                          {item.itemName || '—'}
                        </p>
                        {item.condition && (
                          <p className="mt-0.5 text-xs text-muted-foreground">Condition: {item.condition}</p>
                        )}
                      </TableCell>

                      {/* Quantity */}
                      <TableCell className="tabular-nums">{item.quantity || 1}</TableCell>

                      {/* Photos */}
                      <TableCell>
                        {hasPhotos ? (
                          <button
                            type="button"
                            className="relative size-12 overflow-hidden rounded-lg ring-1 ring-border transition-all hover:ring-2 hover:ring-primary"
                            onClick={() => openPhotoGallery(photos)}
                            aria-label="View photos"
                          >
                            <img
                              src={photos[0]}
                              alt="Donation item"
                              className="h-full w-full object-cover"
                            />
                            {photos.length > 1 && (
                              <span className="absolute bottom-0 right-0 rounded-tl-md bg-black/60 px-1.5 py-0.5 text-[10px] font-medium text-white">
                                +{photos.length}
                              </span>
                            )}
                          </button>
                        ) : (
                          <div className="flex items-center gap-1 text-muted-foreground/60">
                            <ImageIcon className="size-4" />
                            <span className="text-sm">—</span>
                          </div>
                        )}
                      </TableCell>

                      {/* Preferred Date & Time */}
                      <TableCell>
                        <p className="text-sm text-foreground">
                          {item.preferredDate ? format(new Date(item.preferredDate), 'PPP') : '—'}
                        </p>
                        <p className="text-xs text-muted-foreground">{item.preferredTime}</p>
                      </TableCell>

                      {/* Campaign */}
                      <TableCell>
                        <p className="max-w-[14rem] truncate font-medium text-foreground">
                          {item.campaign?.title || 'General Donation'}
                        </p>
                        <p className="mt-0.5 text-xs capitalize text-muted-foreground">
                          {item.campaign?.category}
                        </p>
                      </TableCell>

                      {/* Status */}
                      <TableCell>
                        <StatusBadge status={item.status} />
                      </TableCell>

                      {/* Actions: Delete Button */}
                      <TableCell className="text-center">
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <Button
                              size="icon-sm"
                              variant="ghost"
                              onClick={() => handleDelete(item.id)}
                              disabled={deletingId === item.id}
                              aria-label="Delete donation"
                              className="text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
                            >
                              {deletingId === item.id ? (
                                <RefreshCw className="size-4 animate-spin" />
                              ) : (
                                <Trash2 className="size-4" />
                              )}
                            </Button>
                          </TooltipTrigger>
                          <TooltipContent>Delete donation</TooltipContent>
                        </Tooltip>
                      </TableCell>
                    </TableRow>
                  );
                })
              )}
            </TableBody>
          </Table>

          {meta && (
            <DataCardFooter>
              <PaginationBar
                page={meta.page}
                totalPages={meta.totalPages}
                total={meta.total}
                limit={meta.limit}
                onPageChange={setPage}
              />
            </DataCardFooter>
          )}
        </DataCard>
      </div>

      {/* Photo Gallery Modal */}
      <PhotoGalleryDialog
        photos={selectedPhotos}
        open={isPhotoModalOpen}
        onOpenChange={setIsPhotoModalOpen}
      />
    </TooltipProvider>
  );
}
