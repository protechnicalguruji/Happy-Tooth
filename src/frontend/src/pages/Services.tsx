import {
  WHATSAPP_NUMBER,
  generalServices,
  heroServices,
} from "@/data/services";
import type { Service } from "@/types";
import { Link } from "@tanstack/react-router";
import { motion } from "motion/react";

const serviceIcons: Record<string, React.ReactNode> = {
  "root-canal": (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      className="w-7 h-7"
      aria-hidden={true}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M9.75 3.104v5.714a2.25 2.25 0 0 1-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 0 1 4.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15M14.25 3.104c.251.023.501.05.75.082M19.8 15l-1.575 1.399A2.25 2.25 0 0 1 16.65 17h-9.3a2.25 2.25 0 0 1-1.575-.601L4.2 15m15.6 0-3.176-2.776A2.25 2.25 0 0 0 15 11.75V7.5a.75.75 0 0 0-.75-.75h-4.5a.75.75 0 0 0-.75.75v4.25a2.25 2.25 0 0 1-.624 1.574L4.2 15"
      />
    </svg>
  ),
  braces: (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      className="w-7 h-7"
      aria-hidden={true}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 6.75a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5ZM12 12.75a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5ZM12 18.75a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5Z"
      />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M6.75 12h10.5M4.5 6.75h3m-3 10.5h3m9-10.5h3m-3 10.5h3"
      />
    </svg>
  ),
  cleaning: (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      className="w-7 h-7"
      aria-hidden={true}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 3c2.755 0 5.455.232 8.083.678.533.09.917.556.917 1.096v1.044a2.25 2.25 0 0 1-.659 1.591l-5.432 5.432a2.25 2.25 0 0 0-.659 1.591v2.927a2.25 2.25 0 0 1-1.244 2.013L9.75 21v-6.568a2.25 2.25 0 0 0-.659-1.591L3.659 7.409A2.25 2.25 0 0 1 3 5.818V4.774c0-.54.384-1.006.917-1.096A48.32 48.32 0 0 1 12 3Z"
      />
    </svg>
  ),
  whitening: (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      className="w-7 h-7"
      aria-hidden={true}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M11.48 3.499a.562.562 0 0 1 1.04 0l2.125 5.111a.563.563 0 0 0 .475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 0 0-.182.557l1.285 5.385a.562.562 0 0 1-.84.61l-4.725-2.885a.562.562 0 0 0-.586 0L6.982 20.54a.562.562 0 0 1-.84-.61l1.285-5.386a.562.562 0 0 0-.182-.557l-4.204-3.602a.562.562 0 0 1 .321-.988l5.518-.442a.563.563 0 0 0 .475-.345L11.48 3.5Z"
      />
    </svg>
  ),
  crown: (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      className="w-7 h-7"
      aria-hidden={true}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M11.998 2.25 8.158 8.5l-5.908.862L6.25 13.21l-1.012 5.9 5.76-3.029 5.76 3.03L15.746 13.21l4-3.848-5.908-.862L11.998 2.25Z"
      />
    </svg>
  ),
  bridges: (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      className="w-7 h-7"
      aria-hidden={true}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M3.75 21h16.5M4.5 3h15M5.25 3v18m13.5-18v18M9 6.75h1.5m-1.5 3h1.5m-1.5 3h1.5m3-6H15m-1.5 3H15m-1.5 3H15M9 21v-3.375c0-.621.504-1.125 1.125-1.125h3.75c.621 0 1.125.504 1.125 1.125V21"
      />
    </svg>
  ),
  extraction: (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      className="w-7 h-7"
      aria-hidden={true}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 0 0-2.456 2.456Z"
      />
    </svg>
  ),
  scaling: (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      className="w-7 h-7"
      aria-hidden={true}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M9.75 3.104v5.714a2.25 2.25 0 0 1-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 0 1 4.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15M14.25 3.104c.251.023.501.05.75.082"
      />
    </svg>
  ),
  gingivitis: (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      className="w-7 h-7"
      aria-hidden={true}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z"
      />
    </svg>
  ),
  "gum-surgery": (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      className="w-7 h-7"
      aria-hidden={true}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="m3.75 13.5 10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75Z"
      />
    </svg>
  ),
};

const heroIconMap: Record<string, React.ReactNode> = {
  "dental-implants": (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      className="w-full h-full"
      aria-hidden={true}
    >
      <circle
        cx="32"
        cy="32"
        r="28"
        stroke="currentColor"
        strokeOpacity="0.15"
        strokeWidth="1"
      />
      <path
        d="M32 12c-5 0-9 4-9 9v6c0 1.5.5 3 1.5 4L28 37v11a2 2 0 0 0 4 0V37l3.5-6c1-1 1.5-2.5 1.5-4v-6c0-5-4-9-9-9Z"
        stroke="currentColor"
        strokeWidth="1.5"
        fill="currentColor"
        fillOpacity="0.08"
      />
      <path
        d="M26 18h12M24 24h16"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <circle cx="32" cy="14" r="2" fill="currentColor" fillOpacity="0.3" />
    </svg>
  ),
  "clear-aligners": (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      className="w-full h-full"
      aria-hidden={true}
    >
      <circle
        cx="32"
        cy="32"
        r="28"
        stroke="currentColor"
        strokeOpacity="0.15"
        strokeWidth="1"
      />
      <path
        d="M16 32c0-8.837 7.163-16 16-16s16 7.163 16 16"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M20 32c0-6.627 5.373-12 12-12s12 5.373 12 12"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeOpacity="0.4"
      />
      <path
        d="M24 32h16"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <circle
        cx="32"
        cy="32"
        r="4"
        stroke="currentColor"
        strokeWidth="1.5"
        fill="currentColor"
        fillOpacity="0.1"
      />
      <path
        d="M28 44l2 4 4-8 2 4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
  "smile-designing": (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      className="w-full h-full"
      aria-hidden={true}
    >
      <circle
        cx="32"
        cy="32"
        r="28"
        stroke="currentColor"
        strokeOpacity="0.15"
        strokeWidth="1"
      />
      <circle
        cx="32"
        cy="32"
        r="20"
        stroke="currentColor"
        strokeWidth="1.5"
        fill="currentColor"
        fillOpacity="0.05"
      />
      <path
        d="M22 30c0 5.523 4.477 10 10 10s10-4.477 10-10"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <circle cx="26" cy="26" r="2" fill="currentColor" />
      <circle cx="38" cy="26" r="2" fill="currentColor" />
      <path
        d="M26 34h12"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
        strokeOpacity="0.4"
      />
    </svg>
  ),
};

function HeroServiceCard({
  service,
  index,
}: { service: Service; index: number }) {
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(service.whatsappMsg ?? `Hi, I'm interested in ${service.name}. Can you share more details?`)}`;
  const descriptions: Record<string, string> = {
    "dental-implants":
      "Titanium implants fused directly to your jawbone create a permanent, stable foundation for a crown that looks and feels exactly like your natural tooth. Our digital implant planning ensures millimetre precision, with a 98% long-term success rate. The result is a lifelong restoration that preserves jawbone density and prevents the facial changes associated with tooth loss. Most patients resume normal activities within 24–48 hours.",
    "clear-aligners":
      "Our precision-fabricated, virtually invisible aligners use advanced 3D digital scanning to map your unique dental anatomy — no messy impressions needed. Each progressive aligner set gently guides your teeth into alignment on a customised schedule, removing whenever you eat, drink or clean. Most treatments complete in 6–18 months, with results that rival or surpass traditional orthodontics. Weekly check-ins via digital monitoring keep your progress on track.",
    "smile-designing":
      "A bespoke smile makeover begins with digital smile design — we model your ideal outcome before a single procedure begins. Our cosmetic team selects from ultra-thin porcelain veneers, advanced whitening, precision contouring and gum aesthetics to craft your perfect smile. Each element is tailored to your facial proportions, skin tone and personal aesthetic. The transformation is typically completed in just 2–3 visits, delivering results that last a decade or more.",
  };
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.6,
        delay: index * 0.15,
        ease: [0.16, 1, 0.3, 1],
      }}
      className="group relative glass rounded-2xl p-8 flex flex-col gap-6 transition-premium hover:shadow-glow-teal hover:border-primary/50 hover:scale-[1.02] cursor-default"
      data-ocid={`hero-service.card.${index + 1}`}
    >
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-premium pointer-events-none" />
      <div className="flex items-start justify-between">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-display font-semibold tracking-widest uppercase bg-primary/15 text-primary border border-primary/25">
          Signature
        </span>
        <div className="w-14 h-14 text-primary/70 opacity-80 group-hover:opacity-100 group-hover:text-primary transition-premium">
          {heroIconMap[service.id]}
        </div>
      </div>
      <div>
        <h3 className="text-2xl md:text-3xl font-display font-bold text-foreground mb-3 leading-tight group-hover:text-gradient-teal transition-premium">
          {service.name}
        </h3>
        <p className="text-muted-foreground leading-relaxed text-sm md:text-base">
          {descriptions[service.id] ?? service.description}
        </p>
      </div>
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-auto inline-flex items-center gap-2 px-5 py-3 rounded-xl gradient-teal text-primary-foreground font-display font-semibold text-sm transition-premium hover:opacity-90 hover:shadow-glow-teal w-fit"
        data-ocid={`hero-service.whatsapp_button.${index + 1}`}
      >
        <svg
          className="w-4 h-4"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden={true}
        >
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
        </svg>
        WhatsApp Consultation
      </a>
    </motion.div>
  );
}

function GeneralServiceCard({
  service,
  index,
}: { service: Service; index: number }) {
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`Hi, I'm interested in ${service.name}. Can you share more details?`)}`;
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.5,
        delay: (index % 5) * 0.08,
        ease: [0.16, 1, 0.3, 1],
      }}
      className="group glass-sm rounded-xl p-6 flex flex-col gap-4 transition-premium hover:border-primary/40 hover:bg-primary/5 cursor-default"
      data-ocid={`general-service.card.${index + 1}`}
    >
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary transition-premium group-hover:bg-primary/20 group-hover:border-primary/40 shrink-0">
          {serviceIcons[service.id] ?? (
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              className="w-6 h-6"
              aria-hidden={true}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 6.75a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5ZM12 12.75a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5ZM12 18.75a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5Z"
              />
            </svg>
          )}
        </div>
        <h3 className="font-display font-semibold text-foreground text-base leading-snug">
          {service.name}
        </h3>
      </div>
      <p className="text-muted-foreground text-sm leading-relaxed line-clamp-2">
        {service.description}
      </p>
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-auto inline-flex items-center gap-1.5 text-primary text-xs font-display font-semibold transition-premium hover:gap-2.5 group-hover:text-primary"
        data-ocid={`general-service.whatsapp_link.${index + 1}`}
      >
        <svg
          className="w-3.5 h-3.5"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden={true}
        >
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
        </svg>
        Book via WhatsApp
        <svg
          className="w-3.5 h-3.5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden={true}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"
          />
        </svg>
      </a>
    </motion.div>
  );
}

export function ServicesPage() {
  const whatsappBase = `https://wa.me/${WHATSAPP_NUMBER}`;
  return (
    <div className="min-h-screen bg-background" data-ocid="services.page">
      {/* PAGE HERO */}
      <section
        className="relative pt-24 pb-20 overflow-hidden"
        data-ocid="services.hero.section"
      >
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] rounded-full bg-primary/8 blur-[120px]" />
          <div className="absolute top-1/3 right-0 w-96 h-96 rounded-full bg-accent/5 blur-[100px]" />
        </div>
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-display font-semibold tracking-widest uppercase glass border border-primary/30 text-primary mb-8">
              <svg
                className="w-3 h-3"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden={true}
              >
                <path
                  fillRule="evenodd"
                  d="M9 4.5a.75.75 0 0 1 .721.544l.813 2.846a3.75 3.75 0 0 0 2.576 2.576l2.846.813a.75.75 0 0 1 0 1.442l-2.846.813a3.75 3.75 0 0 0-2.576 2.576l-.813 2.846a.75.75 0 0 1-1.442 0l-.813-2.846a3.75 3.75 0 0 0-2.576-2.576l-2.846-.813a.75.75 0 0 1 0-1.442l2.846-.813A3.75 3.75 0 0 0 7.466 7.89l.813-2.846A.75.75 0 0 1 9 4.5Zm9-3a.75.75 0 0 1 .728.568l.258 1.036a2.25 2.25 0 0 0 1.61 1.61l1.036.258a.75.75 0 0 1 0 1.456l-1.036.258a2.25 2.25 0 0 0-1.61 1.61l-.258 1.036a.75.75 0 0 1-1.456 0l-.258-1.036a2.25 2.25 0 0 0-1.61-1.61l-1.036-.258a.75.75 0 0 1 0-1.456l1.036-.258a2.25 2.25 0 0 0 1.61-1.61l.258-1.036A.75.75 0 0 1 18 1.5Z"
                  clipRule="evenodd"
                />
              </svg>
              13 Treatments Available
            </span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-4xl sm:text-5xl md:text-6xl font-display font-bold leading-tight tracking-tight text-foreground mb-6"
          >
            World-Class Dental <span className="block">Treatments</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto leading-relaxed"
          >
            Advanced technology. Pain-free procedures.{" "}
            <span className="text-gradient-teal font-semibold">
              Transformational results.
            </span>
          </motion.p>
        </div>
      </section>

      {/* SIGNATURE TREATMENTS */}
      <section
        className="py-20 bg-muted/30"
        data-ocid="services.signature.section"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="text-center mb-14"
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
              Signature Treatments
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Our flagship procedures — each refined with advanced technology
              and precision for outcomes that exceed expectations.
            </p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {heroServices.map((service, i) => (
              <HeroServiceCard key={service.id} service={service} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* COMPLETE DENTAL CARE GRID */}
      <section
        className="py-20 bg-background"
        data-ocid="services.general.section"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="text-center mb-14"
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
              Complete Dental Care
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              A full spectrum of dental services — from preventive care to
              complex reconstructions — all delivered with precision and
              compassion.
            </p>
          </motion.div>
          <div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
            data-ocid="services.general.list"
          >
            {generalServices.map((service, i) => (
              <GeneralServiceCard
                key={service.id}
                service={service}
                index={i}
              />
            ))}
          </div>
        </div>
      </section>

      {/* TECHNOLOGY CALLOUT */}
      <section className="py-10" data-ocid="services.technology.callout">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="relative glass rounded-2xl px-8 py-8 md:py-10 flex flex-col md:flex-row items-center justify-between gap-6 overflow-hidden"
          >
            <div className="absolute inset-0 gradient-teal opacity-8 pointer-events-none" />
            <div className="absolute -right-12 -top-12 w-48 h-48 rounded-full bg-primary/10 blur-3xl pointer-events-none" />
            <div className="relative flex items-center gap-5">
              <div className="w-14 h-14 rounded-xl bg-primary/20 border border-primary/30 flex items-center justify-center text-primary shrink-0">
                <svg
                  className="w-7 h-7"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  aria-hidden={true}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9.75 3.104v5.714a2.25 2.25 0 0 1-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 0 1 4.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15M14.25 3.104c.251.023.501.05.75.082M19.8 15l-1.575 1.399A2.25 2.25 0 0 1 16.65 17h-9.3a2.25 2.25 0 0 1-1.575-.601L4.2 15m15.6 0-3.176-2.776A2.25 2.25 0 0 0 15 11.75V7.5a.75.75 0 0 0-.75-.75h-4.5a.75.75 0 0 0-.75.75v4.25a2.25 2.25 0 0 1-.624 1.574L4.2 15"
                  />
                </svg>
              </div>
              <div>
                <h3 className="font-display font-bold text-foreground text-xl mb-1">
                  Powered by Advanced Technology
                </h3>
                <p className="text-muted-foreground text-sm max-w-md">
                  Digital X-rays, 3D CBCT imaging, intraoral scanners and
                  laser-assisted procedures — our clinic runs on the same
                  technology used by leading global dental centres.
                </p>
              </div>
            </div>
            <Link
              to="/technology"
              className="relative inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-primary/40 text-primary font-display font-semibold text-sm transition-premium hover:bg-primary/10 hover:border-primary/70 shrink-0"
              data-ocid="services.technology.link"
            >
              Explore Technology
              <svg
                className="w-4 h-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden={true}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"
                />
              </svg>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* BOOK CTA */}
      <section className="py-24" data-ocid="services.cta.section">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="relative glass rounded-3xl px-8 sm:px-14 py-14 text-center overflow-hidden"
          >
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-primary/10 via-transparent to-accent/5 pointer-events-none" />
            <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-80 h-80 rounded-full bg-primary/10 blur-[80px] pointer-events-none" />
            <div className="relative">
              <span className="inline-block w-10 h-1 gradient-teal rounded-full mb-8" />
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-foreground mb-5 leading-tight">
                Ready to Start Your{" "}
                <span className="text-gradient-teal">Smile Journey?</span>
              </h2>
              <p className="text-muted-foreground text-base md:text-lg mb-10 max-w-xl mx-auto leading-relaxed">
                Same-day appointments available. Speak directly with our
                specialist and get personalised treatment options — no
                obligation, no pressure.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <a
                  href={`${whatsappBase}?text=${encodeURIComponent("Hi, I'd like to know more about your dental treatments.")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 px-8 py-4 rounded-xl gradient-teal text-primary-foreground font-display font-bold text-sm transition-premium hover:opacity-90 hover:shadow-glow-teal w-full sm:w-auto justify-center"
                  data-ocid="services.cta.whatsapp_button"
                >
                  <svg
                    className="w-5 h-5"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden={true}
                  >
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
                  </svg>
                  WhatsApp Consultation
                </a>
                <Link
                  to="/book"
                  className="inline-flex items-center gap-2 px-8 py-4 rounded-xl glass border border-border text-foreground font-display font-semibold text-sm transition-premium hover:border-primary/50 hover:text-primary w-full sm:w-auto justify-center"
                  data-ocid="services.cta.book_button"
                >
                  <svg
                    className="w-4.5 h-4.5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    aria-hidden={true}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5"
                    />
                  </svg>
                  Book Appointment
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
