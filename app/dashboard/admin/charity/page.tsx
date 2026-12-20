"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Building2, Loader2, Pencil, Trash2, Plus } from "lucide-react";
import { PageHeader } from "@/components/dashboard/page-header";
import { SearchInput } from "@/components/dashboard/search-input";
import { StatusBadge } from "@/components/dashboard/status-badge";
import { EmptyState } from "@/components/dashboard/empty-state";
import { ConfirmDialog } from "@/components/dashboard/confirm-dialog";
import { DataCard, DataCardFooter } from "@/components/dashboard/data-card";

import {
  useCreateCharityMutation,
  useGetCharitiesQuery,
  useUpdateCharityMutation,
  useDeleteCharityMutation,
} from "@/lib/reudx/fetchers/charity/charityApi";

import CharityForm, { type CharityFormData } from "@/components/form/charityCreateForm";
import { SUPPORTED_LANGS, DEFAULT_LANG, type Lang } from "@/lib/i18n/config";
import { PaginationBar } from "@/components/share/PaginationBar";

export default function CharityManagement() {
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

  const { data, isLoading, refetch } = useGetCharitiesQuery({ page, limit, search });
  const [createCharity, { isLoading: isCreating }] = useCreateCharityMutation();
  const [updateCharity, { isLoading: isUpdating }] = useUpdateCharityMutation();
  const [deleteCharity, { isLoading: isDeleting }] = useDeleteCharityMutation();

  const charities = data?.data || [];
  const meta = data?.meta;

  const [open, setOpen] = useState(false);
  const [editData, setEditData] = useState<CharityFormData | undefined>(undefined);
  const [deleteTargetId, setDeleteTargetId] = useState<string | null>(null);

  const saving = isCreating || isUpdating;

  const handleCreate = () => {
    setEditData(undefined);
    setOpen(true);
  };

  const handleEdit = (item: any) => {
    setEditData({
      id: item.id,
      name: item.name || "",
      description: item.description || "",
      mission: item.mission || "",
      website: item.website || "",
      email: item.email || "",
      phone: item.phone || "",
      address: item.address || "",
      logo: item.logo || "",
      banner: item.banner || "",
      translations: item.translations || [],
    });
    setOpen(true);
  };

  const handleSubmit = async (
    formData: CharityFormData,
    logoFile: File | null,
    bannerFile: File | null
  ) => {
    try {
      const fd = new FormData();
      const { id, logo, banner, ...rest } = formData;
      fd.append("data", JSON.stringify(rest));
      if (logoFile) fd.append("logo", logoFile);
      if (bannerFile) fd.append("banner", bannerFile);

      if (id) {
        await updateCharity({ id, data: fd }).unwrap();
      } else {
        await createCharity(fd).unwrap();
      }

      setOpen(false);
      setEditData(undefined);
      refetch();
    } catch (err) {
      console.error(err);
      alert("Save failed");
    }
  };

  const handleDelete = async () => {
    if (!deleteTargetId) return;
    try {
      await deleteCharity(deleteTargetId).unwrap();
      setDeleteTargetId(null);
      refetch();
    } catch (err) {
      alert("Delete failed");
    }
  };

  if (isLoading) {
    return (
      <div className="flex h-96 items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Charity Management"
        description="Create and manage charities. Each charity can be filled in multiple languages."
        icon={Building2}
        badge={meta ? `${meta.total} total` : undefined}
        actions={
          <>
            <SearchInput
              value={searchInput}
              onChange={setSearchInput}
              placeholder="Search charities…"
            />
            <Button className="shrink-0" onClick={handleCreate}>
              <Plus className="size-4" />
              Create Charity
            </Button>
          </>
        }
      />

      <DataCard>
        {charities.length === 0 ? (
          <EmptyState
            icon={Building2}
            title="No charities found"
            description={search ? `No matches for "${search}".` : "Add a charity so donors can discover and contact it."}
            action={
              <Button variant="outline" onClick={handleCreate}>
                <Plus className="size-4" />
                Create your first charity
              </Button>
            }
          />
        ) : (
          <Table className="min-w-[720px]">
            <TableHeader>
              <TableRow>
                <TableHead>Charity</TableHead>
                <TableHead className="w-[140px]">Languages</TableHead>
                <TableHead className="w-[120px]">Verified</TableHead>
                <TableHead className="w-[120px] text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {charities.map((c: any) => (
                <TableRow key={c.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <div className="relative size-10 shrink-0 overflow-hidden rounded-lg bg-muted ring-1 ring-border">
                        {c.logo && (
                          <Image src={c.logo} alt={c.name} fill sizes="64px" className="object-cover" />
                        )}
                      </div>
                      <div className="min-w-0">
                        <p className="max-w-[18rem] truncate font-medium text-foreground">{c.name}</p>
                        <p className="max-w-[18rem] truncate text-xs text-muted-foreground">{c.email}</p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex flex-wrap gap-1">
                      {SUPPORTED_LANGS.map((lang: Lang) => {
                        const has =
                          lang === DEFAULT_LANG ||
                          !!c.translations?.some((t: any) => t.lang === lang);
                        return (
                          <Badge
                            key={lang}
                            variant={has ? "default" : "outline"}
                            className="px-1.5 py-0 text-[10px]"
                          >
                            {lang.toUpperCase()}
                          </Badge>
                        );
                      })}
                    </div>
                  </TableCell>
                  <TableCell>
                    {c.verified ? (
                      <StatusBadge status="verified" label="Yes" tone="emerald" />
                    ) : (
                      <StatusBadge status="unverified" label="No" tone="slate" />
                    )}
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button
                        variant="outline"
                        size="icon-sm"
                        onClick={() => handleEdit(c)}
                        aria-label="Edit charity"
                      >
                        <Pencil className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon-sm"
                        onClick={() => setDeleteTargetId(c.id)}
                        disabled={isDeleting}
                        aria-label="Delete charity"
                        className="text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}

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

      <CharityForm
        open={open}
        onClose={() => {
          setOpen(false);
          setEditData(undefined);
        }}
        onSubmit={handleSubmit}
        initialData={editData}
        isLoading={saving}
      />

      <ConfirmDialog
        open={!!deleteTargetId}
        onOpenChange={(o) => !o && setDeleteTargetId(null)}
        title="Delete this charity?"
        loading={isDeleting}
        onConfirm={handleDelete}
      />
    </div>
  );
}
