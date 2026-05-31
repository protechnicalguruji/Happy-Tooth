import { useGalleryItems } from "@/hooks/useBackend";
import type { GalleryItem } from "@/types";
import { motion, useReducedMotion } from "motion/react";
import { useCallback, useRef, useState } from "react";

// ─── BeforeAfterSlider ────────────────────────────────────────────────────────

interface SliderProps {
  title: string;
}

function BeforeAfterSlider({ title }: SliderProps) {
  const [position, setPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const updatePosition = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    setPosition((x / rect.width) * 100);
  }, []);

  const onMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsDragging(true);
    updatePosition(e.clientX);
  };

  const onMouseMove = useCallback(
    (e: React.MouseEvent) => {
      if (!isDragging) return;
      updatePosition(e.clientX);
    },
    [isDragging, updatePosition],
  );

  const onMouseUp = useCallback(() => setIsDragging(false), []);

  const onTouchStart = (e: React.TouchEvent) => {
    setIsDragging(true);
    updatePosition(e.touches[0].clientX);
  };

  const onTouchMove = useCallback(
    (e: React.TouchEvent) => {
      if (!isDragging) return;
      updatePosition(e.touches[0].clientX);
    },
    [isDragging, updatePosition],
  );

  const onTouchEnd = useCallback(() => setIsDragging(false), []);

  return (
    <div
      ref={containerRef}
      className="relative select-none overflow-hidden rounded-xl cursor-col-resize"
      style={{ height: 260 }}
      onMouseDown={onMouseDown}
      onMouseMove={onMouseMove}
      onMouseUp={onMouseUp}
      onMouseLeave={onMouseUp}
      onTouchStart={onTouchStart}
      onTouchMove={onTouchMove}
      onTouchEnd={onTouchEnd}
      role="slider"
      aria-label={`Before and after comparison for ${title}`}
      aria-valuenow={Math.round(position)}
      aria-valuemin={0}
      aria-valuemax={100}
      tabIndex={0}
    >
      {/* AFTER panel (full width, behind) */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(135deg, oklch(0.22 0.06 190 / 0.9) 0%, oklch(0.65 0.18 190 / 0.8) 50%, oklch(0.85 0.12 185 / 0.7) 100%)",
        }}
      >
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2">
          <span className="text-xs font-display font-semibold tracking-[0.2em] text-primary/80 uppercase">
            After
          </span>
          <span className="text-lg font-display font-bold text-foreground/90 text-center px-6 leading-tight">
            {title}
          </span>
          <div className="flex gap-1 mt-1">
            {[0.4, 0.7, 1.0].map((opacity, _i) => (
              <div
                key={`after-dot-${opacity}`}
                className="w-1.5 h-1.5 rounded-full bg-primary"
                style={{ opacity }}
              />
            ))}
          </div>
          <span className="text-[10px] tracking-widest text-primary/70 uppercase font-mono">
            ✦ Transformed
          </span>
        </div>
        <div
          className="absolute top-4 right-8 w-20 h-20 rounded-full"
          style={{
            background: "oklch(0.65 0.18 190 / 0.25)",
            filter: "blur(20px)",
          }}
          aria-hidden="true"
        />
        <div
          className="absolute bottom-6 left-6 w-12 h-12 rounded-full"
          style={{
            background: "oklch(0.75 0.14 195 / 0.3)",
            filter: "blur(14px)",
          }}
          aria-hidden="true"
        />
      </div>

      {/* BEFORE panel (clipped left) */}
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ width: `${position}%` }}
      >
        <div
          className="absolute inset-0"
          style={{
            width: containerRef.current
              ? `${containerRef.current.offsetWidth}px`
              : "100%",
            background:
              "linear-gradient(135deg, oklch(0.12 0.01 260 / 0.95) 0%, oklch(0.28 0.03 240 / 0.9) 50%, oklch(0.38 0.04 230 / 0.85) 100%)",
          }}
        >
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2">
            <span className="text-xs font-display font-semibold tracking-[0.2em] text-muted-foreground/70 uppercase">
              Before
            </span>
            <span className="text-lg font-display font-bold text-foreground/50 text-center px-6 leading-tight">
              {title}
            </span>
            <div className="flex gap-1 mt-1">
              {["before-dot-1", "before-dot-2", "before-dot-3"].map((key) => (
                <div
                  key={key}
                  className="w-1.5 h-1.5 rounded-full bg-muted-foreground/40"
                />
              ))}
            </div>
            <span className="text-[10px] tracking-widest text-muted-foreground/50 uppercase font-mono">
              ○ Original
            </span>
          </div>
        </div>
      </div>

      {/* Divider line */}
      <div
        className="absolute top-0 bottom-0 w-px z-10 pointer-events-none"
        style={{
          left: `${position}%`,
          background:
            "linear-gradient(to bottom, transparent, oklch(0.65 0.18 190 / 0.9), oklch(0.85 0.12 185), oklch(0.65 0.18 190 / 0.9), transparent)",
          boxShadow: "0 0 12px oklch(0.65 0.18 190 / 0.8)",
        }}
      >
        {/* Drag handle */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-9 h-9 rounded-full flex items-center justify-center z-20"
          style={{
            background:
              "linear-gradient(135deg, oklch(0.65 0.18 190), oklch(0.55 0.15 200))",
            boxShadow: "0 0 0 2px white, 0 0 20px oklch(0.65 0.18 190 / 0.7)",
          }}
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M5 4L2 8L5 12M11 4L14 8L11 12"
              stroke="white"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>

      {/* Corner labels */}
      <div className="absolute top-3 left-3 z-20 pointer-events-none">
        <span className="text-[10px] font-display font-bold tracking-widest text-white/60 uppercase bg-black/30 px-2 py-0.5 rounded-full backdrop-blur-sm">
          Before
        </span>
      </div>
      <div className="absolute top-3 right-3 z-20 pointer-events-none">
        <span className="text-[10px] font-display font-bold tracking-widest text-white/90 uppercase bg-primary/30 px-2 py-0.5 rounded-full backdrop-blur-sm border border-primary/30">
          After
        </span>
      </div>
    </div>
  );
}

// ─── Static fallback gallery data ─────────────────────────────────────────────

const FALLBACK_GALLERY: GalleryItem[] = [
  {
    id: 1n,
    title: "Full Smile Makeover",
    beforeImageUrl: "",
    afterImageUrl: "",
    treatment: "Smile Designing",
    description: "Complete aesthetic restoration using veneers and whitening",
  },
  {
    id: 2n,
    title: "Clear Aligner Journey",
    beforeImageUrl: "",
    afterImageUrl: "",
    treatment: "Clear Aligners",
    description: "Invisible orthodontic treatment achieving perfect alignment",
  },
  {
    id: 3n,
    title: "Implant Restoration",
    beforeImageUrl: "",
    afterImageUrl: "",
    treatment: "Dental Implants",
    description:
      "Permanent tooth replacement with natural-feel titanium implant",
  },
  {
    id: 4n,
    title: "Teeth Whitening",
    beforeImageUrl: "",
    afterImageUrl: "",
    treatment: "Teeth Whitening",
    description: "Professional whitening for a luminous, confident smile",
  },
  {
    id: 5n,
    title: "Crown & Bridge",
    beforeImageUrl: "",
    afterImageUrl: "",
    treatment: "Tooth Crown",
    description: "Precision ceramic crowns restoring structure and beauty",
  },
  {
    id: 6n,
    title: "Braces Transformation",
    beforeImageUrl: "",
    afterImageUrl: "",
    treatment: "Teeth Braces",
    description: "Comprehensive orthodontic correction over 18 months",
  },
];

// ─── GalleryCard ──────────────────────────────────────────────────────────────

function GalleryCard({ item, index }: { item: GalleryItem; index: number }) {
  const shouldReduce = useReducedMotion();
  const waNumber = "8765306258";
  const waMsg = encodeURIComponent(
    `Hi Happy Tooth! I'm interested in ${item.treatment}. I saw your gallery transformation. Please share details.`,
  );

  return (
    <motion.div
      data-ocid={`gallery.item.${index + 1}`}
      initial={shouldReduce ? {} : { opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.6,
        delay: index * 0.1,
        ease: [0.16, 1, 0.3, 1],
      }}
      className="group glass rounded-2xl overflow-hidden transition-premium hover:shadow-[0_8px_56px_oklch(0.65_0.18_190/_0.35)] hover:-translate-y-1"
    >
      <BeforeAfterSlider title={item.title} />
      <div className="p-5">
        <div className="flex items-start justify-between gap-3 mb-2">
          <h3 className="font-display font-bold text-foreground text-base leading-snug">
            {item.title}
          </h3>
          <span className="shrink-0 text-[10px] font-display font-semibold tracking-widest text-primary uppercase bg-primary/10 border border-primary/20 px-2.5 py-1 rounded-full">
            {item.treatment}
          </span>
        </div>
        <p className="text-muted-foreground text-sm leading-relaxed mb-4">
          {item.description}
        </p>
        <a
          href={`https://wa.me/${waNumber}?text=${waMsg}`}
          target="_blank"
          rel="noopener noreferrer"
          data-ocid={`gallery.whatsapp.${index + 1}`}
          className="inline-flex items-center gap-1.5 text-sm font-display font-semibold text-primary hover:text-primary/80 transition-colors group-hover:gap-2.5 transition-premium"
        >
          Book This Treatment
          <svg
            className="w-4 h-4"
            viewBox="0 0 16 16"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M3 8h10M9 4l4 4-4 4"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </a>
      </div>
    </motion.div>
  );
}

// ─── GalleryPage ──────────────────────────────────────────────────────────────

export function GalleryPage() {
  const { data: backendItems, isLoading } = useGalleryItems();
  const items =
    !isLoading && backendItems && backendItems.length > 0
      ? backendItems
      : FALLBACK_GALLERY;

  const shouldReduce = useReducedMotion();
  const waNumber = "8765306258";
  const waMsg = encodeURIComponent(
    "Hi Happy Tooth! I'd love a smile transformation consultation. Please help me get started!",
  );

  return (
    <div data-ocid="gallery.page" className="min-h-screen">
      {/* ── Hero ── */}
      <section className="relative pt-24 pb-16 px-6 text-center overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          aria-hidden="true"
        >
          <div
            className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full"
            style={{
              background: "oklch(0.65 0.18 190 / 0.08)",
              filter: "blur(80px)",
            }}
          />
        </div>

        <motion.div
          initial={shouldReduce ? {} : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 max-w-3xl mx-auto"
        >
          <div className="inline-flex items-center gap-2 text-xs font-display font-semibold tracking-[0.25em] text-primary uppercase mb-6 glass px-4 py-2 rounded-full">
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
            Smile Gallery
          </div>
          <h1 className="font-display font-bold text-5xl md:text-6xl text-foreground mb-4 leading-[1.05] tracking-tight">
            Smile <span className="text-gradient-teal">Transformations</span>
          </h1>
          <p className="text-muted-foreground text-lg md:text-xl font-body leading-relaxed">
            Real results. Life-changing confidence.
          </p>
        </motion.div>
      </section>

      {/* ── Intro strip ── */}
      <section className="pb-10 px-6">
        <motion.div
          initial={shouldReduce ? {} : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="max-w-2xl mx-auto text-center"
        >
          <p className="text-muted-foreground text-sm tracking-wide mb-6">
            Drag the slider to reveal the transformation
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              { icon: "✦", label: "Verified Results" },
              { icon: "◈", label: "100% Real Cases" },
              { icon: "◆", label: "Premium Care" },
            ].map(({ icon, label }) => (
              <div
                key={label}
                className="glass-sm flex items-center gap-2 px-4 py-2 rounded-full text-sm font-display font-medium text-foreground/80"
              >
                <span className="text-primary text-xs">{icon}</span>
                {label}
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* ── Gallery grid ── */}
      <section className="px-6 pb-8 bg-muted/10">
        <div className="max-w-6xl mx-auto">
          {isLoading ? (
            <div
              data-ocid="gallery.loading_state"
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 py-16"
            >
              {["sk-1", "sk-2", "sk-3", "sk-4", "sk-5", "sk-6"].map((key) => (
                <div key={key}>
                  <div className="h-[260px] bg-muted/40" />
                  <div className="p-5 space-y-3">
                    <div className="h-4 bg-muted/40 rounded w-3/4" />
                    <div className="h-3 bg-muted/30 rounded w-full" />
                    <div className="h-3 bg-muted/30 rounded w-5/6" />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 py-8">
              {items.slice(0, 6).map((item, i) => (
                <GalleryCard key={String(item.id)} item={item} index={i} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ── Testimonial quote ── */}
      <section className="px-6 py-20 bg-background">
        <motion.div
          initial={shouldReduce ? {} : { opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl mx-auto"
        >
          <div
            data-ocid="gallery.testimonial_card"
            className="glass rounded-3xl p-10 text-center relative overflow-hidden"
          >
            <div
              className="absolute -top-8 -right-8 w-40 h-40 rounded-full pointer-events-none"
              style={{
                background: "oklch(0.65 0.18 190 / 0.1)",
                filter: "blur(40px)",
              }}
              aria-hidden="true"
            />
            <div
              className="flex justify-center gap-1 mb-6"
              aria-label="5 stars"
            >
              {["s1", "s2", "s3", "s4", "s5"].map((key) => (
                <svg
                  key={key}
                  className="w-5 h-5"
                  viewBox="0 0 20 20"
                  aria-hidden="true"
                >
                  <path
                    d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"
                    fill="oklch(0.72 0.15 75)"
                  />
                </svg>
              ))}
            </div>
            <blockquote className="text-xl md:text-2xl font-display font-light text-foreground leading-relaxed tracking-tight mb-6 relative z-10">
              &ldquo;My smile completely changed my confidence. The team at
              Happy Tooth is{" "}
              <span className="text-gradient-teal font-semibold">
                exceptional.
              </span>
              &rdquo;
            </blockquote>
            <div className="flex items-center justify-center gap-3">
              <div className="w-10 h-10 rounded-full gradient-teal flex items-center justify-center font-display font-bold text-white text-sm">
                P
              </div>
              <div className="text-left">
                <p className="font-display font-semibold text-foreground text-sm">
                  Priya S.
                </p>
                <p className="text-muted-foreground text-xs">
                  Smile Makeover Patient
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* ── Book CTA ── */}
      <section className="px-6 py-20 bg-muted/10">
        <motion.div
          initial={shouldReduce ? {} : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl mx-auto text-center"
        >
          <div
            className="glass rounded-3xl p-12 relative overflow-hidden"
            data-ocid="gallery.cta_section"
          >
            <div
              className="absolute bottom-0 left-1/2 -translate-x-1/2 w-80 h-40 rounded-full pointer-events-none"
              style={{
                background: "oklch(0.65 0.18 190 / 0.12)",
                filter: "blur(60px)",
              }}
              aria-hidden="true"
            />
            <div className="inline-flex items-center gap-2 text-xs font-display font-semibold tracking-[0.2em] text-primary uppercase mb-5 bg-primary/10 border border-primary/20 px-4 py-1.5 rounded-full">
              <span className="w-1.5 h-1.5 rounded-full bg-primary" />
              Your Turn
            </div>
            <h2 className="font-display font-bold text-3xl md:text-4xl text-foreground mb-3 leading-tight tracking-tight relative z-10">
              Want Your Own{" "}
              <span className="text-gradient-teal">Smile Transformation?</span>
            </h2>
            <p className="text-muted-foreground mb-8 leading-relaxed relative z-10">
              Book a free consultation today and take the first step towards the
              smile you&apos;ve always wanted.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 relative z-10">
              <a
                href={`https://wa.me/${waNumber}?text=${waMsg}`}
                target="_blank"
                rel="noopener noreferrer"
                data-ocid="gallery.whatsapp_cta"
                className="gradient-teal inline-flex items-center gap-3 px-8 py-3.5 rounded-full font-display font-semibold text-white shadow-[0_4px_32px_oklch(0.65_0.18_190/_0.4)] hover:shadow-[0_6px_40px_oklch(0.65_0.18_190/_0.6)] transition-premium hover:scale-[1.03] active:scale-[0.98]"
              >
                <svg
                  className="w-5 h-5"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                WhatsApp Consultation
              </a>
              <a
                href="/book"
                data-ocid="gallery.book_appointment_link"
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full font-display font-semibold text-foreground glass border border-border/60 hover:border-primary/40 transition-premium hover:scale-[1.02] active:scale-[0.98]"
              >
                Book Appointment
                <svg
                  className="w-4 h-4"
                  viewBox="0 0 16 16"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M3 8h10M9 4l4 4-4 4"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
            </div>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
