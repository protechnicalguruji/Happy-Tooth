import { Skeleton } from "@/components/ui/skeleton";
import { useGalleryItems } from "@/hooks/useBackend";
import { Link } from "@tanstack/react-router";
import { motion } from "motion/react";

const staticPreviews = [
  {
    id: "1",
    label: "Smile Makeover",
    beforeColor: "oklch(0.35 0.04 260)",
    afterColor: "oklch(0.28 0.03 260)",
    accentColor: "oklch(0.65 0.18 190)",
  },
  {
    id: "2",
    label: "Teeth Whitening",
    beforeColor: "oklch(0.32 0.05 260)",
    afterColor: "oklch(0.25 0.025 260)",
    accentColor: "oklch(0.72 0.15 75)",
  },
  {
    id: "3",
    label: "Clear Aligners",
    beforeColor: "oklch(0.30 0.04 260)",
    afterColor: "oklch(0.22 0.03 260)",
    accentColor: "oklch(0.65 0.18 190)",
  },
];

export function GalleryTeaser() {
  const { data: galleryItems, isLoading } = useGalleryItems();
  const items = galleryItems?.slice(0, 3);

  return (
    <section
      data-ocid="gallery_teaser.section"
      className="py-24 px-4 bg-background"
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-14"
        >
          <div>
            <span className="font-body text-primary text-sm tracking-widest uppercase font-medium">
              Before &amp; After
            </span>
            <h2 className="font-display font-bold text-4xl md:text-5xl text-foreground mt-3 mb-3">
              Smile Transformations
            </h2>
            <p className="font-body text-muted-foreground text-lg max-w-md">
              Real patients, real results. See the difference our care makes.
            </p>
          </div>
          <Link
            to="/gallery"
            data-ocid="gallery_teaser.view_gallery_button"
            className="inline-flex items-center gap-2 font-body font-semibold text-primary hover:gap-4 transition-premium text-sm flex-shrink-0"
          >
            View Full Gallery
            <svg
              viewBox="0 0 20 20"
              className="w-4 h-4 fill-current"
              aria-hidden={true}
            >
              <path
                fillRule="evenodd"
                d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
                clipRule="evenodd"
              />
            </svg>
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {isLoading
            ? ["a", "b", "c"].map((key) => (
                <Skeleton
                  key={`gallery-skeleton-${key}`}
                  className="h-56 rounded-3xl"
                />
              ))
            : (items && items.length > 0 ? items : staticPreviews).map(
                (item, i) => (
                  <motion.div
                    key={item.id}
                    data-ocid={`gallery_teaser.item.${i + 1}`}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.1 }}
                    className="group relative overflow-hidden rounded-3xl border border-border/40 bg-card hover:border-primary/40 transition-premium"
                  >
                    {/* Before/After split */}
                    <div className="h-56 flex">
                      <div
                        className="flex-1 flex items-end justify-start p-4"
                        style={{
                          background: `linear-gradient(135deg, ${"beforeColor" in item ? item.beforeColor : "oklch(0.35 0.04 260)"}, oklch(0.20 0.01 260))`,
                        }}
                      >
                        <span className="font-body text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                          Before
                        </span>
                      </div>
                      {/* Divider */}
                      <div className="relative w-0.5 bg-primary/60 z-10">
                        <div
                          className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-7 h-7 rounded-full border-2 border-primary/60 flex items-center justify-center"
                          style={{ background: "oklch(0.18 0.015 260)" }}
                        >
                          <svg
                            viewBox="0 0 20 20"
                            className="w-3.5 h-3.5 text-primary fill-current"
                            aria-hidden={true}
                          >
                            <path
                              fillRule="evenodd"
                              d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0zM12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z"
                              clipRule="evenodd"
                            />
                          </svg>
                        </div>
                      </div>
                      <div
                        className="flex-1 flex items-end justify-end p-4"
                        style={{
                          background: `linear-gradient(225deg, ${"afterColor" in item ? item.afterColor : "oklch(0.28 0.03 260)"}, oklch(0.22 0.015 200))`,
                        }}
                      >
                        <span className="font-body text-xs font-semibold text-primary uppercase tracking-wider">
                          After
                        </span>
                      </div>
                    </div>
                    <div className="p-5">
                      <h3 className="font-display font-semibold text-base text-foreground">
                        {"label" in item
                          ? (item.label as string)
                          : "treatmentType" in item
                            ? (item.treatmentType as string)
                            : "Smile Transformation"}
                      </h3>
                      <p className="font-body text-xs text-muted-foreground mt-1">
                        Premium transformation at Happy Tooth
                      </p>
                    </div>
                  </motion.div>
                ),
              )}
        </div>
      </div>
    </section>
  );
}
