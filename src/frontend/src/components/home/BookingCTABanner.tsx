import { Link } from "@tanstack/react-router";
import { motion } from "motion/react";

const WHATSAPP_URL = "https://wa.me/918765306258";

export function BookingCTABanner() {
  return (
    <motion.section
      data-ocid="booking_cta.section"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
      className="py-20 px-4 mx-4 my-12 rounded-3xl overflow-hidden relative"
      style={{
        background:
          "linear-gradient(135deg, oklch(0.22 0.05 190 / 0.9) 0%, oklch(0.18 0.02 260 / 0.95) 50%, oklch(0.20 0.04 200 / 0.9) 100%)",
        border: "1px solid oklch(0.65 0.18 190 / 0.3)",
        backdropFilter: "blur(20px)",
      }}
    >
      {/* Glow */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 60% at 50% 50%, oklch(0.65 0.18 190 / 0.12) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 text-center max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/30 bg-primary/10 text-primary text-xs font-body mb-6"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
          Same Day Appointments Available
        </motion.div>

        <h2 className="font-display font-bold text-4xl md:text-5xl text-foreground mb-4">
          Book Your Free Consultation Today
        </h2>
        <p className="font-body text-muted-foreground text-lg mb-10 max-w-xl mx-auto">
          Take the first step toward your dream smile. Our specialists are ready
          to create your personalized treatment plan.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            data-ocid="booking_cta.whatsapp_button"
            className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full font-body font-semibold text-base transition-premium shadow-glow-teal"
            style={{
              background: "linear-gradient(135deg, #22c55e, #16a34a)",
              color: "#fff",
            }}
          >
            <svg
              viewBox="0 0 24 24"
              className="w-5 h-5 fill-current"
              aria-hidden={true}
            >
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            WhatsApp Consultation
          </a>
          <Link
            to="/book"
            data-ocid="booking_cta.book_button"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full font-body font-semibold text-base transition-premium border border-primary/50 bg-primary/10 text-primary hover:bg-primary/20"
          >
            Book Appointment
          </Link>
        </div>
      </div>
    </motion.section>
  );
}
