import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { useCreatePost } from "@/hooks/useBackend";
import type { BlogPostFormData } from "@/types";
import { Link, useNavigate } from "@tanstack/react-router";
import { ArrowLeft, Loader2, X } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";

const EMPTY_FORM: BlogPostFormData = {
  title: "",
  content: "",
  excerpt: "",
  author: "",
  coverImageUrl: "",
  tags: [],
  published: false,
};

export function BlogNewPage() {
  const navigate = useNavigate();
  const { mutateAsync: createPost, isPending } = useCreatePost();
  const [form, setForm] = useState<BlogPostFormData>(EMPTY_FORM);
  const [tagInput, setTagInput] = useState("");

  function set<K extends keyof BlogPostFormData>(
    key: K,
    value: BlogPostFormData[K],
  ) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function addTag() {
    const t = tagInput.trim();
    if (t && !form.tags.includes(t)) {
      set("tags", [...form.tags, t]);
    }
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
    if (!form.title.trim() || !form.content.trim()) {
      toast.error("Title and content are required.");
      return;
    }
    try {
      await createPost(form);
      toast.success("Article published!");
      navigate({ to: "/blog" });
    } catch {
      toast.error("Failed to save article. Please try again.");
    }
  }

  return (
    <div className="min-h-screen bg-background py-12" data-ocid="blog.new.page">
      <div className="container mx-auto px-4 max-w-3xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="flex items-center gap-4 mb-10"
        >
          <Link to="/blog">
            <Button
              variant="ghost"
              size="sm"
              className="text-muted-foreground hover:text-primary gap-2 -ml-2"
              data-ocid="blog.new.cancel_button"
            >
              <ArrowLeft size={14} /> Back
            </Button>
          </Link>
          <div>
            <h1 className="font-display text-2xl md:text-3xl font-bold text-foreground">
              Write New Article
            </h1>
            <p className="text-muted-foreground text-sm mt-0.5">
              Share dental insights with your patients
            </p>
          </div>
        </motion.div>

        {/* Form */}
        <motion.form
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          onSubmit={handleSubmit}
          className="glass rounded-2xl p-6 md:p-10 space-y-7 border border-border/50"
        >
          {/* Title */}
          <div className="space-y-2">
            <Label
              htmlFor="title"
              className="text-sm font-medium text-foreground"
            >
              Title <span className="text-destructive">*</span>
            </Label>
            <Input
              id="title"
              placeholder="e.g. 5 Reasons Clear Aligners Changed My Life"
              value={form.title}
              onChange={(e) => set("title", e.target.value)}
              className="bg-card/50 border-border/60 focus:border-primary/50 text-foreground placeholder:text-muted-foreground/50 h-11"
              data-ocid="blog.new.title_input"
            />
          </div>

          {/* Excerpt */}
          <div className="space-y-2">
            <Label
              htmlFor="excerpt"
              className="text-sm font-medium text-foreground"
            >
              Excerpt
            </Label>
            <Textarea
              id="excerpt"
              placeholder="Short summary shown on the blog listing (1-2 sentences)"
              value={form.excerpt}
              onChange={(e) => set("excerpt", e.target.value)}
              rows={2}
              className="bg-card/50 border-border/60 focus:border-primary/50 text-foreground placeholder:text-muted-foreground/50 resize-none"
              data-ocid="blog.new.excerpt_input"
            />
          </div>

          {/* Content */}
          <div className="space-y-2">
            <Label
              htmlFor="content"
              className="text-sm font-medium text-foreground"
            >
              Content <span className="text-destructive">*</span>
            </Label>
            <Textarea
              id="content"
              placeholder="Write your full article here. You can use HTML tags for formatting."
              value={form.content}
              onChange={(e) => set("content", e.target.value)}
              rows={14}
              className="bg-card/50 border-border/60 focus:border-primary/50 text-foreground placeholder:text-muted-foreground/50 resize-y font-mono text-sm"
              data-ocid="blog.new.content_textarea"
            />
            <p className="text-xs text-muted-foreground">
              Supports HTML (e.g. &lt;h2&gt;, &lt;strong&gt;, &lt;ul&gt;,
              &lt;p&gt;).
            </p>
          </div>

          {/* Author + Cover */}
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
                placeholder="Dr. Name"
                value={form.author}
                onChange={(e) => set("author", e.target.value)}
                className="bg-card/50 border-border/60 focus:border-primary/50 text-foreground placeholder:text-muted-foreground/50 h-11"
                data-ocid="blog.new.author_input"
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
                placeholder="https://example.com/image.jpg"
                value={form.coverImageUrl}
                onChange={(e) => set("coverImageUrl", e.target.value)}
                className="bg-card/50 border-border/60 focus:border-primary/50 text-foreground placeholder:text-muted-foreground/50 h-11"
                data-ocid="blog.new.cover_input"
              />
            </div>
          </div>

          {/* Tags */}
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
                className="bg-card/50 border-border/60 focus:border-primary/50 text-foreground placeholder:text-muted-foreground/50 h-10"
                data-ocid="blog.new.tag_input"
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

          {/* Published toggle */}
          <div className="flex items-center justify-between py-3 px-4 bg-card/40 rounded-xl border border-border/40">
            <div>
              <p className="font-medium text-foreground text-sm">
                Publish immediately
              </p>
              <p className="text-xs text-muted-foreground mt-0.5">
                Make this article visible to visitors
              </p>
            </div>
            <Switch
              checked={form.published}
              onCheckedChange={(v) => set("published", v)}
              data-ocid="blog.new.published_switch"
            />
          </div>

          {/* Actions */}
          <div className="flex items-center justify-end gap-3 pt-2">
            <Link to="/blog">
              <Button
                type="button"
                variant="ghost"
                className="text-muted-foreground hover:text-foreground"
                data-ocid="blog.new.cancel_button"
              >
                Cancel
              </Button>
            </Link>
            <Button
              type="submit"
              disabled={isPending}
              className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 gap-2 min-w-[140px]"
              data-ocid="blog.new.submit_button"
            >
              {isPending ? (
                <>
                  <Loader2 size={14} className="animate-spin" /> Saving…
                </>
              ) : form.published ? (
                "Publish Article"
              ) : (
                "Save Draft"
              )}
            </Button>
          </div>
        </motion.form>
      </div>
    </div>
  );
}
