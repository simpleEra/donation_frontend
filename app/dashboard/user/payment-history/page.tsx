"use client";

import { useEffect, useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import Link from "next/link";
import { Receipt } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/dashboard/page-header";
import { SearchInput } from "@/components/dashboard/search-input";
import { StatusBadge } from "@/components/dashboard/status-badge";
import { EmptyState } from "@/components/dashboard/empty-state";
import { DataCard, DataCardFooter, TableEmptyRow, TableRowsSkeleton } from "@/components/dashboard/data-card";
import { PaginationBar } from "@/components/share/PaginationBar";
import { useGetMyDonationsQuery } from "@/lib/reudx/fetchers/donation/donationApi";

export default function Page() {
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

  const { data, isLoading } = useGetMyDonationsQuery({ page, limit, search });

  const donations = data?.data || [];
  const meta = data?.meta;

  return (
    <div className="space-y-6">
      <PageHeader
        title="My Donations"
        description="A record of every money donation you've made."
        icon={Receipt}
        badge={meta ? `${meta.total} total` : undefined}
        actions={
          <SearchInput
            value={searchInput}
            onChange={setSearchInput}
            placeholder="Search by campaign or transaction…"
          />
        }
      />

      <DataCard>
        <Table className="min-w-[720px]">
          <TableHeader>
            <TableRow>
              <TableHead className="w-12">#</TableHead>
              <TableHead>Campaign</TableHead>
              <TableHead className="text-right">Amount</TableHead>
              <TableHead className="text-right">Payment</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Date</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {isLoading ? (
              <TableRowsSkeleton columns={6} />
            ) : donations.length === 0 ? (
              <TableEmptyRow colSpan={6}>
                <EmptyState
                  icon={Receipt}
                  title="No donations found"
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
              donations.map((item: any, index: number) => (
                <TableRow key={item.id}>
                  <TableCell className="text-muted-foreground tabular-nums">
                    {(page - 1) * limit + index + 1}
                  </TableCell>
                  <TableCell className="max-w-[18rem] truncate font-medium text-foreground">
                    {item?.campaign?.title || "—"}
                  </TableCell>
                  <TableCell className="text-right font-semibold tabular-nums">{item.amount}</TableCell>
                  <TableCell className="text-right tabular-nums text-muted-foreground">
                    {item?.payment?.amount ?? "—"}
                  </TableCell>
                  <TableCell>
                    <StatusBadge status={item.status} />
                  </TableCell>
                  <TableCell className="text-muted-foreground">
                    {new Date(item.createdAt).toLocaleDateString()}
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
    </div>
  );
}
