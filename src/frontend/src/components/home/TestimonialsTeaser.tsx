import { Link } from "@tanstack/react-router";
import { motion } from "motion/react";

const testimonials = [
  {
    id: 1,
    name: "Priya Sharma",
    treatment: "Smile Designing",
    quote:
      "I was terrified of dental procedures, but Dr. Happy Tooth's team made me feel completely at ease. My smile transformation is beyond what I imagined possible. Zero pain, 100% confidence.",
    initials: "PS",
  },
  {
    id: 2,
    name: "Rahul Verma",
    treatment: "Dental Implants",
    quote:
      "After years of hiding my smile, I finally took the plunge with dental implants. The technology here is incredible — the procedure was painless and my implants feel completely natural.",
    initials: "RV",
  },
  {
    id: 3,
    name: "Anjali Mishra",
    treatment: "Clear Aligners",
    quote:
      "The clear aligners changed my life in just 8 months. No metal, no discomfort, and nobody even noticed I was undergoing treatment. The staff is warm, professional, and genuinely caring.",
    initials: "AM",
  },
];

const Stars = () => (
  <div className="flex gap-0.5" aria-label="5 stars">
    {["star-1", "star-2", "star-3", "star-4", "star-5"].map((key) => (
      <span key={key} aria-hidden={true}>
        <svg
          viewBox="0 0 20 20"
          className="w-4 h-4"
          style={{ fill: "oklch(0.72 0.15 75)" }}
          aria-hidden={true}
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      </span>
    ))}
  </div>
);

export function TestimonialsTeaser() {
  return (
    <section
      data-ocid="testimonials_teaser.section"
      className="py-24 px-4"
      style={{ background: "oklch(0.165 0.012 260)" }}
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
              Patient Stories
            </span>
            <h2 className="font-display font-bold text-4xl md:text-5xl text-foreground mt-3 mb-3">
              Real Smiles, Real Trust
            </h2>
            <p className="font-body text-muted-foreground text-lg max-w-md">
              Hear from the patients whose lives were transformed by Happy
              Tooth.
            </p>
          </div>
          <Link
            to="/testimonials"
            data-ocid="testimonials_teaser.view_all_button"
            className="inline-flex items-center gap-2 font-body font-semibold text-primary hover:gap-4 transition-premium text-sm flex-shrink-0"
          >
            All Testimonials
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
          {testimonials.map((t, i) => (
            <motion.div
              key={t.id}
              data-ocid={`testimonials_teaser.card.${i + 1}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass rounded-3xl p-7 border border-border/40 flex flex-col gap-5"
            >
              <Stars />
              <p className="font-body text-muted-foreground text-sm leading-relaxed flex-1 italic">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div className="flex items-center gap-3 pt-2 border-t border-border/30">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center font-display font-bold text-sm text-primary"
                  style={{ background: "oklch(0.65 0.18 190 / 0.15)" }}
                >
                  {t.initials}
                </div>
                <div>
                  <p className="font-display font-semibold text-sm text-foreground">
                    {t.name}
                  </p>
                  <p className="font-body text-xs text-muted-foreground">
                    {t.treatment}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
