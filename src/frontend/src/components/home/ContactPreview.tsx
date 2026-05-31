import {
  CLINIC_ADDRESS,
  MAPS_URL,
  PHONE_NUMBER,
  WHATSAPP_NUMBER,
  workingHours,
} from "@/data/services";
import { motion } from "motion/react";

const todayIndex = new Date().getDay();
const dayOrder = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

export function ContactPreview() {
  return (
    <section
      data-ocid="contact_preview.section"
      className="py-24 px-4 bg-background"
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
            Find Us
          </span>
          <h2 className="font-display font-bold text-4xl md:text-5xl text-foreground mt-3 mb-4">
            Visit Happy Tooth
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Address & Actions */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass rounded-3xl p-8 border border-border/40 flex flex-col gap-5"
          >
            <div
              className="w-12 h-12 rounded-2xl flex items-center justify-center"
              style={{ background: "oklch(0.65 0.18 190 / 0.15)" }}
            >
              <svg
                viewBox="0 0 24 24"
                className="w-6 h-6 text-primary fill-none stroke-current stroke-2"
                aria-hidden={true}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
            </div>
            <div>
              <h3 className="font-display font-semibold text-foreground mb-2">
                Our Location
              </h3>
              <p className="font-body text-sm text-muted-foreground leading-relaxed">
                {CLINIC_ADDRESS}
              </p>
            </div>
            <div className="flex flex-col gap-2 mt-auto">
              <a
                href={`tel:${PHONE_NUMBER}`}
                data-ocid="contact_preview.call_button"
                className="inline-flex items-center gap-2 text-sm font-body font-semibold text-primary hover:underline transition-premium"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="w-4 h-4 fill-none stroke-current stroke-2"
                  aria-hidden={true}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                  />
                </svg>
                {PHONE_NUMBER}
              </a>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                data-ocid="contact_preview.whatsapp_button"
                className="inline-flex items-center gap-2 text-sm font-body font-semibold hover:underline transition-premium"
                style={{ color: "#22c55e" }}
              >
                <svg
                  viewBox="0 0 24 24"
                  className="w-4 h-4 fill-current"
                  aria-hidden={true}
                >
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                WhatsApp Us
              </a>
              <a
                href={MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                data-ocid="contact_preview.maps_button"
                className="inline-flex items-center gap-2 text-sm font-body font-semibold text-primary hover:underline transition-premium"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="w-4 h-4 fill-none stroke-current stroke-2"
                  aria-hidden={true}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"
                  />
                </svg>
                Get Directions
              </a>
            </div>
          </motion.div>

          {/* Working Hours */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="glass rounded-3xl p-8 border border-border/40"
          >
            <div
              className="w-12 h-12 rounded-2xl flex items-center justify-center mb-5"
              style={{ background: "oklch(0.65 0.18 190 / 0.15)" }}
            >
              <svg
                viewBox="0 0 24 24"
                className="w-6 h-6 text-primary fill-none stroke-current stroke-2"
                aria-hidden={true}
              >
                <circle cx="12" cy="12" r="9" />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 7v5l3 3"
                />
              </svg>
            </div>
            <h3 className="font-display font-semibold text-foreground mb-4">
              Working Hours
            </h3>
            <div className="space-y-2">
              {workingHours.map((wh, _i) => (
                <div
                  key={wh.day}
                  className={`flex justify-between items-center py-1.5 text-xs font-body border-b border-border/20 last:border-0 ${
                    dayOrder[todayIndex] === wh.day
                      ? "text-primary font-semibold"
                      : "text-muted-foreground"
                  }`}
                >
                  <span>{wh.day}</span>
                  <span>{wh.hours}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Map embed placeholder */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative overflow-hidden rounded-3xl border border-border/40 min-h-[320px]"
          >
            <a
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              data-ocid="contact_preview.map_link"
              className="block w-full h-full min-h-[320px] relative group"
            >
              <div
                className="w-full h-full min-h-[320px] flex flex-col items-center justify-center gap-4"
                style={{
                  background:
                    "linear-gradient(135deg, oklch(0.18 0.03 190), oklch(0.15 0.01 260), oklch(0.20 0.04 200))",
                }}
              >
                {/* Decorative map grid */}
                <div
                  aria-hidden
                  className="absolute inset-0 opacity-20"
                  style={{
                    backgroundImage:
                      "linear-gradient(oklch(0.65 0.18 190 / 0.3) 1px, transparent 1px), linear-gradient(90deg, oklch(0.65 0.18 190 / 0.3) 1px, transparent 1px)",
                    backgroundSize: "30px 30px",
                  }}
                />
                <div
                  className="relative z-10 w-16 h-16 rounded-full flex items-center justify-center shadow-glow-teal"
                  style={{
                    background: "oklch(0.65 0.18 190 / 0.2)",
                    border: "2px solid oklch(0.65 0.18 190 / 0.5)",
                  }}
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="w-8 h-8 text-primary fill-none stroke-current stroke-2"
                    aria-hidden={true}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                </div>
                <p className="relative z-10 font-display font-semibold text-foreground text-sm">
                  Happy Tooth Dental Clinic
                </p>
                <p className="relative z-10 font-body text-xs text-muted-foreground px-6 text-center">
                  Gole Ka Mandir Rd, Gwalior
                </p>
                <span className="relative z-10 font-body text-xs text-primary mt-1 group-hover:underline">
                  Open in Maps →
                </span>
              </div>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
