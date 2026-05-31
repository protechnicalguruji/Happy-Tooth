import { motion } from "motion/react";

const signals = [
  { label: "Advanced Technology", icon: "⚡" },
  { label: "Pain-Free Treatment", icon: "✦" },
  { label: "Certified Specialists", icon: "✦" },
  { label: "Family-Friendly", icon: "✦" },
  { label: "Same Day Appointments", icon: "✦" },
  { label: "100% Sterilized", icon: "✦" },
  { label: "Digital X-Ray", icon: "✦" },
];

export function TrustBar() {
  return (
    <motion.section
      id="trust-bar"
      data-ocid="trust_bar.section"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="py-6 border-y border-border/40 bg-card/60 backdrop-blur-sm overflow-hidden"
    >
      <div className="flex gap-8 overflow-x-auto scrollbar-hide px-4 md:px-8 lg:justify-center">
        {signals.map((s) => (
          <div
            key={s.label}
            className="flex items-center gap-2.5 flex-shrink-0"
          >
            <span
              className="w-2 h-2 rounded-full flex-shrink-0"
              style={{ background: "oklch(0.65 0.18 190)" }}
              aria-hidden
            />
            <span className="font-body text-sm text-muted-foreground whitespace-nowrap">
              {s.label}
            </span>
          </div>
        ))}
      </div>
    </motion.section>
  );
}
