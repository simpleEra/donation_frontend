"use client";

import { useEffect, useState } from "react";
import {
  useGetInquiriesQuery,
  useUpdateInquiryStatusMutation,
  useDeleteInquiryMutation,
} from "@/lib/reudx/fetchers/charityInquiry/charityInquiryApi";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Eye, Inbox, Mail, Trash2 } from "lucide-react";
import { PageHeader } from "@/components/dashboard/page-header";
import { SearchInput } from "@/components/dashboard/search-input";
import { StatusBadge } from "@/components/dashboard/status-badge";
import { EmptyState } from "@/components/dashboard/empty-state";
import { ConfirmDialog } from "@/components/dashboard/confirm-dialog";
import { DataCard, DataCardFooter, TableEmptyRow, TableRowsSkeleton } from "@/components/dashboard/data-card";
import { PaginationBar } from "@/components/share/PaginationBar";

type Inquiry = {
  id: string;
  name: string;
  email: string;
  phone?: string | null;
  subject: string;
  message: string;
  status: string;
  createdAt: string;
  charity?: { id: string; name: string; logo: string };
};

export default function InquiriesPage() {
  const [page, setPage] = useState(1);
  const [limit] = useState(10);
  const [searchInput, setSearchInput] = useState("");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [selected, setSelected] = useState<Inquiry | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const { data, isLoading, isFetching } = useGetInquiriesQuery({
    page,
    limit,
    search,
    status: statusFilter !== "all" ? (statusFilter as any) : undefined,
  });

  const [updateStatus, { isLoading: isUpdating }] = useUpdateInquiryStatusMutation();
  const [deleteInquiry, { isLoading: isDeleting }] = useDeleteInquiryMutation();

  const inquiries: Inquiry[] = data?.data || [];
  const meta = data?.meta;

  // debounce search input → search
  useEffect(() => {
    const t = setTimeout(() => {
      setSearch(searchInput);
      setPage(1);
    }, 300);
    return () => clearTimeout(t);
  }, [searchInput]);

  // reset to page 1 when status filter changes
  useEffect(() => {
    setPage(1);
  }, [statusFilter]);

  const handleStatusChange = async (id: string, status: string) => {
    try {
      await updateStatus({ id, status }).unwrap();
    } catch {
      alert("Failed to update status");
    }
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    try {
      await deleteInquiry(deleteId).unwrap();
      setDeleteId(null);
    } catch {
      alert("Failed to delete");
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Charity Inquiries"
        description="Messages submitted by users from charity pages."
        icon={Inbox}
        badge={meta ? `${meta.total} total` : undefined}
        actions={
          <>
            <SearchInput
              value={searchInput}
              onChange={setSearchInput}
              placeholder="Search by name, email, subject…"
            />
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full sm:w-44" aria-label="Filter by status">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All statuses</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="responded">Responded</SelectItem>
                <SelectItem value="resolved">Resolved</SelectItem>
                <SelectItem value="archived">Archived</SelectItem>
              </SelectContent>
            </Select>
          </>
        }
      />

      <DataCard className={isFetching && !isLoading ? "opacity-80 transition-opacity" : "transition-opacity"}>
        <Table className="min-w-[860px]">
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Charity</TableHead>
              <TableHead>Subject</TableHead>
              <TableHead className="w-[160px]">Status</TableHead>
              <TableHead className="w-[130px]">Received</TableHead>
              <TableHead className="w-[110px] text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              <TableRowsSkeleton columns={6} />
            ) : inquiries.length === 0 ? (
              <TableEmptyRow colSpan={6}>
                <EmptyState
                  icon={Inbox}
                  title="No inquiries found."
                  description={search || statusFilter !== "all" ? "Try a different search or status filter." : "Messages sent from charity pages will appear here."}
                />
              </TableEmptyRow>
            ) : (
              inquiries.map((inq) => (
                <TableRow key={inq.id}>
                  <TableCell>
                    <p className="font-medium text-foreground">{inq.name}</p>
                    <p className="text-xs text-muted-foreground">{inq.email}</p>
                  </TableCell>
                  <TableCell>
                    <p className="max-w-[12rem] truncate text-sm">{inq.charity?.name || "—"}</p>
                  </TableCell>
                  <TableCell>
                    <p className="max-w-xs truncate">{inq.subject}</p>
                  </TableCell>
                  <TableCell>
                    <Select
                      value={inq.status}
                      onValueChange={(v) => handleStatusChange(inq.id, v)}
                      disabled={isUpdating}
                    >
                      <SelectTrigger size="sm" className="w-36 border-transparent bg-transparent px-1.5 shadow-none hover:border-border hover:bg-background" aria-label="Change status">
                        <SelectValue>
                          <StatusBadge status={inq.status} />
                        </SelectValue>
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="pending">Pending</SelectItem>
                        <SelectItem value="responded">Responded</SelectItem>
                        <SelectItem value="resolved">Resolved</SelectItem>
                        <SelectItem value="archived">Archived</SelectItem>
                      </SelectContent>
                    </Select>
                  </TableCell>
                  <TableCell className="text-sm text-muted-foreground">
                    {new Date(inq.createdAt).toLocaleDateString()}
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button
                        variant="outline"
                        size="icon-sm"
                        onClick={() => setSelected(inq)}
                        aria-label="View inquiry"
                      >
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon-sm"
                        className="text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
                        onClick={() => setDeleteId(inq.id)}
                        disabled={isDeleting}
                        aria-label="Delete inquiry"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))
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

      {/* View modal */}
      <Dialog open={!!selected} onOpenChange={(open) => !open && setSelected(null)}>
        <DialogContent className="sm:max-w-xl">
          <DialogHeader>
            <DialogTitle>Inquiry from {selected?.name}</DialogTitle>
          </DialogHeader>
          {selected && (
            <div className="space-y-4 text-sm">
              <div className="grid gap-4 rounded-xl bg-muted/50 p-4 sm:grid-cols-2">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">From</p>
                  <p className="mt-1 font-medium text-foreground">{selected.name}</p>
                  <a href={`mailto:${selected.email}`} className="break-all text-primary hover:underline">
                    {selected.email}
                  </a>
                  {selected.phone && <p className="text-muted-foreground">{selected.phone}</p>}
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Charity</p>
                  <p className="mt-1 text-foreground">{selected.charity?.name || "—"}</p>
                  <p className="mt-3 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Received</p>
                  <p className="mt-1 text-foreground">{new Date(selected.createdAt).toLocaleString()}</p>
                </div>
              </div>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Subject</p>
                <p className="mt-1 font-medium text-foreground">{selected.subject}</p>
              </div>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Message</p>
                <p className="mt-1 whitespace-pre-wrap leading-relaxed text-foreground/90">{selected.message}</p>
              </div>
              <div className="flex justify-end pt-1">
                <Button asChild size="sm">
                  <a href={`mailto:${selected.email}?subject=${encodeURIComponent(`Re: ${selected.subject}`)}`}>
                    <Mail className="size-4" />
                    Reply by email
                  </a>
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Delete confirm */}
      <ConfirmDialog
        open={!!deleteId}
        onOpenChange={(o) => !o && setDeleteId(null)}
        title="Delete this inquiry?"
        loading={isDeleting}
        onConfirm={handleDelete}
      />
    </div>
  );
}
