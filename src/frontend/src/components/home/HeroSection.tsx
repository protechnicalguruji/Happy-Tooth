import { Link } from "@tanstack/react-router";
import { motion } from "motion/react";

const WHATSAPP_URL = "https://wa.me/918765306258";
const CALL_URL = "tel:+918765306258";

const stats = [
  { label: "Happy Patients", value: "1000+" },
  { label: "Years Experience", value: "15+" },
  { label: "Pain-Free", value: "100%" },
];

export function HeroSection() {
  const scrollToTrust = () => {
    document
      .getElementById("trust-bar")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      data-ocid="hero.section"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
      style={{
        background:
          "radial-gradient(ellipse 90% 70% at 50% -10%, oklch(0.40 0.16 190 / 0.55) 0%, transparent 60%), radial-gradient(ellipse 60% 50% at 80% 80%, oklch(0.35 0.14 190 / 0.28) 0%, transparent 50%), linear-gradient(160deg, oklch(0.10 0.01 260) 0%, oklch(0.145 0.01 260) 60%, oklch(0.12 0.015 200) 100%)",
      }}
    >
      {/* Ambient orbs */}
      <div aria-hidden={true} className="pointer-events-none absolute inset-0">
        <div
          className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full"
          style={{
            background:
              "radial-gradient(circle, oklch(0.65 0.18 190 / 0.4) 0%, transparent 70%)",
            filter: "blur(60px)",
            opacity: 0.35,
          }}
        />
        <div
          className="absolute bottom-1/4 right-1/4 w-[300px] h-[300px] rounded-full"
          style={{
            background:
              "radial-gradient(circle, oklch(0.72 0.15 75 / 0.5) 0%, transparent 70%)",
            filter: "blur(40px)",
            opacity: 0.18,
          }}
        />
      </div>

      {/* Main content */}
      <div className="relative z-10 flex flex-col items-center text-center px-4 max-w-5xl mx-auto pt-24 pb-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/30 bg-primary/10 text-primary text-sm font-body mb-8 backdrop-blur-sm"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
          Advanced Dental Care · Gwalior
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="font-display font-bold text-5xl sm:text-6xl md:text-7xl lg:text-8xl tracking-tight leading-none text-foreground mb-6"
        >
          Happy{" "}
          <span
            className="text-gradient-teal"
            style={{
              background:
                "linear-gradient(135deg, oklch(0.75 0.18 190), oklch(0.55 0.2 200))",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Tooth
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="font-body text-lg sm:text-xl md:text-2xl text-muted-foreground max-w-2xl mb-10 leading-relaxed"
        >
          Pain-free treatments. Advanced technology.{" "}
          <span className="text-foreground/80">Transformational smiles.</span>
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="flex flex-col sm:flex-row gap-3 mb-16 w-full sm:w-auto"
        >
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            data-ocid="hero.whatsapp_button"
            className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full font-body font-semibold text-base transition-premium shadow-glow-teal"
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
          <a
            href={CALL_URL}
            data-ocid="hero.call_button"
            className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full font-body font-semibold text-base transition-premium border border-primary/40 bg-primary/10 text-primary hover:bg-primary/20"
          >
            <svg
              viewBox="0 0 24 24"
              className="w-5 h-5 fill-none stroke-current stroke-2"
              aria-hidden={true}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
              />
            </svg>
            Call Clinic
          </a>
          <Link
            to="/book"
            data-ocid="hero.book_button"
            className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full font-body font-semibold text-base transition-premium border border-border/60 bg-transparent text-foreground hover:border-primary/50 hover:text-primary"
          >
            Book Appointment
          </Link>
        </motion.div>

        {/* Stat badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.65 }}
          className="flex flex-wrap justify-center gap-3"
        >
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              data-ocid={`hero.stat_badge.${i + 1}`}
              className="glass px-5 py-3 rounded-2xl flex flex-col items-center"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <span
                className="font-display font-bold text-2xl"
                style={{
                  background:
                    "linear-gradient(135deg, oklch(0.75 0.18 190), oklch(0.55 0.2 200))",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                {stat.value}
              </span>
              <span className="font-body text-xs text-muted-foreground mt-0.5">
                {stat.label}
              </span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <button
        type="button"
        onClick={scrollToTrust}
        aria-label="Scroll down"
        data-ocid="hero.scroll_button"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-muted-foreground hover:text-primary transition-premium animate-bounce"
      >
        <span className="font-body text-xs tracking-widest uppercase">
          Explore
        </span>
        <svg
          viewBox="0 0 24 24"
          className="w-5 h-5 fill-none stroke-current stroke-2"
          aria-hidden={true}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </button>
    </section>
  );
}
