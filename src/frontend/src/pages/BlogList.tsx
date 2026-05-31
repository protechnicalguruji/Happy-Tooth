import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useBlogPosts } from "@/hooks/useBackend";
import type { BlogPost } from "@/types";
import { Link } from "@tanstack/react-router";
import { CalendarDays, Clock, PenSquare, User } from "lucide-react";
import { motion } from "motion/react";

function PostCardSkeleton() {
  return (
    <div className="glass rounded-2xl overflow-hidden">
      <Skeleton className="h-48 w-full" />
      <div className="p-6 space-y-3">
        <Skeleton className="h-5 w-3/4" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-2/3" />
        <div className="flex gap-2 pt-2">
          <Skeleton className="h-5 w-16 rounded-full" />
          <Skeleton className="h-5 w-20 rounded-full" />
        </div>
      </div>
    </div>
  );
}

function formatDate(nanos: bigint): string {
  const ms = Number(nanos / 1_000_000n);
  return new Date(ms).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

function readTime(content: string): string {
  const words = content.trim().split(/\s+/).length;
  const mins = Math.max(1, Math.round(words / 200));
  return `${mins} min read`;
}

function FeaturedPost({ post }: { post: BlogPost }) {
  return (
    <Link to="/blog/$postId" params={{ postId: post.id.toString() }}>
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="group glass rounded-3xl overflow-hidden hover:shadow-glow-teal transition-all duration-500 cursor-pointer"
        data-ocid="blog.featured_card"
      >
        {/* Cover */}
        <div className="relative h-72 md:h-96 overflow-hidden gradient-teal opacity-80 group-hover:opacity-100 transition-opacity duration-500">
          {post.coverImageUrl && post.coverImageUrl.length > 0 ? (
            <img
              src={post.coverImageUrl}
              alt={post.title}
              className="absolute inset-0 w-full h-full object-cover"
            />
          ) : (
            <div className="absolute inset-0 bg-gradient-to-br from-primary/40 via-primary/20 to-transparent" />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-card/95 via-card/30 to-transparent" />
          <div className="absolute bottom-6 left-6 right-6">
            <div className="flex flex-wrap gap-2 mb-3">
              {post.tags.slice(0, 3).map((tag) => (
                <Badge
                  key={tag}
                  className="bg-primary/20 text-primary border-primary/30 text-xs"
                >
                  {tag}
                </Badge>
              ))}
            </div>
            <h2 className="font-display text-2xl md:text-4xl font-bold text-foreground leading-tight line-clamp-2 group-hover:text-gradient-teal transition-all duration-300">
              {post.title}
            </h2>
          </div>
        </div>
        {/* Meta */}
        <div className="p-6 md:p-8">
          <p className="text-muted-foreground leading-relaxed mb-6 line-clamp-3 text-base md:text-lg">
            {post.excerpt}
          </p>
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <User size={14} className="text-primary" />
                {post.author}
              </span>
              <span className="flex items-center gap-1.5">
                <CalendarDays size={14} className="text-primary" />
                {formatDate(post.publishedAt)}
              </span>
              <span className="flex items-center gap-1.5">
                <Clock size={14} className="text-primary" />
                {readTime(post.content)}
              </span>
            </div>
            <span className="text-primary text-sm font-semibold group-hover:underline">
              Read Article →
            </span>
          </div>
        </div>
      </motion.div>
    </Link>
  );
}

function PostCard({ post, index }: { post: BlogPost; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1, ease: "easeOut" }}
      data-ocid={`blog.item.${index + 1}`}
    >
      <Link
        to="/blog/$postId"
        params={{ postId: post.id.toString() }}
        className="group block glass rounded-2xl overflow-hidden hover:shadow-glow-teal transition-all duration-400 h-full"
      >
        {/* Cover */}
        <div className="relative h-48 overflow-hidden">
          {post.coverImageUrl && post.coverImageUrl.length > 0 ? (
            <img
              src={post.coverImageUrl}
              alt={post.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-primary/30 via-primary/10 to-transparent group-hover:from-primary/40 transition-all duration-500" />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-card/60 to-transparent" />
        </div>
        {/* Content */}
        <div className="p-5 flex flex-col gap-3">
          <div className="flex flex-wrap gap-1.5">
            {post.tags.slice(0, 2).map((tag) => (
              <Badge
                key={tag}
                variant="secondary"
                className="text-xs bg-primary/10 text-primary border-primary/20"
              >
                {tag}
              </Badge>
            ))}
          </div>
          <h3 className="font-display font-semibold text-foreground leading-snug line-clamp-2 group-hover:text-primary transition-colors duration-200">
            {post.title}
          </h3>
          <p className="text-muted-foreground text-sm leading-relaxed line-clamp-2">
            {post.excerpt}
          </p>
          <div className="flex items-center gap-3 text-xs text-muted-foreground mt-auto pt-2 border-t border-border/40">
            <span className="flex items-center gap-1">
              <User size={11} className="text-primary" />
              {post.author}
            </span>
            <span className="flex items-center gap-1">
              <CalendarDays size={11} className="text-primary" />
              {formatDate(post.publishedAt)}
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

export function BlogListPage() {
  const { data: posts, isLoading } = useBlogPosts();

  const published = posts ?? [];
  const [featured, ...rest] = published;

  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <section className="relative py-20 md:py-28 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-primary/8 rounded-full blur-3xl pointer-events-none" />
        <div className="container mx-auto px-4 relative">
          {/* Admin bar */}
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="flex justify-end mb-8"
          >
            <Link to="/blog/new">
              <Button
                variant="outline"
                size="sm"
                className="glass border-primary/30 text-primary hover:bg-primary/10 gap-2"
                data-ocid="blog.write_new_button"
              >
                <PenSquare size={14} />
                Write New Article
              </Button>
            </Link>
          </motion.div>

          {/* Headline */}
          <div className="max-w-3xl mx-auto text-center mb-16">
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="text-primary text-sm font-semibold tracking-widest uppercase mb-4"
            >
              Happy Tooth Blog
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-display text-4xl md:text-6xl font-bold leading-tight mb-5"
            >
              Dental Health <span className="text-gradient-teal">Insights</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-muted-foreground text-lg md:text-xl leading-relaxed"
            >
              Expert tips, treatment guides, and smile inspiration
            </motion.p>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="container mx-auto px-4 pb-24">
        {isLoading ? (
          <div className="space-y-12">
            <Skeleton className="w-full h-96 rounded-3xl" />
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <PostCardSkeleton key={i} />
              ))}
            </div>
          </div>
        ) : published.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center justify-center py-32 gap-4"
            data-ocid="blog.empty_state"
          >
            <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mb-2">
              <PenSquare size={32} className="text-primary" />
            </div>
            <h3 className="font-display text-2xl font-semibold text-foreground">
              No articles yet
            </h3>
            <p className="text-muted-foreground text-center max-w-sm">
              Check back soon — expert dental insights are on their way.
            </p>
            <Link to="/blog/new">
              <Button className="mt-2 gap-2 bg-primary hover:bg-primary/90 text-primary-foreground">
                <PenSquare size={14} /> Write First Article
              </Button>
            </Link>
          </motion.div>
        ) : (
          <>
            {/* Featured */}
            {featured && (
              <div className="mb-12">
                <FeaturedPost post={featured} />
              </div>
            )}
            {/* Grid */}
            {rest.length > 0 && (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-5 md:gap-6">
                {rest.map((post, i) => (
                  <PostCard key={post.id.toString()} post={post} index={i} />
                ))}
              </div>
            )}
          </>
        )}
      </section>
    </div>
  );
}
