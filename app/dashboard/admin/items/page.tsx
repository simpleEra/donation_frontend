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
import { useGetItemDonationsQuery, useUpdateItemDonationMutation } from '@/lib/reudx/fetchers/itemDonation.tsx/itemDonationApi';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Trash2, RefreshCw, Package, User, Image as ImageIcon } from 'lucide-react';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { toast } from 'sonner';
import { PaginationBar } from '@/components/share/PaginationBar';
import { PageHeader } from '@/components/dashboard/page-header';
import { SearchInput } from '@/components/dashboard/search-input';
import { StatusBadge } from '@/components/dashboard/status-badge';
import { EmptyState } from '@/components/dashboard/empty-state';
import { PhotoGalleryDialog } from '@/components/dashboard/photo-gallery-dialog';
import { DataCard, DataCardFooter, TableEmptyRow, TableRowsSkeleton } from '@/components/dashboard/data-card';

export default function ItemDonationTable() {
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

  const { data, isLoading, refetch } = useGetItemDonationsQuery({ page, limit, search });
  const items = data?.data || [];
  const meta = data?.meta;
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [selectedPhotos, setSelectedPhotos] = useState<string[] | null>(null);
  const [isPhotoModalOpen, setIsPhotoModalOpen] = useState(false);
  const [statusUpdate]= useUpdateItemDonationMutation()

  const handleStatusChange = async (id: string, status: string) => {
  setUpdatingId(id);
  try {
    const res = await statusUpdate({
      id,
      data: { status }, 
    }).unwrap();

    console.log(res);
    refetch();
  } catch (err) {
    console.error(err);
    toast.error("Failed to update status");
  } finally {
    setUpdatingId(null);
  }
};

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this donation?')) return;
    setDeletingId(id);
    try {
      const res = await fetch(`/api/item-donation/${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('Failed to delete');
      toast.success('Donation deleted');
      refetch();
    } catch (err) {
      console.error(err);
      toast.error('Failed to delete donation');
    } finally {
      setDeletingId(null);
    }
  };

  const openPhotoGallery = (photos: string[]) => {
    setSelectedPhotos(photos);
    setIsPhotoModalOpen(true);
  };

  return (
    <TooltipProvider>
      <div className="space-y-6">
        <PageHeader
          title="Item Donations"
          description="Review donated items, update pickup status and manage records."
          icon={Package}
          badge={meta ? `${meta.total} total` : undefined}
          actions={
            <div className="flex items-center gap-2">
              <SearchInput
                value={searchInput}
                onChange={setSearchInput}
                placeholder="Search items, donor, campaign…"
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
          <Table className="min-w-[1000px]">
            <TableHeader>
              <TableRow>
                <TableHead>Donor</TableHead>
                <TableHead>Item</TableHead>
                <TableHead>Qty</TableHead>
                <TableHead>Photos</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Campaign</TableHead>
                <TableHead className="text-center">Actions</TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {isLoading ? (
                <TableRowsSkeleton columns={7} />
              ) : !items.length ? (
                <TableEmptyRow colSpan={7}>
                  <EmptyState
                    icon={Package}
                    title="No item donations"
                    description={search ? `No matches for "${search}".` : "When donors contribute items, they will appear here."}
                  />
                </TableEmptyRow>
              ) : (
                items.map((item: any) => {
                  const photos = item.photos || [];
                  const hasPhotos = photos.length > 0;

                  return (
                    <TableRow key={item.id}>
                      {/* Donor column with image */}
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <div className="relative size-10 shrink-0 overflow-hidden rounded-full bg-primary/10 ring-1 ring-primary/10">
                            {item.donor?.avatar ? (
                              <img
                                src={item.donor.avatar}
                                alt={item.donor?.name || 'Donor avatar'}
                                className="h-full w-full object-cover"
                              />
                            ) : (
                              <div className="flex h-full w-full items-center justify-center">
                                <User className="size-[18px] text-primary" />
                              </div>
                            )}
                          </div>
                          <div className="min-w-0">
                            <p className="font-medium text-foreground">
                              {item.donor?.name || 'Anonymous'}
                            </p>
                            {item.contactName && item.contactName !== item.donor?.name && (
                              <p className="text-xs text-muted-foreground">Contact: {item.contactName}</p>
                            )}
                            {item.donor?.email && (
                              <p className="hidden text-xs text-muted-foreground sm:block">{item.donor.email}</p>
                            )}
                          </div>
                        </div>
                      </TableCell>

                      {/* Item */}
                      <TableCell className="font-medium capitalize text-foreground">
                        {item.itemName || '—'}
                      </TableCell>

                      {/* Quantity */}
                      <TableCell className="tabular-nums">{item.quantity || 1}</TableCell>

                      {/* Photos column - show first photo as thumbnail, click to open gallery */}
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

                      {/* Status badge only */}
                      <TableCell>
                        <StatusBadge status={item.status} />
                      </TableCell>

                      {/* Campaign */}
                      <TableCell>
                        <p className="max-w-[14rem] truncate font-medium text-foreground">
                          {item.campaign?.title || '—'}
                        </p>
                        <p className="mt-0.5 text-xs capitalize text-muted-foreground">
                          {item.campaign?.category}
                        </p>
                      </TableCell>

                      {/* Actions: Status Dropdown + Delete Button */}
                      <TableCell>
                        <div className="flex items-center justify-center gap-2">
                          <Select
                            defaultValue={item.status}
                            onValueChange={(value) => handleStatusChange(item.id, value)}
                            disabled={updatingId === item.id}
                          >
                            <SelectTrigger size="sm" className="w-[130px] text-xs">
                              <SelectValue placeholder="Change status" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="pending">Pending</SelectItem>
                              <SelectItem value="assigned">Assigned</SelectItem>
                              <SelectItem value="picked_up">Picked Up</SelectItem>
                              <SelectItem value="delivered">Delivered</SelectItem>
                              <SelectItem value="cancelled">Cancelled</SelectItem>
                            </SelectContent>
                          </Select>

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
                        </div>
                        {updatingId === item.id && (
                          <div className="mt-1 h-0.5 w-full overflow-hidden rounded-full bg-primary/20">
                            <div className="h-full w-1/2 animate-pulse rounded-full bg-primary" />
                          </div>
                        )}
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
