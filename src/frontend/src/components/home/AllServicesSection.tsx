import { generalServices } from "@/data/services";
import { Link } from "@tanstack/react-router";
import { motion } from "motion/react";

export function AllServicesSection() {
  return (
    <section
      data-ocid="all_services.section"
      className="py-24 px-4"
      style={{ background: "oklch(0.165 0.012 260)" }}
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="font-body text-primary text-sm tracking-widest uppercase font-medium">
            All Treatments
          </span>
          <h2 className="font-display font-bold text-4xl md:text-5xl text-foreground mt-3 mb-4">
            Complete Dental Care
          </h2>
          <p className="font-body text-muted-foreground text-lg max-w-xl mx-auto">
            From routine cleanings to complex surgeries — every service under
            one roof.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {generalServices.map((service, i) => (
            <motion.div
              key={service.id}
              data-ocid={`all_services.item.${i + 1}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: (i % 5) * 0.07 }}
            >
              <Link
                to="/services"
                className="group flex flex-col items-start gap-3 p-5 rounded-2xl border border-border/30 bg-card/50 hover:border-primary/40 hover:bg-card/80 transition-premium h-full"
              >
                <span className="text-2xl" aria-hidden={true}>
                  {service.icon}
                </span>
                <span className="font-display font-semibold text-sm text-foreground group-hover:text-primary transition-premium leading-tight">
                  {service.name}
                </span>
              </Link>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center mt-10"
        >
          <Link
            to="/services"
            data-ocid="all_services.view_all_button"
            className="inline-flex items-center gap-2 font-body font-semibold text-primary hover:gap-4 transition-premium text-sm"
          >
            Explore All Services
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
      </div>
    </section>
  );
}
