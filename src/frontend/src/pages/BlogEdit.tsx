import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { useBlogPost, useDeletePost, useUpdatePost } from "@/hooks/useBackend";
import type { BlogPostFormData } from "@/types";
import { Link, useNavigate, useParams } from "@tanstack/react-router";
import { ArrowLeft, Loader2, Trash2, X } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { toast } from "sonner";

export function BlogEditPage() {
  const { postId } = useParams({ from: "/blog/edit/$postId" });
  const navigate = useNavigate();

  const postIdBigInt = (() => {
    try {
      return BigInt(postId);
    } catch {
      return null;
    }
  })();

  const { data: postRaw, isLoading } = useBlogPost(postIdBigInt);
  const { mutateAsync: updatePost, isPending: isUpdating } = useUpdatePost();
  const { mutateAsync: deletePost, isPending: isDeleting } = useDeletePost();

  const [form, setForm] = useState<BlogPostFormData>({
    title: "",
    content: "",
    excerpt: "",
    author: "",
    coverImageUrl: "",
    tags: [],
    published: false,
  });
  const [tagInput, setTagInput] = useState("");
  const [prefilled, setPrefilled] = useState(false);

  const post = Array.isArray(postRaw) ? postRaw[0] : postRaw;

  useEffect(() => {
    if (post && !prefilled) {
      setForm({
        title: post.title,
        content: post.content,
        excerpt: post.excerpt,
        author: post.author,
        coverImageUrl: post.coverImageUrl,
        tags: post.tags,
        published: post.published,
      });
      setPrefilled(true);
    }
  }, [post, prefilled]);

  function set<K extends keyof BlogPostFormData>(
    key: K,
    value: BlogPostFormData[K],
  ) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function addTag() {
    const t = tagInput.trim();
    if (t && !form.tags.includes(t)) set("tags", [...form.tags, t]);
    setTagInput("");
  }

  function removeTag(tag: string) {
    set(
      "tags",
      form.tags.filter((t) => t !== tag),
    );
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!postIdBigInt) return;
    if (!form.title.trim() || !form.content.trim()) {
      toast.error("Title and content are required.");
      return;
    }
    try {
      await updatePost({ id: postIdBigInt, data: form });
      toast.success("Article updated!");
      navigate({ to: "/blog" });
    } catch {
      toast.error("Failed to update article.");
    }
  }

  async function handleDelete() {
    if (!postIdBigInt) return;
    try {
      await deletePost(postIdBigInt);
      toast.success("Article deleted.");
      navigate({ to: "/blog" });
    } catch {
      toast.error("Failed to delete article.");
    }
  }

  if (isLoading) {
    return (
      <div
        className="container mx-auto px-4 py-16 max-w-3xl"
        data-ocid="blog.edit.loading_state"
      >
        <Skeleton className="h-8 w-28 mb-10 rounded-lg" />
        <Skeleton className="h-10 w-2/3 mb-6" />
        <div className="space-y-5">
          {[1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-12 w-full rounded-xl" />
          ))}
        </div>
      </div>
    );
  }

  if (!post) {
    return (
      <div
        className="container mx-auto px-4 py-24 max-w-2xl text-center"
        data-ocid="blog.edit.error_state"
      >
        <h2 className="font-display text-2xl font-bold mb-3">
          Article Not Found
        </h2>
        <p className="text-muted-foreground mb-6">
          The article you are trying to edit does not exist.
        </p>
        <Link to="/blog">
          <Button
            variant="outline"
            className="glass border-primary/30 text-primary"
          >
            ← Back to Blog
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div
      className="min-h-screen bg-background py-12"
      data-ocid="blog.edit.page"
    >
      <div className="container mx-auto px-4 max-w-3xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="flex items-center justify-between mb-10"
        >
          <div className="flex items-center gap-4">
            <Link to="/blog">
              <Button
                variant="ghost"
                size="sm"
                className="text-muted-foreground hover:text-primary gap-2 -ml-2"
                data-ocid="blog.edit.back_button"
              >
                <ArrowLeft size={14} /> Back
              </Button>
            </Link>
            <div>
              <h1 className="font-display text-2xl md:text-3xl font-bold text-foreground">
                Edit Article
              </h1>
              <p className="text-muted-foreground text-sm mt-0.5">
                Update your dental insight
              </p>
            </div>
          </div>
          {/* Delete */}
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="border-destructive/40 text-destructive hover:bg-destructive/10 gap-1.5"
                data-ocid="blog.edit.delete_button"
              >
                <Trash2 size={13} /> Delete
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent className="glass border-border/60">
              <AlertDialogHeader>
                <AlertDialogTitle className="font-display">
                  Delete Article?
                </AlertDialogTitle>
                <AlertDialogDescription className="text-muted-foreground">
                  This action cannot be undone. The article will be permanently
                  removed.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel
                  className="border-border/50"
                  data-ocid="blog.edit.cancel_button"
                >
                  Cancel
                </AlertDialogCancel>
                <AlertDialogAction
                  onClick={handleDelete}
                  disabled={isDeleting}
                  className="bg-destructive hover:bg-destructive/90 text-destructive-foreground gap-2"
                  data-ocid="blog.edit.confirm_button"
                >
                  {isDeleting ? (
                    <>
                      <Loader2 size={13} className="animate-spin" /> Deleting…
                    </>
                  ) : (
                    "Delete Article"
                  )}
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </motion.div>

        {/* Form */}
        <motion.form
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          onSubmit={handleSubmit}
          className="glass rounded-2xl p-6 md:p-10 space-y-7 border border-border/50"
        >
          <div className="space-y-2">
            <Label
              htmlFor="title"
              className="text-sm font-medium text-foreground"
            >
              Title <span className="text-destructive">*</span>
            </Label>
            <Input
              id="title"
              value={form.title}
              onChange={(e) => set("title", e.target.value)}
              className="bg-card/50 border-border/60 focus:border-primary/50 text-foreground h-11"
              data-ocid="blog.edit.title_input"
            />
          </div>

          <div className="space-y-2">
            <Label
              htmlFor="excerpt"
              className="text-sm font-medium text-foreground"
            >
              Excerpt
            </Label>
            <Textarea
              id="excerpt"
              value={form.excerpt}
              onChange={(e) => set("excerpt", e.target.value)}
              rows={2}
              className="bg-card/50 border-border/60 focus:border-primary/50 text-foreground resize-none"
              data-ocid="blog.edit.excerpt_input"
            />
          </div>

          <div className="space-y-2">
            <Label
              htmlFor="content"
              className="text-sm font-medium text-foreground"
            >
              Content <span className="text-destructive">*</span>
            </Label>
            <Textarea
              id="content"
              value={form.content}
              onChange={(e) => set("content", e.target.value)}
              rows={14}
              className="bg-card/50 border-border/60 focus:border-primary/50 text-foreground resize-y font-mono text-sm"
              data-ocid="blog.edit.content_textarea"
            />
            <p className="text-xs text-muted-foreground">
              Supports HTML tags for formatting.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="space-y-2">
              <Label
                htmlFor="author"
                className="text-sm font-medium text-foreground"
              >
                Author
              </Label>
              <Input
                id="author"
                value={form.author}
                onChange={(e) => set("author", e.target.value)}
                className="bg-card/50 border-border/60 focus:border-primary/50 text-foreground h-11"
                data-ocid="blog.edit.author_input"
              />
            </div>
            <div className="space-y-2">
              <Label
                htmlFor="coverUrl"
                className="text-sm font-medium text-foreground"
              >
                Cover Image URL
              </Label>
              <Input
                id="coverUrl"
                value={form.coverImageUrl}
                onChange={(e) => set("coverImageUrl", e.target.value)}
                className="bg-card/50 border-border/60 focus:border-primary/50 text-foreground h-11"
                data-ocid="blog.edit.cover_input"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label className="text-sm font-medium text-foreground">Tags</Label>
            <div className="flex gap-2">
              <Input
                placeholder="Add tag (press Enter)"
                value={tagInput}
                onChange={(e) => setTagInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    addTag();
                  }
                }}
                className="bg-card/50 border-border/60 focus:border-primary/50 text-foreground h-10"
                data-ocid="blog.edit.tag_input"
              />
              <Button
                type="button"
                variant="outline"
                onClick={addTag}
                className="border-primary/30 text-primary hover:bg-primary/10 h-10 px-4"
              >
                Add
              </Button>
            </div>
            {form.tags.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-2">
                {form.tags.map((tag) => (
                  <Badge
                    key={tag}
                    className="bg-primary/15 text-primary border-primary/25 gap-1.5 pr-1"
                  >
                    {tag}
                    <button
                      type="button"
                      onClick={() => removeTag(tag)}
                      className="hover:text-destructive transition-colors"
                      aria-label={`Remove tag ${tag}`}
                    >
                      <X size={11} />
                    </button>
                  </Badge>
                ))}
              </div>
            )}
          </div>

          <div className="flex items-center justify-between py-3 px-4 bg-card/40 rounded-xl border border-border/40">
            <div>
              <p className="font-medium text-foreground text-sm">Published</p>
              <p className="text-xs text-muted-foreground mt-0.5">
                Visible to visitors
              </p>
            </div>
            <Switch
              checked={form.published}
              onCheckedChange={(v) => set("published", v)}
              data-ocid="blog.edit.published_switch"
            />
          </div>

          <div className="flex items-center justify-end gap-3 pt-2">
            <Link to="/blog">
              <Button
                type="button"
                variant="ghost"
                className="text-muted-foreground hover:text-foreground"
                data-ocid="blog.edit.cancel_button"
              >
                Cancel
              </Button>
            </Link>
            <Button
              type="submit"
              disabled={isUpdating}
              className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 gap-2 min-w-[140px]"
              data-ocid="blog.edit.submit_button"
            >
              {isUpdating ? (
                <>
                  <Loader2 size={14} className="animate-spin" /> Saving…
                </>
              ) : (
                "Save Changes"
              )}
            </Button>
          </div>
        </motion.form>
      </div>
    </div>
  );
}
