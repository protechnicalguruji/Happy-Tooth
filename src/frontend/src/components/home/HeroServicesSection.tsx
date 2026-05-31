import { heroServices } from "@/data/services";
import { Link } from "@tanstack/react-router";
import { motion } from "motion/react";

const serviceIcons: Record<string, React.ReactNode> = {
  "dental-implants": (
    <svg
      viewBox="0 0 32 32"
      className="w-7 h-7 fill-none stroke-current stroke-[1.5]"
      aria-hidden={true}
    >
      <circle cx="16" cy="10" r="6" />
      <path d="M10 22c0-3.314 2.686-6 6-6s6 2.686 6 6v4H10v-4z" />
      <path d="M13 28v2M19 28v2" strokeLinecap="round" />
    </svg>
  ),
  "clear-aligners": (
    <svg
      viewBox="0 0 32 32"
      className="w-7 h-7 fill-none stroke-current stroke-[1.5]"
      aria-hidden={true}
    >
      <path d="M6 16c0-5.523 4.477-10 10-10s10 4.477 10 10v4a2 2 0 01-2 2H8a2 2 0 01-2-2v-4z" />
      <path d="M11 22v2M16 22v2M21 22v2" strokeLinecap="round" />
      <path d="M10 16h12" strokeLinecap="round" />
    </svg>
  ),
  "smile-designing": (
    <svg
      viewBox="0 0 32 32"
      className="w-7 h-7 fill-none stroke-current stroke-[1.5]"
      aria-hidden={true}
    >
      <circle cx="16" cy="16" r="10" />
      <path d="M11 18s1.5 3 5 3 5-3 5-3" strokeLinecap="round" />
      <circle cx="12" cy="14" r="1.2" fill="currentColor" stroke="none" />
      <circle cx="20" cy="14" r="1.2" fill="currentColor" stroke="none" />
    </svg>
  ),
};

export function HeroServicesSection() {
  return (
    <section
      data-ocid="hero_services.section"
      className="py-24 px-4 bg-background"
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="font-body text-primary text-sm tracking-widest uppercase font-medium">
            Signature Treatments
          </span>
          <h2 className="font-display font-bold text-4xl md:text-5xl text-foreground mt-3 mb-4">
            Transform Your Smile
          </h2>
          <p className="font-body text-muted-foreground text-lg max-w-xl mx-auto">
            World-class dental procedures delivered with precision, care, and
            unmatched comfort.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {heroServices.map((service, i) => (
            <motion.div
              key={service.id}
              data-ocid={`hero_services.card.${i + 1}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group glass rounded-3xl p-8 border border-border/40 hover:border-primary/40 transition-premium cursor-pointer flex flex-col"
              style={{
                background:
                  "linear-gradient(135deg, oklch(0.18 0.015 260 / 0.8), oklch(0.22 0.02 260 / 0.6))",
              }}
            >
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6 text-primary group-hover:shadow-glow-teal transition-premium"
                style={{ background: "oklch(0.65 0.18 190 / 0.15)" }}
              >
                {serviceIcons[service.id] ?? (
                  <span className="text-2xl">{service.icon}</span>
                )}
              </div>
              <h3 className="font-display font-bold text-xl text-foreground mb-3">
                {service.name}
              </h3>
              <p className="font-body text-muted-foreground text-sm leading-relaxed flex-1">
                {service.description}
              </p>
              <Link
                to="/services"
                data-ocid={`hero_services.learn_more.${i + 1}`}
                className="inline-flex items-center gap-1.5 mt-6 font-body text-sm font-semibold text-primary hover:gap-3 transition-premium"
              >
                Learn More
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
          ))}
        </div>
      </div>
    </section>
  );
}
