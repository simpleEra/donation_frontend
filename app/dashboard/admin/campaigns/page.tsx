"use client";

import { useEffect, useState } from "react";
import { CampaignFormModal } from "@/components/CampaignFormModal";
import { Button } from "@/components/ui/button";
import { CheckCircle, Megaphone, Pencil, Plus, Trash2 } from "lucide-react";
import { PageHeader } from "@/components/dashboard/page-header";
import { SearchInput } from "@/components/dashboard/search-input";
import { StatusBadge } from "@/components/dashboard/status-badge";
import { EmptyState } from "@/components/dashboard/empty-state";
import { DataCard, DataCardFooter, TableEmptyRow, TableRowsSkeleton } from "@/components/dashboard/data-card";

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
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import {
  useGetCampaignsQuery,
  useCreateCampaignMutation,
  useDeleteCampaignMutation,
  useUpdateCampaignMutation,
} from "@/lib/reudx/fetchers/campain/campainApi";

import { CampaignFormData } from "@/components/form/CampaignForm";
import { CompleteCampaignForm } from "@/components/form/CompleteCampaignForm";
import { PaginationBar } from "@/components/share/PaginationBar";

export default function Page() {
  const [open, setOpen] = useState(false);
  const [editData, setEditData] = useState<CampaignFormData | null>(null);
  const [completing, setCompleting] = useState<any | null>(null);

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

  const { data, isLoading, refetch } = useGetCampaignsQuery({ page, limit, search });

  const [createCampaign, { isLoading: createLoading }] =
    useCreateCampaignMutation();

  const [updateCampaign, { isLoading: updateLoading }] =
    useUpdateCampaignMutation();

  const [deleteCampaign, { isLoading: deleteLoading }] =
    useDeleteCampaignMutation();

  const campaigns = data?.data || [];
  const meta = data?.meta;

  const emptyCampaign: CampaignFormData = {
    id: "",
    title: "",
    slug: "",
    description: "",
    story: "",
    category: "",
    goalAmount: 0,
    collectedAmount: 0,
    image: "",
    icons: [],
    featured: false,
    endDate: "",
    tags: [],
    acceptedItems: [],
    translations: [],
  };

  const handleCreate = () => {
    setEditData(null);
    setOpen(true);
  };

  const handleEdit = (item: any) => {
    setEditData({
      id: item.id,
      title: item.title || "",
      slug: item.slug || "",
      description: item.description || "",
      story: item.story || "",
      category: item.category || "",
      goalAmount: item.goalAmount || 0,
      collectedAmount: item.collectedAmount || 0,
      image: item.image || "",
      icons: item.icons || [],
      featured: item.featured || false,
      endDate: item.endDate?.slice(0, 10) || "",
      tags: item.tags || [],
      acceptedItems: item.acceptedItems || [],
      translations: item.translations || [],
    });

    setOpen(true);
  };

  const handleDelete = async (id: string) => {
    const confirmDelete = confirm("Delete this campaign?");
    if (!confirmDelete) return;

    try {
      await deleteCampaign(id).unwrap();
      refetch();
    } catch (error) {
      alert("Delete failed");
    }
  };

  const handleSubmit = async (
    formData: CampaignFormData,
    file: File | null,
    iconFiles: File[]
  ) => {
    try {
      const payload = new FormData();

      const data = {
        title: formData.title,
        slug: formData.slug,
        description: formData.description,
        story: formData.story,
        category: formData.category,
        goalAmount: Number(formData.goalAmount),
        endDate: formData.endDate,
        featured: formData.featured,
        tags: formData.tags,
        acceptedItems: formData.acceptedItems,
        translations: formData.translations || [],
        existingIcons: formData.icons || [],
      };

      payload.append("data", JSON.stringify(data));

      if (file) {
        payload.append("image", file);
      }

      iconFiles.forEach((f) => payload.append("icons", f));

      if (formData.id) {
        await updateCampaign({
          id: formData.id,
          data: payload,
        }).unwrap();
      } else {
        await createCampaign(payload).unwrap();
      }

      setOpen(false);
      setEditData(null);
      refetch();
    } catch (error) {
      console.log(error);
      alert("Save failed");
    }
  };

  const saving = createLoading || updateLoading;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Campaign List"
        description="Create, edit and close out fundraising campaigns."
        icon={Megaphone}
        badge={meta ? `${meta.total} total` : undefined}
        actions={
          <>
            <SearchInput
              value={searchInput}
              onChange={setSearchInput}
              placeholder="Search campaigns…"
            />
            <Button onClick={handleCreate} className="shrink-0">
              <Plus className="size-4" />
              Create Campaign
            </Button>
          </>
        }
      />

      <CampaignFormModal
        open={open}
        onOpenChange={setOpen}
        initialData={editData || emptyCampaign}
        onSubmit={handleSubmit}
        isLoading={saving}
        onCancel={() => {
          setOpen(false);
          setEditData(null);
        }}
      />

      <DataCard>
        <Table className="min-w-[860px]">
          <TableHeader>
            <TableRow>
              <TableHead>Campaign</TableHead>
              <TableHead className="text-right">Goal</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>End Date</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {isLoading ? (
              <TableRowsSkeleton columns={5} />
            ) : campaigns.length > 0 ? (
              campaigns.map((item: any) => (
                <TableRow key={item.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="size-12 shrink-0 rounded-lg object-cover ring-1 ring-border"
                      />
                      <span className="max-w-[18rem] truncate font-medium text-foreground">
                        {item.title}
                      </span>
                    </div>
                  </TableCell>

                  <TableCell className="text-right font-semibold tabular-nums">
                    {typeof item.goalAmount === "number" ? item.goalAmount.toLocaleString() : item.goalAmount}
                  </TableCell>

                  <TableCell>
                    <StatusBadge status={item.status} />
                  </TableCell>

                  <TableCell className="text-muted-foreground">
                    {new Date(item.endDate).toLocaleDateString()}
                  </TableCell>

                  <TableCell>
                    <div className="flex items-center justify-end gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleEdit(item)}
                      >
                        <Pencil className="size-3.5" />
                        Edit
                      </Button>

                      {item.status !== "completed" && (
                        <Button
                          size="sm"
                          variant="outline"
                          className="border-emerald-200 text-emerald-700 hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-800"
                          onClick={() => setCompleting(item)}
                        >
                          <CheckCircle className="size-3.5" />
                          Complete
                        </Button>
                      )}

                      <Button
                        size="sm"
                        variant="ghost"
                        className="text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
                        disabled={deleteLoading}
                        onClick={() => handleDelete(item.id)}
                      >
                        <Trash2 className="size-3.5" />
                        Delete
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableEmptyRow colSpan={5}>
                <EmptyState
                  icon={Megaphone}
                  title="No Campaign Found"
                  description={search ? `No matches for "${search}".` : "Create your first campaign to start raising support."}
                  action={
                    !search && (
                      <Button size="sm" onClick={handleCreate}>
                        <Plus className="size-4" />
                        Create Campaign
                      </Button>
                    )
                  }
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

      <Dialog open={!!completing} onOpenChange={(o) => !o && setCompleting(null)}>
        <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-3xl">
          <DialogHeader>
            <DialogTitle>Mark Campaign as Successful</DialogTitle>
            <DialogDescription>
              {completing?.title}
            </DialogDescription>
          </DialogHeader>
          {completing && (
            <CompleteCampaignForm
              campaignId={completing.id}
              initialSuccessStory={completing.successStory || ""}
              initialSuccessImages={completing.successImages || []}
              initialTranslations={(completing.translations || []).map((t: any) => ({
                lang: t.lang,
                successStory: t.successStory,
              }))}
              onSuccess={() => {
                setCompleting(null);
                refetch();
              }}
            />
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}