"use client";

import { useEffect, useState } from "react";
import { useGetDonationsQuery } from "@/lib/reudx/fetchers/donation/donationApi";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { AlertCircle, TrendingUp } from "lucide-react";
import { PaginationBar } from "@/components/share/PaginationBar";
import { PageHeader } from "@/components/dashboard/page-header";
import { SearchInput } from "@/components/dashboard/search-input";
import { StatusBadge } from "@/components/dashboard/status-badge";
import { EmptyState } from "@/components/dashboard/empty-state";
import { DataCard, DataCardFooter, TableEmptyRow, TableRowsSkeleton } from "@/components/dashboard/data-card";

function Page() {
  const [page, setPage] = useState(1);
  const [limit] = useState(10);
  const [searchInput, setSearchInput] = useState("");
  const [search, setSearch] = useState("");

  useEffect(() => {
    const t = setTimeout(() => {
      setSearch(searchInput);
      setPage(1);
    }, 300);
    return () => clearTimeout(t);
  }, [searchInput]);

  const { data, isLoading, isError } = useGetDonationsQuery({ page, limit, search });

  if (isError) {
    return (
      <DataCard>
        <EmptyState
          icon={AlertCircle}
          title="Something went wrong"
          description="We couldn't load donations. Please refresh the page and try again."
        />
      </DataCard>
    );
  }

  const donations = data?.data || [];
  const meta = data?.meta;

  return (
    <div className="space-y-6">
      <PageHeader
        title="All Donations"
        description="Every money donation received across campaigns."
        icon={TrendingUp}
        badge={meta ? `${meta.total} total` : undefined}
        actions={
          <SearchInput
            value={searchInput}
            onChange={setSearchInput}
            placeholder="Search donor, email, transaction…"
          />
        }
      />

      <DataCard>
        <Table className="min-w-[900px]">
          <TableHeader>
            <TableRow>
              <TableHead className="w-12">#</TableHead>
              <TableHead>Campaign</TableHead>
              <TableHead>Donor</TableHead>
              <TableHead className="text-right">Amount</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Date</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {isLoading ? (
              <TableRowsSkeleton columns={6} />
            ) : donations.length > 0 ? (
              donations.map((item: any, index: number) => (
                <TableRow key={item.id}>
                  <TableCell className="text-muted-foreground tabular-nums">
                    {(page - 1) * limit + index + 1}
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <img
                        src={item.campaign?.image || "/placeholder.jpg"}
                        alt="campaign"
                        className="size-10 shrink-0 rounded-lg object-cover ring-1 ring-border"
                      />
                      <span className="max-w-[16rem] truncate font-medium text-foreground">
                        {item.campaign?.title || "—"}
                      </span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <p className="font-medium text-foreground">{item.donorName || "Anonymous"}</p>
                    <p className="text-xs text-muted-foreground">{item.donorEmail}</p>
                  </TableCell>
                  <TableCell className="text-right font-semibold tabular-nums">
                    {typeof item.amount === "number" ? item.amount.toLocaleString() : item.amount}
                  </TableCell>
                  <TableCell>
                    <StatusBadge status={item.status} />
                  </TableCell>
                  <TableCell className="text-muted-foreground">
                    {new Date(item.createdAt).toLocaleDateString()}
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableEmptyRow colSpan={6}>
                <EmptyState
                  icon={TrendingUp}
                  title="No donations found"
                  description={search ? `No matches for "${search}".` : "Money donations will appear here."}
                />
              </TableEmptyRow>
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
  );
}

export default Page;
