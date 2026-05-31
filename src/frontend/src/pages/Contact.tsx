import { Button } from "@/components/ui/button";
import {
  CLINIC_ADDRESS,
  MAPS_URL,
  PHONE_NUMBER,
  WHATSAPP_NUMBER,
  workingHours,
} from "@/data/services";
import {
  AlertTriangle,
  Clock,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
} from "lucide-react";
import { motion } from "motion/react";
import { SiWhatsapp } from "react-icons/si";

const DAYS = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

const detailedHours: {
  day: string;
  morning: string;
  evening: string | null;
}[] = [
  {
    day: "Monday",
    morning: "10:30 AM – 3:00 PM",
    evening: "5:00 PM – 8:30 PM",
  },
  {
    day: "Tuesday",
    morning: "10:30 AM – 3:00 PM",
    evening: "5:00 PM – 8:30 PM",
  },
  {
    day: "Wednesday",
    morning: "10:30 AM – 3:00 PM",
    evening: "5:30 PM – 8:30 PM",
  },
  {
    day: "Thursday",
    morning: "10:30 AM – 3:00 PM",
    evening: "5:00 PM – 8:30 PM",
  },
  {
    day: "Friday",
    morning: "10:30 AM – 2:30 PM",
    evening: "5:30 PM – 9:00 PM",
  },
  {
    day: "Saturday",
    morning: "10:30 AM – 3:00 PM",
    evening: "5:30 PM – 8:30 PM",
  },
  { day: "Sunday", morning: "10:30 AM – 2:30 PM", evening: null },
];

const contactCards = [
  {
    icon: Phone,
    title: "Call Us",
    detail: "87653 06258",
    subtext: "Speak directly with our team",
    href: `tel:${PHONE_NUMBER}`,
    cta: "Call Now",
    color: "from-primary/20 to-primary/5",
  },
  {
    icon: SiWhatsapp,
    title: "WhatsApp",
    detail: "87653 06258",
    subtext: "Chat with us instantly",
    href: `https://wa.me/${WHATSAPP_NUMBER}`,
    cta: "Chat on WhatsApp",
    color: "from-[oklch(0.55_0.2_145/0.2)] to-[oklch(0.55_0.2_145/0.05)]",
  },
  {
    icon: MapPin,
    title: "Visit Us",
    detail: "Morar, Gwalior",
    subtext: CLINIC_ADDRESS,
    href: MAPS_URL,
    cta: "Get Directions",
    color: "from-accent/20 to-accent/5",
  },
];

export function ContactPage() {
  const todayName = DAYS[new Date().getDay()];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <section className="relative py-28 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/4 w-[600px] h-[600px] rounded-full bg-primary/5 blur-[120px]" />
          <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] rounded-full bg-accent/5 blur-[100px]" />
        </div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <span className="inline-block text-primary font-display text-sm font-semibold tracking-[0.2em] uppercase mb-5">
              Contact Us
            </span>
            <h1 className="font-display text-5xl md:text-7xl font-bold text-foreground mb-6 leading-tight">
              Get In{" "}
              <span className="text-primary relative">
                Touch
                <span className="absolute -bottom-1 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary to-transparent" />
              </span>
            </h1>
            <p className="text-muted-foreground text-lg md:text-xl max-w-xl mx-auto">
              We're here for you —{" "}
              <span className="text-foreground font-medium">
                same day appointments available
              </span>
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Cards */}
      <section className="py-12 px-4">
        <div className="container mx-auto max-w-5xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {contactCards.map((card, i) => {
              const Icon = card.icon;
              return (
                <motion.div
                  key={card.title}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.12 }}
                  className="group glass rounded-2xl p-8 flex flex-col items-center text-center gap-4 hover:shadow-glow-teal transition-all duration-500 border border-border/50 hover:border-primary/40"
                  data-ocid={`contact.card.${i + 1}`}
                >
                  <div
                    className={`w-14 h-14 rounded-xl bg-gradient-to-br ${card.color} flex items-center justify-center mb-1 group-hover:scale-110 transition-transform duration-300`}
                  >
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-muted-foreground text-xs font-semibold tracking-widest uppercase mb-1">
                      {card.title}
                    </p>
                    <p className="font-display text-xl font-bold text-foreground">
                      {card.detail}
                    </p>
                    <p className="text-muted-foreground text-sm mt-1 leading-relaxed">
                      {card.subtext}
                    </p>
                  </div>
                  <Button
                    asChild
                    variant="outline"
                    className="mt-2 w-full border-primary/30 hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-300"
                    data-ocid={`contact.card.cta.${i + 1}`}
                  >
                    <a
                      href={card.href}
                      target={
                        card.href.startsWith("http") ? "_blank" : undefined
                      }
                      rel="noreferrer"
                    >
                      {card.cta}
                    </a>
                  </Button>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Working Hours + Map */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-5xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
            {/* Hours table */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-primary/15 flex items-center justify-center">
                  <Clock className="w-5 h-5 text-primary" />
                </div>
                <h2 className="font-display text-2xl font-bold text-foreground">
                  Working Hours
                </h2>
              </div>
              <div className="glass rounded-2xl border border-border/50 overflow-hidden">
                <table className="w-full" data-ocid="contact.hours_table">
                  <thead>
                    <tr className="border-b border-border/50">
                      <th className="py-3 px-5 text-left text-xs font-semibold tracking-widest uppercase text-muted-foreground">
                        Day
                      </th>
                      <th className="py-3 px-5 text-left text-xs font-semibold tracking-widest uppercase text-muted-foreground">
                        Morning
                      </th>
                      <th className="py-3 px-5 text-left text-xs font-semibold tracking-widest uppercase text-muted-foreground">
                        Evening
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {detailedHours.map((row, i) => {
                      const isToday = row.day === todayName;
                      return (
                        <tr
                          key={row.day}
                          className={`border-b border-border/30 last:border-0 transition-colors ${
                            isToday
                              ? "bg-primary/10"
                              : i % 2 === 0
                                ? "bg-transparent"
                                : "bg-muted/20"
                          }`}
                          data-ocid={`contact.hours.${i + 1}`}
                        >
                          <td className="py-3 px-5">
                            <span
                              className={`font-display font-semibold text-sm ${isToday ? "text-primary" : "text-foreground"}`}
                            >
                              {row.day}
                              {isToday && (
                                <span className="ml-2 text-[10px] bg-primary/20 text-primary px-2 py-0.5 rounded-full font-bold tracking-wide">
                                  Today
                                </span>
                              )}
                            </span>
                          </td>
                          <td className="py-3 px-5 text-sm text-muted-foreground">
                            {row.morning}
                          </td>
                          <td className="py-3 px-5 text-sm text-muted-foreground">
                            {row.evening ?? (
                              <span className="text-muted-foreground/50 italic">
                                —
                              </span>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
                <div className="px-5 py-3 border-t border-border/30 bg-destructive/5">
                  <p className="text-xs text-muted-foreground flex items-center gap-2">
                    <AlertTriangle className="w-3.5 h-3.5 text-destructive" />
                    <span>
                      <strong className="text-foreground">Emergency:</strong>{" "}
                      Call anytime — we'll do our best to assist
                    </span>
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Map */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-primary/15 flex items-center justify-center">
                  <Navigation className="w-5 h-5 text-primary" />
                </div>
                <h2 className="font-display text-2xl font-bold text-foreground">
                  Find Us
                </h2>
              </div>
              <div className="glass rounded-2xl border border-border/50 overflow-hidden p-2 shadow-glow-teal">
                <div className="rounded-xl overflow-hidden aspect-[4/3] relative bg-muted/30">
                  <iframe
                    title="Happy Tooth Location"
                    src="https://maps.google.com/maps?q=Gole+Ka+Mandir+Rd,+Hanuman+Nagar,+Morar,+Gwalior,+MP+474005&output=embed&z=15"
                    className="w-full h-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    data-ocid="contact.map"
                  />
                </div>
                <div className="p-4 flex items-center justify-between gap-3">
                  <p className="text-sm text-muted-foreground leading-snug">
                    {CLINIC_ADDRESS}
                  </p>
                  <Button
                    asChild
                    size="sm"
                    variant="outline"
                    className="shrink-0 border-primary/30 hover:bg-primary hover:text-primary-foreground hover:border-primary"
                    data-ocid="contact.directions_button"
                  >
                    <a href={MAPS_URL} target="_blank" rel="noreferrer">
                      <MapPin className="w-3.5 h-3.5 mr-1" />
                      Directions
                    </a>
                  </Button>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Emergency CTA */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative rounded-3xl overflow-hidden border border-destructive/30"
            data-ocid="contact.emergency_section"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-destructive/15 via-background to-primary/10" />
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-destructive/50 to-transparent" />
            <div className="relative z-10 p-10 md:p-14 flex flex-col md:flex-row items-center gap-8">
              <div className="w-16 h-16 rounded-2xl bg-destructive/20 border border-destructive/30 flex items-center justify-center shrink-0">
                <AlertTriangle className="w-8 h-8 text-destructive" />
              </div>
              <div className="flex-1 text-center md:text-left">
                <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-2">
                  Dental <span className="text-destructive">Emergency?</span>
                </h2>
                <p className="text-muted-foreground text-base mb-1">
                  Call us immediately:{" "}
                  <strong className="text-foreground">87653 06258</strong>
                </p>
                <p className="text-muted-foreground text-sm">
                  Available for urgent cases during working hours
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3 shrink-0">
                <Button
                  asChild
                  size="lg"
                  className="bg-destructive hover:bg-destructive/90 text-white font-semibold gap-2 shadow-lg hover:shadow-destructive/25 transition-all"
                  data-ocid="contact.emergency_call_button"
                >
                  <a href={`tel:${PHONE_NUMBER}`}>
                    <Phone className="w-4 h-4" />
                    Call Now
                  </a>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="border-[oklch(0.55_0.2_145/0.4)] text-foreground hover:bg-[oklch(0.55_0.2_145/0.15)] hover:border-[oklch(0.55_0.2_145/0.6)] font-semibold gap-2 transition-all"
                  data-ocid="contact.emergency_whatsapp_button"
                >
                  <a
                    href={`https://wa.me/${WHATSAPP_NUMBER}?text=Emergency%3A%20I%20need%20urgent%20dental%20care`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <SiWhatsapp className="w-4 h-4" />
                    WhatsApp
                  </a>
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
