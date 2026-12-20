"use client";

import { useEffect, useState } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Input } from "@/components/ui/input";
import { PaginationBar } from "@/components/share/PaginationBar";
import { useGetCharitiesQuery } from "@/lib/reudx/fetchers/charity/charityApi";
import { Search } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { PageHero } from "@/components/PageHero";
import { CharityCard, type CharityCardData } from "@/components/CharityCard";

export default function CharitiesPage() {
  const [page, setPage] = useState(1);
  const [limit] = useState(9);
  const [searchInput, setSearchInput] = useState("");
  const [search, setSearch] = useState("");

  useEffect(() => {
    const t = setTimeout(() => {
      setSearch(searchInput);
      setPage(1);
    }, 300);
    return () => clearTimeout(t);
  }, [searchInput]);

  const { data, isLoading } = useGetCharitiesQuery({ page, limit, search });
  const charities = (data?.data || []).filter((c: any) => c.active);
  const meta = data?.meta;

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1 bg-gradient-to-b from-muted/30 to-white">
        <PageHero
          align="center"
          title="Making a Difference Together"
          subtitle="Discover and support verified charities working tirelessly to create positive change in communities worldwide."
        >
          {/* Search */}
          <div className="relative">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search charities..."
              aria-label="Search charities"
              className="h-12 rounded-full border-border/80 bg-white pl-11 shadow-sm"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
            />
          </div>
        </PageHero>

        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          {/* Grid */}
          {isLoading ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="overflow-hidden rounded-2xl border border-border/70 bg-card">
                  <Skeleton className="h-52 w-full rounded-none" />
                  <div className="space-y-3 p-5 pt-10">
                    <Skeleton className="h-5 w-2/3" />
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-4/5" />
                    <Skeleton className="mt-4 h-10 w-full" />
                  </div>
                </div>
              ))}
            </div>
          ) : charities.length === 0 ? (
            <div className="mx-auto max-w-md rounded-2xl border border-dashed border-border bg-white px-6 py-16 text-center">
              <div className="mx-auto mb-4 flex size-14 items-center justify-center rounded-2xl bg-muted text-muted-foreground">
                <Search className="size-6" />
              </div>
              <h2 className="text-lg font-semibold text-foreground">
                {search ? `No matches for "${search}"` : "No active charities at the moment"}
              </h2>
              <p className="mt-2 text-muted-foreground">Please check back later.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
              {charities.map((charity: CharityCardData) => (
                <CharityCard key={charity.id} charity={charity} />
              ))}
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
                  setPage(p);
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
              />
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
