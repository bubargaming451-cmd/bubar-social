import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { useInternetIdentity } from "@/hooks/useInternetIdentity";
import {
  useCreatePoem,
  useCreateVlog,
  useDeletePoem,
  useDeleteVlog,
  useGetAllPoems,
  useGetAllVlogs,
  useIsAdmin,
  useUpdatePoem,
  useUpdateVlog,
} from "@/hooks/useQueries";
import { Loader2, LogIn, LogOut, Pencil, Plus, Trash2 } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import type { Poem, Vlog } from "../backend.d";

type VlogForm = { title: string; youtubeUrl: string; description: string };
type PoemForm = { title: string; content: string; category: string };

const emptyVlogForm: VlogForm = { title: "", youtubeUrl: "", description: "" };
const emptyPoemForm: PoemForm = { title: "", content: "", category: "" };
const SKELETON_IDS = [1, 2, 3];

function VlogDialog({
  open,
  onClose,
  initial,
  onSave,
  isPending,
}: {
  open: boolean;
  onClose: () => void;
  initial: VlogForm;
  onSave: (data: VlogForm) => void;
  isPending: boolean;
}) {
  const [form, setForm] = useState<VlogForm>(initial);
  const update =
    (k: keyof VlogForm) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((p) => ({ ...p, [k]: e.target.value }));

  const handleOpenChange = (o: boolean) => {
    if (!o) onClose();
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="bg-card border-border" data-ocid="vlog.dialog">
        <DialogHeader>
          <DialogTitle className="font-display">
            {initial.title ? "Edit Vlog" : "Add New Vlog"}
          </DialogTitle>
        </DialogHeader>
        <div className="space-y-4 py-2">
          <div className="space-y-1.5">
            <Label htmlFor="vlog-title" className="font-body">
              Title
            </Label>
            <Input
              id="vlog-title"
              value={form.title}
              onChange={update("title")}
              placeholder="My Amazing Vlog"
              data-ocid="vlog.input"
              className="bg-background border-input"
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="vlog-url" className="font-body">
              YouTube URL
            </Label>
            <Input
              id="vlog-url"
              value={form.youtubeUrl}
              onChange={update("youtubeUrl")}
              placeholder="https://youtube.com/watch?v=..."
              data-ocid="vlog.input"
              className="bg-background border-input"
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="vlog-desc" className="font-body">
              Description
            </Label>
            <Textarea
              id="vlog-desc"
              value={form.description}
              onChange={update("description")}
              placeholder="Describe your vlog..."
              rows={3}
              data-ocid="vlog.textarea"
              className="bg-background border-input resize-none"
            />
          </div>
        </div>
        <DialogFooter>
          <Button
            variant="outline"
            onClick={onClose}
            data-ocid="vlog.cancel_button"
          >
            Cancel
          </Button>
          <Button
            onClick={() => onSave(form)}
            disabled={
              isPending || !form.title.trim() || !form.youtubeUrl.trim()
            }
            data-ocid="vlog.save_button"
          >
            {isPending ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : null}
            {isPending ? "Saving..." : "Save"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function PoemDialog({
  open,
  onClose,
  initial,
  onSave,
  isPending,
}: {
  open: boolean;
  onClose: () => void;
  initial: PoemForm;
  onSave: (data: PoemForm) => void;
  isPending: boolean;
}) {
  const [form, setForm] = useState<PoemForm>(initial);
  const update =
    (k: keyof PoemForm) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((p) => ({ ...p, [k]: e.target.value }));

  return (
    <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="bg-card border-border" data-ocid="poem.dialog">
        <DialogHeader>
          <DialogTitle className="font-display">
            {initial.title ? "Edit Poem" : "Add New Poem"}
          </DialogTitle>
        </DialogHeader>
        <div className="space-y-4 py-2">
          <div className="space-y-1.5">
            <Label htmlFor="poem-title" className="font-body">
              Title
            </Label>
            <Input
              id="poem-title"
              value={form.title}
              onChange={update("title")}
              placeholder="Poem title"
              data-ocid="poem.input"
              className="bg-background border-input"
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="poem-category" className="font-body">
              Category (optional)
            </Label>
            <Input
              id="poem-category"
              value={form.category}
              onChange={update("category")}
              placeholder="e.g. Ghazal, Nazm, Free Verse"
              data-ocid="poem.input"
              className="bg-background border-input"
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="poem-content" className="font-body">
              Content
            </Label>
            <Textarea
              id="poem-content"
              value={form.content}
              onChange={update("content")}
              placeholder="Write your poem here..."
              rows={8}
              data-ocid="poem.textarea"
              className="bg-background border-input resize-none font-body"
            />
          </div>
        </div>
        <DialogFooter>
          <Button
            variant="outline"
            onClick={onClose}
            data-ocid="poem.cancel_button"
          >
            Cancel
          </Button>
          <Button
            onClick={() => onSave(form)}
            disabled={isPending || !form.title.trim() || !form.content.trim()}
            data-ocid="poem.save_button"
          >
            {isPending ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : null}
            {isPending ? "Saving..." : "Save"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export function AdminPage() {
  const { login, clear, loginStatus, identity, isInitializing } =
    useInternetIdentity();
  const { data: isAdmin, isLoading: checkingAdmin } = useIsAdmin();

  const { data: vlogs, isLoading: vlogsLoading } = useGetAllVlogs();
  const { data: poems, isLoading: poemsLoading } = useGetAllPoems();

  const createVlog = useCreateVlog();
  const updateVlog = useUpdateVlog();
  const deleteVlog = useDeleteVlog();
  const createPoem = useCreatePoem();
  const updatePoem = useUpdatePoem();
  const deletePoem = useDeletePoem();

  const [vlogDialog, setVlogDialog] = useState<{
    open: boolean;
    editing: Vlog | null;
  }>({ open: false, editing: null });

  const [poemDialog, setPoemDialog] = useState<{
    open: boolean;
    editing: Poem | null;
  }>({ open: false, editing: null });

  const [deleteConfirm, setDeleteConfirm] = useState<{
    open: boolean;
    type: "vlog" | "poem";
    id: bigint | null;
  }>({ open: false, type: "vlog", id: null });

  const isLoggedIn = loginStatus === "success" && !!identity;
  const isLoggingIn = loginStatus === "logging-in";

  async function handleSaveVlog(form: VlogForm) {
    if (vlogDialog.editing) {
      await updateVlog.mutateAsync({ id: vlogDialog.editing.id, ...form });
      toast.success("Vlog updated!");
    } else {
      await createVlog.mutateAsync(form);
      toast.success("Vlog created!");
    }
    setVlogDialog({ open: false, editing: null });
  }

  async function handleSavePoem(form: PoemForm) {
    const category = form.category.trim() || null;
    if (poemDialog.editing) {
      await updatePoem.mutateAsync({
        id: poemDialog.editing.id,
        ...form,
        category,
      });
      toast.success("Poem updated!");
    } else {
      await createPoem.mutateAsync({ ...form, category });
      toast.success("Poem created!");
    }
    setPoemDialog({ open: false, editing: null });
  }

  async function handleDelete() {
    if (!deleteConfirm.id) return;
    if (deleteConfirm.type === "vlog") {
      await deleteVlog.mutateAsync(deleteConfirm.id);
      toast.success("Vlog deleted.");
    } else {
      await deletePoem.mutateAsync(deleteConfirm.id);
      toast.success("Poem deleted.");
    }
    setDeleteConfirm({ open: false, type: "vlog", id: null });
  }

  if (isInitializing || checkingAdmin) {
    return (
      <main
        className="container mx-auto px-4 py-32 flex justify-center"
        data-ocid="admin.loading_state"
      >
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </main>
    );
  }

  if (!isLoggedIn) {
    return (
      <main className="container mx-auto px-4 py-32 flex flex-col items-center gap-6 text-center">
        <h1 className="font-display text-4xl font-bold">Admin Panel</h1>
        <p className="text-muted-foreground font-body">
          Sign in to manage your content.
        </p>
        <Button
          onClick={() => login()}
          disabled={isLoggingIn}
          size="lg"
          className="gap-2"
          data-ocid="admin.primary_button"
        >
          {isLoggingIn ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <LogIn className="h-4 w-4" />
          )}
          {isLoggingIn ? "Signing in..." : "Sign In"}
        </Button>
      </main>
    );
  }

  if (!isAdmin) {
    return (
      <main className="container mx-auto px-4 py-32 flex flex-col items-center gap-6 text-center">
        <h1 className="font-display text-4xl font-bold">Access Denied</h1>
        <p className="text-muted-foreground font-body">
          You do not have admin permissions.
        </p>
        <Button
          variant="outline"
          onClick={() => clear()}
          className="gap-2"
          data-ocid="admin.secondary_button"
        >
          <LogOut className="h-4 w-4" />
          Sign Out
        </Button>
      </main>
    );
  }

  const sortedVlogs = vlogs
    ? [...vlogs].sort((a, b) => Number(b.createdAt - a.createdAt))
    : [];
  const sortedPoems = poems
    ? [...poems].sort((a, b) => Number(b.createdAt - a.createdAt))
    : [];

  return (
    <main className="container mx-auto px-4 py-32">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex items-center justify-between mb-10">
          <div>
            <h1 className="font-display text-4xl font-bold">Admin Panel</h1>
            <p className="text-muted-foreground font-body text-sm mt-1">
              Manage your vlogs and poetry.
            </p>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => clear()}
            className="gap-2"
            data-ocid="admin.secondary_button"
          >
            <LogOut className="h-4 w-4" />
            Sign Out
          </Button>
        </div>

        <Tabs defaultValue="vlogs">
          <TabsList className="mb-6 bg-muted">
            <TabsTrigger
              value="vlogs"
              className="font-body"
              data-ocid="admin.tab"
            >
              Vlogs
            </TabsTrigger>
            <TabsTrigger
              value="poems"
              className="font-body"
              data-ocid="admin.tab"
            >
              Poems
            </TabsTrigger>
          </TabsList>

          {/* Vlogs Tab */}
          <TabsContent value="vlogs">
            <div className="flex justify-between items-center mb-4">
              <h2 className="font-display text-xl font-semibold">
                All Vlogs ({sortedVlogs.length})
              </h2>
              <Button
                size="sm"
                className="gap-2"
                onClick={() => setVlogDialog({ open: true, editing: null })}
                data-ocid="vlogs.open_modal_button"
              >
                <Plus className="h-4 w-4" />
                Add Vlog
              </Button>
            </div>

            {vlogsLoading && (
              <div className="space-y-3" data-ocid="vlogs.loading_state">
                {SKELETON_IDS.map((n) => (
                  <Skeleton key={n} className="h-16 w-full" />
                ))}
              </div>
            )}

            {!vlogsLoading && sortedVlogs.length === 0 && (
              <div
                className="text-center py-16 text-muted-foreground font-body"
                data-ocid="vlogs.empty_state"
              >
                No vlogs yet. Add your first one!
              </div>
            )}

            {!vlogsLoading && sortedVlogs.length > 0 && (
              <div className="space-y-3" data-ocid="vlogs.table">
                {sortedVlogs.map((vlog, i) => (
                  <div
                    key={String(vlog.id)}
                    className="flex items-center justify-between p-4 bg-card border border-border rounded-lg"
                    data-ocid={`vlogs.row.${i + 1}`}
                  >
                    <div className="flex-1 min-w-0 mr-4">
                      <p className="font-medium font-body truncate">
                        {vlog.title}
                      </p>
                      <p className="text-xs text-muted-foreground font-body truncate mt-0.5">
                        {vlog.youtubeUrl}
                      </p>
                    </div>
                    <div className="flex gap-2 shrink-0">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() =>
                          setVlogDialog({ open: true, editing: vlog })
                        }
                        data-ocid={`vlogs.edit_button.${i + 1}`}
                      >
                        <Pencil className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="text-destructive hover:text-destructive"
                        onClick={() =>
                          setDeleteConfirm({
                            open: true,
                            type: "vlog",
                            id: vlog.id,
                          })
                        }
                        data-ocid={`vlogs.delete_button.${i + 1}`}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </TabsContent>

          {/* Poems Tab */}
          <TabsContent value="poems">
            <div className="flex justify-between items-center mb-4">
              <h2 className="font-display text-xl font-semibold">
                All Poems ({sortedPoems.length})
              </h2>
              <Button
                size="sm"
                className="gap-2"
                onClick={() => setPoemDialog({ open: true, editing: null })}
                data-ocid="poems.open_modal_button"
              >
                <Plus className="h-4 w-4" />
                Add Poem
              </Button>
            </div>

            {poemsLoading && (
              <div className="space-y-3" data-ocid="poems.loading_state">
                {SKELETON_IDS.map((n) => (
                  <Skeleton key={n} className="h-16 w-full" />
                ))}
              </div>
            )}

            {!poemsLoading && sortedPoems.length === 0 && (
              <div
                className="text-center py-16 text-muted-foreground font-body"
                data-ocid="poems.empty_state"
              >
                No poems yet. Add your first one!
              </div>
            )}

            {!poemsLoading && sortedPoems.length > 0 && (
              <div className="space-y-3" data-ocid="poems.table">
                {sortedPoems.map((poem, i) => (
                  <div
                    key={String(poem.id)}
                    className="flex items-center justify-between p-4 bg-card border border-border rounded-lg"
                    data-ocid={`poems.row.${i + 1}`}
                  >
                    <div className="flex-1 min-w-0 mr-4">
                      <div className="flex items-center gap-2">
                        <p className="font-medium font-body truncate">
                          {poem.title}
                        </p>
                        {poem.category && (
                          <Badge
                            variant="outline"
                            className="text-xs border-primary/40 text-primary shrink-0"
                          >
                            {poem.category}
                          </Badge>
                        )}
                      </div>
                      <p className="text-xs text-muted-foreground font-body mt-0.5 line-clamp-1">
                        {poem.content.slice(0, 80)}...
                      </p>
                    </div>
                    <div className="flex gap-2 shrink-0">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() =>
                          setPoemDialog({ open: true, editing: poem })
                        }
                        data-ocid={`poems.edit_button.${i + 1}`}
                      >
                        <Pencil className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="text-destructive hover:text-destructive"
                        onClick={() =>
                          setDeleteConfirm({
                            open: true,
                            type: "poem",
                            id: poem.id,
                          })
                        }
                        data-ocid={`poems.delete_button.${i + 1}`}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </motion.div>

      {/* Vlog Dialog */}
      <VlogDialog
        open={vlogDialog.open}
        onClose={() => setVlogDialog({ open: false, editing: null })}
        initial={
          vlogDialog.editing
            ? {
                title: vlogDialog.editing.title,
                youtubeUrl: vlogDialog.editing.youtubeUrl,
                description: vlogDialog.editing.description,
              }
            : emptyVlogForm
        }
        onSave={handleSaveVlog}
        isPending={createVlog.isPending || updateVlog.isPending}
      />

      {/* Poem Dialog */}
      <PoemDialog
        open={poemDialog.open}
        onClose={() => setPoemDialog({ open: false, editing: null })}
        initial={
          poemDialog.editing
            ? {
                title: poemDialog.editing.title,
                content: poemDialog.editing.content,
                category: poemDialog.editing.category ?? "",
              }
            : emptyPoemForm
        }
        onSave={handleSavePoem}
        isPending={createPoem.isPending || updatePoem.isPending}
      />

      {/* Delete Confirmation */}
      <AlertDialog
        open={deleteConfirm.open}
        onOpenChange={(o) =>
          !o && setDeleteConfirm({ open: false, type: "vlog", id: null })
        }
      >
        <AlertDialogContent
          className="bg-card border-border"
          data-ocid="admin.dialog"
        >
          <AlertDialogHeader>
            <AlertDialogTitle className="font-display">
              Confirm Delete
            </AlertDialogTitle>
            <AlertDialogDescription className="font-body">
              Are you sure you want to delete this {deleteConfirm.type}? This
              action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel data-ocid="admin.cancel_button">
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              data-ocid="admin.confirm_button"
            >
              {deleteVlog.isPending || deletePoem.isPending ? (
                <Loader2 className="h-4 w-4 animate-spin mr-2" />
              ) : null}
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </main>
  );
}
