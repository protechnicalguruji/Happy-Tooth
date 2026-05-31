import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useBlogPost } from "@/hooks/useBackend";
import { Link, useParams } from "@tanstack/react-router";
import { ArrowLeft, CalendarDays, Clock, Pencil, User } from "lucide-react";
import { motion } from "motion/react";

function formatDate(nanos: bigint): string {
  const ms = Number(nanos / 1_000_000n);
  return new Date(ms).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function readTime(content: string): string {
  const words = content.trim().split(/\s+/).length;
  const mins = Math.max(1, Math.round(words / 200));
  return `${mins} min read`;
}

export function BlogPostPage() {
  const { postId } = useParams({ from: "/blog/$postId" });
  const postIdBigInt = (() => {
    try {
      return BigInt(postId);
    } catch {
      return null;
    }
  })();

  const { data: post, isLoading } = useBlogPost(postIdBigInt);

  if (isLoading) {
    return (
      <div
        className="container mx-auto px-4 py-16 max-w-4xl"
        data-ocid="blog.post.loading_state"
      >
        <Skeleton className="h-8 w-28 mb-10 rounded-lg" />
        <Skeleton className="h-12 w-3/4 mb-4" />
        <Skeleton className="h-5 w-1/2 mb-8" />
        <Skeleton className="h-72 w-full rounded-2xl mb-10" />
        <div className="space-y-3">
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-5/6" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-3/4" />
        </div>
      </div>
    );
  }

  const resolvedPost = Array.isArray(post) ? post[0] : post;

  if (!resolvedPost || !resolvedPost.published) {
    return (
      <div
        className="container mx-auto px-4 py-24 max-w-2xl text-center"
        data-ocid="blog.post.error_state"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
            <span className="text-4xl">🦷</span>
          </div>
          <h2 className="font-display text-3xl font-bold mb-3">
            Article Not Found
          </h2>
          <p className="text-muted-foreground mb-8">
            This article may have been removed or is not yet published.
          </p>
          <Link to="/blog">
            <Button
              variant="outline"
              className="glass border-primary/30 text-primary hover:bg-primary/10 gap-2"
            >
              <ArrowLeft size={14} /> Back to Blog
            </Button>
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background" data-ocid="blog.post.page">
      <div className="container mx-auto px-4 py-12 max-w-4xl">
        {/* Navigation */}
        <motion.div
          initial={{ opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
          className="flex items-center justify-between mb-10"
        >
          <Link to="/blog">
            <Button
              variant="ghost"
              size="sm"
              className="text-muted-foreground hover:text-primary gap-2 -ml-2"
              data-ocid="blog.post.back_button"
            >
              <ArrowLeft size={14} /> Back to Blog
            </Button>
          </Link>
          <Link
            to="/blog/edit/$postId"
            params={{ postId: resolvedPost.id.toString() }}
          >
            <Button
              variant="outline"
              size="sm"
              className="glass border-primary/30 text-primary hover:bg-primary/10 gap-1.5"
              data-ocid="blog.post.edit_button"
            >
              <Pencil size={12} /> Edit
            </Button>
          </Link>
        </motion.div>

        {/* Article Header */}
        <motion.header
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mb-10"
        >
          <div className="flex flex-wrap gap-2 mb-5">
            {resolvedPost.tags.map((tag) => (
              <Badge
                key={tag}
                className="bg-primary/15 text-primary border-primary/25 text-xs"
              >
                {tag}
              </Badge>
            ))}
          </div>
          <h1 className="font-display text-3xl md:text-5xl font-bold leading-tight text-foreground mb-6">
            {resolvedPost.title}
          </h1>
          <div className="flex flex-wrap items-center gap-5 text-sm text-muted-foreground pb-6 border-b border-border/50">
            <span className="flex items-center gap-1.5">
              <User size={14} className="text-primary" />
              {resolvedPost.author}
            </span>
            <span className="flex items-center gap-1.5">
              <CalendarDays size={14} className="text-primary" />
              {formatDate(resolvedPost.publishedAt)}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock size={14} className="text-primary" />
              {readTime(resolvedPost.content)}
            </span>
          </div>
        </motion.header>

        {/* Cover image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="rounded-2xl overflow-hidden mb-12 h-64 md:h-96"
        >
          {resolvedPost.coverImageUrl &&
          resolvedPost.coverImageUrl.length > 0 ? (
            <img
              src={resolvedPost.coverImageUrl}
              alt={resolvedPost.title}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-primary/30 via-primary/15 to-transparent" />
          )}
        </motion.div>

        {/* Body */}
        <motion.article
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="prose prose-invert prose-lg max-w-none
            prose-headings:font-display prose-headings:text-foreground
            prose-p:text-muted-foreground prose-p:leading-relaxed
            prose-a:text-primary prose-a:no-underline hover:prose-a:underline
            prose-strong:text-foreground
            prose-li:text-muted-foreground
            mb-16"
          // biome-ignore lint/security/noDangerouslySetInnerHtml: blog content is trusted admin-authored HTML
          dangerouslySetInnerHTML={{ __html: resolvedPost.content }}
        />

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="glass rounded-2xl p-8 text-center border border-primary/20"
        >
          <h3 className="font-display text-2xl font-bold mb-3 text-foreground">
            Ready for Your Smile Transformation?
          </h3>
          <p className="text-muted-foreground mb-6">
            Book a consultation with our dental experts today.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="https://wa.me/918765306258"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button
                className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 gap-2"
                data-ocid="blog.post.whatsapp_cta"
              >
                💬 WhatsApp Consultation
              </Button>
            </a>
            <Link to="/book">
              <Button
                variant="outline"
                className="glass border-primary/30 text-primary hover:bg-primary/10 px-8"
                data-ocid="blog.post.book_cta"
              >
                Book Appointment
              </Button>
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
