import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import { motion } from "motion/react";

interface Equipment {
  id: number;
  title: string;
  description: string;
  iconPath: string;
  gradient: string;
}

const equipmentList: Equipment[] = [
  {
    id: 1,
    title: "Digital X-Ray Technology",
    description:
      "Our digital radiography delivers 90% less radiation than traditional X-rays with instant, crystal-clear images for precise diagnosis.",
    iconPath: "M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5",
    gradient: "from-teal-500/20 to-cyan-500/10",
  },
  {
    id: 2,
    title: "Intraoral Camera",
    description:
      "Miniature HD cameras allow us to show you exactly what we see inside your mouth, making diagnosis transparent and interactive.",
    iconPath:
      "M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0zM21 10.5C21 17.12 12 23 12 23S3 17.12 3 10.5a9 9 0 1 1 18 0z",
    gradient: "from-cyan-500/20 to-teal-500/10",
  },
  {
    id: 3,
    title: "Laser Dentistry",
    description:
      "Advanced laser technology enables precise, minimally invasive procedures with faster healing, reduced bleeding, and minimal discomfort.",
    iconPath:
      "M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41",
    gradient: "from-emerald-500/20 to-teal-500/10",
  },
  {
    id: 4,
    title: "Ultrasonic Scalers",
    description:
      "High-frequency vibrations remove tartar gently and thoroughly — far more effective and comfortable than traditional hand scaling.",
    iconPath: "M3 12h4l3-9 4 18 3-9h4",
    gradient: "from-teal-500/20 to-emerald-500/10",
  },
  {
    id: 5,
    title: "Advanced Sterilization",
    description:
      "Hospital-grade autoclave sterilization ensures every instrument is completely sterile. Your safety is our highest priority.",
    iconPath: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z",
    gradient: "from-cyan-500/20 to-sky-500/10",
  },
  {
    id: 6,
    title: "Digital Smile Design",
    description:
      "See your new smile before treatment begins. We use specialized software to design and preview your smile transformation digitally.",
    iconPath:
      "M8 14s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01M22 12c0 5.52-4.48 10-10 10S2 17.52 2 12 6.48 2 12 2s10 4.48 10 10z",
    gradient: "from-sky-500/20 to-teal-500/10",
  },
];

interface Benefit {
  id: number;
  label: string;
  description: string;
  iconPath: string;
}

const benefits: Benefit[] = [
  {
    id: 1,
    label: "Faster Treatment",
    description: "Advanced tools cut procedure time significantly.",
    iconPath: "M13 2L3 14h9l-1 8 10-12h-9l1-8z",
  },
  {
    id: 2,
    label: "Less Pain",
    description: "Precision tech means less drilling, less discomfort.",
    iconPath:
      "M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z",
  },
  {
    id: 3,
    label: "More Precise",
    description: "Digital imaging reveals what the naked eye misses.",
    iconPath: "M22 11.08V12a10 10 0 1 1-5.93-9.14M22 4L12 14.01l-3-3",
  },
  {
    id: 4,
    label: "Safer Procedures",
    description: "Hospital-grade sterilization and radiation reduction.",
    iconPath: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z",
  },
];

interface Milestone {
  year: string;
  tech: string;
}

const milestones: Milestone[] = [
  { year: "2018", tech: "Digital X-Ray Suite Installed" },
  { year: "2019", tech: "Intraoral Camera System" },
  { year: "2020", tech: "Ultrasonic Scaler Technology" },
  { year: "2021", tech: "Laser Dentistry Unit" },
  { year: "2022", tech: "Digital Smile Design Software" },
  { year: "2024", tech: "Advanced Sterilization Protocols" },
];

export function TechnologyPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* ── HERO ── */}
      <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden">
        {/* animated orbs */}
        <div className="absolute inset-0 pointer-events-none">
          <div
            className="absolute top-1/4 left-1/4 w-80 h-80 rounded-full opacity-20 blur-3xl"
            style={{
              background: "oklch(0.65 0.18 190)",
              animation: "pulse 6s ease-in-out infinite",
            }}
          />
          <div
            className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full opacity-10 blur-3xl"
            style={{
              background: "oklch(0.55 0.15 200)",
              animation: "pulse 8s ease-in-out infinite 2s",
            }}
          />
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full opacity-15 blur-2xl"
            style={{
              background: "oklch(0.72 0.18 185)",
              animation: "pulse 5s ease-in-out infinite 1s",
            }}
          />
        </div>

        {/* hero content */}
        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="inline-block text-sm font-display font-medium tracking-[0.25em] uppercase text-primary mb-6 glass-sm px-4 py-2 rounded-full">
              Innovation &amp; Precision
            </span>
            <h1 className="font-display font-bold text-5xl md:text-7xl leading-[1.05] mb-6">
              <span className="text-gradient-teal">Advanced Dental</span>
              <br />
              <span className="text-foreground">Technology</span>
            </h1>
            <p className="text-xl md:text-2xl font-display font-light tracking-widest text-muted-foreground">
              Precision.&nbsp;&nbsp;Comfort.&nbsp;&nbsp;Innovation.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── INTRO ── */}
      <section className="py-24 px-6" data-ocid="tech.intro_section">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="text-center mb-16"
          >
            <h2 className="font-display font-bold text-3xl md:text-5xl text-foreground mb-6">
              We Invest in Technology So{" "}
              <span className="text-gradient-teal">You Don't Feel Pain</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              At Happy Tooth, we believe that advanced technology is the
              foundation of excellent patient care. Every piece of equipment is
              chosen for precision, comfort, and safety.
            </p>
          </motion.div>

          {/* stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                stat: "Digital X-Rays",
                detail: "90% less radiation",
                icon: "M9 3H5a2 2 0 0 0-2 2v4m6-6h10a2 2 0 0 1 2 2v4M9 3v18m0 0h10a2 2 0 0 0 2-2V9M9 21H5a2 2 0 0 1-2-2V9m0 0h18",
              },
              {
                stat: "Laser Treatment",
                detail: "Virtually painless",
                icon: "M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2",
              },
              {
                stat: "3D Scanning",
                detail: "Millimetre precision",
                icon: "M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z",
              },
            ].map((item, i) => (
              <motion.div
                key={item.stat}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: i * 0.12,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="glass rounded-2xl p-8 text-center group hover:shadow-glow-teal transition-premium"
                data-ocid={`tech.stat.item.${i + 1}`}
              >
                <div className="w-14 h-14 rounded-2xl gradient-teal flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-premium">
                  <svg
                    className="w-7 h-7 text-primary-foreground"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1.5}
                    viewBox="0 0 24 24"
                    aria-hidden={true}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d={item.icon}
                    />
                  </svg>
                </div>
                <div className="font-display font-bold text-xl text-foreground mb-1">
                  {item.stat}
                </div>
                <div className="text-muted-foreground text-sm">
                  {item.detail}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── EQUIPMENT SHOWCASE ── */}
      <section
        className="py-24 px-6 bg-muted/30"
        data-ocid="tech.equipment_section"
      >
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-center mb-16"
          >
            <h2 className="font-display font-bold text-3xl md:text-5xl text-foreground mb-4">
              Our <span className="text-gradient-teal">Equipment</span>
            </h2>
            <p className="text-muted-foreground text-lg">
              World-class tools for world-class smiles.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {equipmentList.map((item, i) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: i * 0.1,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="glass rounded-3xl p-8 group hover:shadow-glow-teal transition-premium cursor-default"
                data-ocid={`tech.equipment.item.${item.id}`}
              >
                {/* icon */}
                <div
                  className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${item.gradient} border border-primary/20 flex items-center justify-center mb-6 group-hover:scale-105 transition-premium`}
                >
                  <svg
                    className="w-8 h-8"
                    fill="none"
                    stroke="oklch(0.65 0.18 190)"
                    strokeWidth={1.5}
                    viewBox="0 0 24 24"
                    aria-hidden={true}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d={item.iconPath}
                    />
                  </svg>
                </div>
                <h3 className="font-display font-bold text-lg text-foreground mb-3 group-hover:text-primary transition-colors duration-300">
                  {item.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {item.description}
                </p>

                {/* subtle line accent */}
                <div
                  className="mt-6 h-[1px] w-0 group-hover:w-full transition-all duration-500 ease-out rounded-full"
                  style={{
                    background:
                      "linear-gradient(90deg, oklch(0.65 0.18 190), transparent)",
                  }}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHY IT MATTERS ── */}
      <section className="py-24 px-6" data-ocid="tech.benefits_section">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-center mb-16"
          >
            <h2 className="font-display font-bold text-3xl md:text-5xl text-foreground">
              Better Technology ={" "}
              <span className="text-gradient-teal">Better Outcomes</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((b, i) => (
              <motion.div
                key={b.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="glass rounded-2xl p-7 group hover:shadow-glow-teal transition-premium"
                data-ocid={`tech.benefit.item.${b.id}`}
              >
                <div className="w-12 h-12 rounded-xl gradient-teal flex items-center justify-center mb-5 group-hover:scale-110 transition-premium">
                  <svg
                    className="w-6 h-6 text-primary-foreground"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1.8}
                    viewBox="0 0 24 24"
                    aria-hidden={true}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d={b.iconPath}
                    />
                  </svg>
                </div>
                <h3 className="font-display font-semibold text-base text-foreground mb-2">
                  {b.label}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {b.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FUTURE FORWARD — TIMELINE ── */}
      <section
        className="py-24 px-6 bg-muted/30 overflow-hidden"
        data-ocid="tech.timeline_section"
      >
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-center mb-16"
          >
            <h2 className="font-display font-bold text-3xl md:text-5xl text-foreground mb-4">
              Always <span className="text-gradient-teal">Advancing</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              We continuously invest in the latest dental innovations to ensure
              you receive care that meets global standards.
            </p>
          </motion.div>

          {/* timeline */}
          <div className="relative">
            {/* connecting line */}
            <div
              className="absolute left-0 right-0 top-[2.25rem] h-[2px] hidden md:block"
              style={{
                background:
                  "linear-gradient(90deg, transparent, oklch(0.65 0.18 190 / 0.5), transparent)",
              }}
            />

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
              {milestones.map((m, i) => (
                <motion.div
                  key={m.year}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="flex flex-col items-center text-center"
                  data-ocid={`tech.timeline.item.${i + 1}`}
                >
                  {/* dot */}
                  <div className="w-9 h-9 rounded-full gradient-teal shadow-glow-teal flex items-center justify-center mb-3 shrink-0">
                    <div className="w-3 h-3 rounded-full bg-primary-foreground" />
                  </div>
                  <span className="font-display font-bold text-primary text-base mb-1">
                    {m.year}
                  </span>
                  <span className="text-muted-foreground text-xs leading-relaxed">
                    {m.tech}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── BOOK CTA ── */}
      <section
        className="py-28 px-6 relative overflow-hidden"
        data-ocid="tech.cta_section"
      >
        {/* background glow */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 80% 60% at 50% 50%, oklch(0.65 0.18 190 / 0.08), transparent)",
          }}
        />
        <div className="relative z-10 max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <h2 className="font-display font-bold text-3xl md:text-5xl text-foreground mb-4">
              Experience{" "}
              <span className="text-gradient-teal">Advanced Dental Care</span>
            </h2>
            <p className="text-muted-foreground text-lg mb-10 leading-relaxed">
              Step into a clinic where technology works for your comfort. Book
              your consultation today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                asChild
                size="lg"
                className="gradient-teal text-primary-foreground font-display font-semibold text-base px-8 py-6 rounded-xl shadow-glow-teal hover:opacity-90 transition-premium"
                data-ocid="tech.cta.whatsapp_button"
              >
                <a
                  href="https://wa.me/918765306258?text=Hi%20Happy%20Tooth%2C%20I%27d%20like%20to%20learn%20about%20your%20technology%20and%20equipment."
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <svg
                    className="w-5 h-5 mr-2"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden={true}
                  >
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347" />
                  </svg>
                  WhatsApp Consultation
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="font-display font-semibold text-base px-8 py-6 rounded-xl border-primary/30 hover:border-primary hover:shadow-glow-teal transition-premium"
                data-ocid="tech.cta.book_button"
              >
                <Link to="/book">Book Appointment</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
