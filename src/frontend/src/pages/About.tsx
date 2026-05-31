import { WHATSAPP_NUMBER } from "@/data/services";
import { motion } from "motion/react";
import type { ReactElement } from "react";

function PainFreeIcon() {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      className="w-10 h-10"
      aria-hidden={true}
    >
      <circle
        cx="20"
        cy="20"
        r="18"
        stroke="currentColor"
        strokeWidth="1.5"
        className="text-primary"
      />
      <path
        d="M14 20h12M20 14v12"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        className="text-primary"
      />
      <circle
        cx="20"
        cy="20"
        r="4"
        fill="currentColor"
        className="text-primary"
        opacity="0.2"
      />
    </svg>
  );
}

function TechIcon() {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      className="w-10 h-10"
      aria-hidden={true}
    >
      <rect
        x="6"
        y="10"
        width="28"
        height="20"
        rx="3"
        stroke="currentColor"
        strokeWidth="1.5"
        className="text-primary"
      />
      <path
        d="M12 20h4l3-6 4 12 3-6h4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="text-primary"
      />
    </svg>
  );
}

function PatientIcon() {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      className="w-10 h-10"
      aria-hidden={true}
    >
      <circle
        cx="20"
        cy="14"
        r="6"
        stroke="currentColor"
        strokeWidth="1.5"
        className="text-primary"
      />
      <path
        d="M8 34c0-6.627 5.373-12 12-12s12 5.373 12 12"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        className="text-primary"
      />
    </svg>
  );
}

function ExpertIcon() {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      className="w-10 h-10"
      aria-hidden={true}
    >
      <circle
        cx="20"
        cy="15"
        r="7"
        stroke="currentColor"
        strokeWidth="1.5"
        className="text-primary"
      />
      <path
        d="M9 34v-2a11 11 0 0 1 22 0v2"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        className="text-primary"
      />
      <path
        d="M16 22l2 4 2-2 2 2 2-4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="text-primary"
      />
    </svg>
  );
}

function FamilyIcon() {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      className="w-10 h-10"
      aria-hidden={true}
    >
      <circle
        cx="14"
        cy="13"
        r="5"
        stroke="currentColor"
        strokeWidth="1.5"
        className="text-primary"
      />
      <circle
        cx="26"
        cy="13"
        r="5"
        stroke="currentColor"
        strokeWidth="1.5"
        className="text-primary"
      />
      <path
        d="M6 32c0-4.418 3.582-8 8-8s8 3.582 8 8"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        className="text-primary"
      />
      <path
        d="M18 32c0-4.418 3.582-8 8-8s8 3.582 8 8"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        className="text-primary"
      />
    </svg>
  );
}

function PriceIcon() {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      className="w-10 h-10"
      aria-hidden={true}
    >
      <circle
        cx="20"
        cy="20"
        r="15"
        stroke="currentColor"
        strokeWidth="1.5"
        className="text-primary"
      />
      <path
        d="M20 10v2m0 16v2m-6-10h12"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        className="text-primary"
      />
      <path
        d="M16 16c0-2.21 1.79-4 4-4s4 1.79 4 4c0 4-8 4-8 8h8"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        className="text-primary"
      />
    </svg>
  );
}

function LuxuryIcon() {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      className="w-10 h-10"
      aria-hidden={true}
    >
      <path
        d="M20 4l4 8 9 1.3-6.5 6.3 1.5 9L20 24l-8 4.6 1.5-9L7 13.3l9-1.3L20 4z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
        className="text-primary"
      />
    </svg>
  );
}

interface PhilosophyCard {
  Icon: () => ReactElement;
  title: string;
  desc: string;
}
interface Stat {
  value: string;
  label: string;
}
interface WhyCard {
  Icon: () => ReactElement;
  title: string;
  desc: string;
}
interface Value {
  num: string;
  label: string;
  desc: string;
}

const philosophyCards: PhilosophyCard[] = [
  {
    Icon: PainFreeIcon,
    title: "Pain-Free Promise",
    desc: "Every treatment is designed around your comfort. We use the latest anaesthesia protocols and gentle techniques so you feel relaxed from first consultation to final result.",
  },
  {
    Icon: TechIcon,
    title: "Advanced Technology",
    desc: "Our clinic is equipped with digital X-rays, 3D scanning, laser dentistry, and rotary endodontics — bringing precision and efficiency to every procedure.",
  },
  {
    Icon: PatientIcon,
    title: "Patient-First Approach",
    desc: "We treat every patient as an individual, not a case number. Personalised treatment plans, transparent communication, and genuine care define the Happy Tooth experience.",
  },
];

const stats: Stat[] = [
  { value: "1000+", label: "Happy Patients" },
  { value: "15+", label: "Years of Excellence" },
  { value: "99%", label: "Satisfaction Rate" },
  { value: "20+", label: "Advanced Equipment" },
];

const whyUsCards: WhyCard[] = [
  {
    Icon: PainFreeIcon,
    title: "Pain-Free Dentistry",
    desc: "Advanced anaesthesia and anxiety-reduction protocols ensure every visit is comfortable and stress-free.",
  },
  {
    Icon: TechIcon,
    title: "Latest Technology",
    desc: "3D digital scanning, laser dentistry, and CAD/CAM same-day restorations keep us at the forefront.",
  },
  {
    Icon: ExpertIcon,
    title: "Expert Team",
    desc: "Our specialists bring years of advanced clinical training and a passion for creating perfect smiles.",
  },
  {
    Icon: LuxuryIcon,
    title: "Luxury Experience",
    desc: "From the waiting lounge to the treatment suite — every detail is curated for a premium experience.",
  },
  {
    Icon: FamilyIcon,
    title: "Family Care",
    desc: "Trusted by families across Gwalior. Gentle care for children, comprehensive treatment for adults.",
  },
  {
    Icon: PriceIcon,
    title: "Transparent Pricing",
    desc: "No hidden charges. Clear treatment plans and flexible payment options for every patient.",
  },
];

const values: Value[] = [
  {
    num: "01",
    label: "Excellence",
    desc: "Clinical perfection in every treatment",
  },
  { num: "02", label: "Comfort", desc: "Anxiety-free experience by design" },
  { num: "03", label: "Trust", desc: "Transparent, honest dental care" },
  { num: "04", label: "Innovation", desc: "Future-forward technology always" },
];

const gradientTeal =
  "linear-gradient(135deg, oklch(0.75 0.18 190), oklch(0.6 0.22 160))";
const tealGlow = "oklch(0.65 0.18 190)";

function PageHero() {
  return (
    <section
      data-ocid="about.hero"
      className="relative py-28 overflow-hidden"
      style={{
        background:
          "linear-gradient(135deg, oklch(0.12 0.02 260) 0%, oklch(0.16 0.04 200) 50%, oklch(0.14 0.03 240) 100%)",
      }}
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `radial-gradient(ellipse 60% 40% at 70% 50%, ${tealGlow} / 0.12) 0%, transparent 70%)`,
        }}
      />
      <div className="max-w-6xl mx-auto px-6 relative">
        <motion.nav
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-2 text-sm text-muted-foreground mb-8 font-body"
          aria-label="Breadcrumb"
        >
          <a href="/" className="hover:text-primary transition-colors">
            Home
          </a>
          <span className="text-muted-foreground/40">›</span>
          <span className="text-foreground">About</span>
        </motion.nav>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="text-primary font-display text-sm tracking-widest uppercase mb-4 font-medium">
            Our Story
          </p>
          <h1 className="font-display text-5xl md:text-7xl font-bold tracking-tight leading-[1.05] mb-6">
            About{" "}
            <span
              style={{
                background: gradientTeal,
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Happy Tooth
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground font-body max-w-2xl leading-relaxed">
            Where luxury meets advanced dental science
          </p>
        </motion.div>
      </div>
    </section>
  );
}

function PhilosophySection() {
  return (
    <section className="py-24 bg-background" data-ocid="about.philosophy">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-primary text-sm tracking-widest uppercase font-display font-medium mb-3">
            Our Foundation
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight">
            A New Standard in Dental Care
          </h2>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {philosophyCards.map(({ Icon, title, desc }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="rounded-2xl p-8 flex flex-col gap-5 border border-border/50 hover:border-primary/40 transition-all duration-300 group"
              style={{
                background:
                  "linear-gradient(145deg, oklch(0.2 0.02 260 / 0.7) 0%, oklch(0.16 0.03 200 / 0.5) 100%)",
                backdropFilter: "blur(20px)",
              }}
            >
              <div
                className="w-14 h-14 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300"
                style={{ background: `${tealGlow} / 0.12)` }}
              >
                <Icon />
              </div>
              <div>
                <h3 className="font-display text-lg font-bold mb-2">{title}</h3>
                <p className="text-muted-foreground font-body text-sm leading-relaxed">
                  {desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function StorySection() {
  return (
    <section
      className="py-24 relative overflow-hidden"
      data-ocid="about.story"
      style={{
        background:
          "linear-gradient(180deg, oklch(0.16 0.02 240 / 0.5) 0%, oklch(0.145 0.01 260) 100%)",
      }}
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="text-primary text-sm tracking-widest uppercase font-display font-medium mb-4">
              Our Story
            </p>
            <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight mb-6 leading-tight">
              Born from a Passion
              <br />
              <span
                style={{
                  background: gradientTeal,
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                for Better Smiles
              </span>
            </h2>
            <div className="space-y-4 text-muted-foreground font-body leading-relaxed">
              <p>
                Happy Tooth was founded with a singular vision: to bring
                world-class dental care to Gwalior — a city that deserved better
                than clinical, impersonal dental visits.
              </p>
              <p>
                Nestled in the heart of Morar, our clinic was built to feel
                different from the first step in. Warm lighting, calming design,
                and a team that genuinely listens — because your comfort is not
                optional, it&apos;s our standard.
              </p>
              <p>
                From families with young children to professionals seeking the
                perfect smile makeover, we have served Gwalior&apos;s community
                with precision, empathy, and a commitment to technology that
                never stops evolving.
              </p>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.7,
              ease: [0.22, 1, 0.36, 1],
              delay: 0.15,
            }}
          >
            <div
              className="rounded-3xl overflow-hidden relative h-72 lg:h-96"
              style={{
                background:
                  "linear-gradient(135deg, oklch(0.25 0.05 200) 0%, oklch(0.18 0.06 185) 40%, oklch(0.22 0.04 220) 100%)",
                boxShadow:
                  "0 0 60px oklch(0.65 0.18 190 / 0.15), inset 0 1px 0 oklch(0.65 0.18 190 / 0.2)",
              }}
            >
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative w-48 h-48">
                  <div
                    className="absolute inset-0 rounded-full border-2 animate-spin"
                    style={{
                      borderColor: "oklch(0.65 0.18 190 / 0.3)",
                      borderTopColor: "oklch(0.65 0.18 190 / 0.8)",
                      animationDuration: "8s",
                    }}
                  />
                  <div
                    className="absolute inset-6 rounded-full border animate-spin"
                    style={{
                      borderColor: "oklch(0.65 0.18 190 / 0.2)",
                      borderTopColor: "oklch(0.75 0.15 190 / 0.6)",
                      animationDuration: "5s",
                      animationDirection: "reverse",
                    }}
                  />
                  <div
                    className="absolute inset-12 rounded-full flex items-center justify-center"
                    style={{ background: "oklch(0.65 0.18 190 / 0.15)" }}
                  >
                    <svg
                      viewBox="0 0 60 60"
                      fill="none"
                      className="w-14 h-14"
                      aria-hidden={true}
                    >
                      <path
                        d="M30 5c0 0-14 5-14 17c0 7 4 13 10 15l-2 16h12l-2-16c6-2 10-8 10-15C44 10 30 5 30 5z"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinejoin="round"
                        className="text-primary"
                      />
                      <circle
                        cx="26"
                        cy="24"
                        r="2"
                        fill="currentColor"
                        className="text-primary"
                      />
                      <circle
                        cx="34"
                        cy="24"
                        r="2"
                        fill="currentColor"
                        className="text-primary"
                      />
                    </svg>
                  </div>
                </div>
              </div>
              <div
                className="absolute top-0 right-0 w-40 h-40 rounded-full blur-3xl"
                style={{ background: "oklch(0.65 0.18 190 / 0.1)" }}
              />
              <div
                className="absolute bottom-0 left-0 w-32 h-32 rounded-full blur-2xl"
                style={{ background: "oklch(0.6 0.22 160 / 0.1)" }}
              />
            </div>
          </motion.div>
        </div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16"
        >
          {stats.map(({ value, label }, i) => (
            <div
              key={label}
              className="rounded-2xl p-6 text-center border border-border/40"
              style={{
                background: "oklch(0.2 0.02 260 / 0.5)",
                backdropFilter: "blur(16px)",
              }}
              data-ocid={`about.stat.${i + 1}`}
            >
              <div
                className="font-display text-3xl font-bold mb-1"
                style={{
                  background: gradientTeal,
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                {value}
              </div>
              <div className="text-muted-foreground font-body text-sm">
                {label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function WhyUsSection() {
  return (
    <section className="py-24 bg-background" data-ocid="about.why-us">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-primary text-sm tracking-widest uppercase font-display font-medium mb-3">
            Why Happy Tooth
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight">
            6 Reasons Patients Choose Us
          </h2>
        </motion.div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {whyUsCards.map(({ Icon, title, desc }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: i * 0.08 }}
              className="group rounded-2xl p-7 border border-border/50 hover:border-primary/50 transition-all duration-300 relative overflow-hidden"
              style={{ background: "oklch(0.18 0.015 260 / 0.8)" }}
              data-ocid={`about.why.${i + 1}`}
            >
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-2xl"
                style={{
                  background:
                    "radial-gradient(ellipse 80% 60% at 50% 0%, oklch(0.65 0.18 190 / 0.07) 0%, transparent 70%)",
                  boxShadow: "inset 0 0 0 1px oklch(0.65 0.18 190 / 0.3)",
                }}
              />
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300"
                style={{ background: "oklch(0.65 0.18 190 / 0.1)" }}
              >
                <Icon />
              </div>
              <h3 className="font-display text-base font-bold mb-2">{title}</h3>
              <p className="text-muted-foreground font-body text-sm leading-relaxed">
                {desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ValuesSection() {
  return (
    <section
      className="py-24 relative overflow-hidden"
      data-ocid="about.values"
      style={{
        background:
          "linear-gradient(135deg, oklch(0.14 0.025 230) 0%, oklch(0.16 0.035 195) 100%)",
      }}
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 50% 40% at 20% 50%, oklch(0.65 0.18 190 / 0.08) 0%, transparent 70%)",
        }}
      />
      <div className="max-w-6xl mx-auto px-6 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-primary text-sm tracking-widest uppercase font-display font-medium mb-3">
            What Guides Us
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight">
            Our Core Values
          </h2>
        </motion.div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map(({ num, label, desc }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: i * 0.1 }}
              className="relative rounded-2xl p-8 border border-border/40 hover:border-primary/40 transition-all duration-300 overflow-hidden group"
              style={{
                background: "oklch(0.2 0.025 240 / 0.6)",
                backdropFilter: "blur(16px)",
              }}
              data-ocid={`about.value.${i + 1}`}
            >
              <div
                className="font-display text-6xl font-black leading-none mb-4 select-none"
                style={{
                  background:
                    "linear-gradient(135deg, oklch(0.65 0.18 190 / 0.5), oklch(0.65 0.18 190 / 0.15))",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                {num}
              </div>
              <h3 className="font-display text-lg font-bold mb-2">{label}</h3>
              <p className="text-muted-foreground font-body text-sm leading-relaxed">
                {desc}
              </p>
              <div
                className="absolute bottom-0 left-0 h-[2px] w-0 group-hover:w-full transition-all duration-500 rounded-b-2xl"
                style={{
                  background:
                    "linear-gradient(90deg, oklch(0.65 0.18 190), oklch(0.6 0.22 160))",
                }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function BookCTASection() {
  const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hi, I'd like to book a consultation at Happy Tooth clinic.")}`;
  return (
    <section
      className="py-24 relative overflow-hidden"
      data-ocid="about.cta"
      style={{
        background:
          "linear-gradient(135deg, oklch(0.145 0.01 260) 0%, oklch(0.18 0.04 200) 50%, oklch(0.145 0.01 260) 100%)",
      }}
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 50%, oklch(0.65 0.18 190 / 0.1) 0%, transparent 70%)",
        }}
      />
      <div className="max-w-3xl mx-auto px-6 text-center relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="text-primary text-sm tracking-widest uppercase font-display font-medium mb-4">
            Ready to Transform?
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight mb-4">
            Experience the Difference
          </h2>
          <p className="text-muted-foreground font-body text-lg leading-relaxed mb-10 max-w-xl mx-auto">
            Join 1000+ patients who have discovered what truly premium dental
            care feels like. Your dream smile is one consultation away.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-ocid="about.whatsapp_button"
              className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-xl font-display font-semibold text-base transition-all duration-300 hover:scale-105"
              style={{
                background:
                  "linear-gradient(135deg, oklch(0.55 0.2 145), oklch(0.45 0.22 145))",
                color: "oklch(0.98 0.005 145)",
                boxShadow: "0 0 30px oklch(0.55 0.2 145 / 0.3)",
              }}
            >
              <svg
                viewBox="0 0 24 24"
                className="w-5 h-5 fill-current flex-shrink-0"
                aria-hidden={true}
              >
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              WhatsApp Consultation
            </a>
            <a
              href="/book"
              data-ocid="about.book_button"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl font-display font-semibold text-base border transition-all duration-300 hover:scale-105"
              style={{
                borderColor: "oklch(0.65 0.18 190 / 0.4)",
                background: "oklch(0.65 0.18 190 / 0.08)",
                color: "oklch(0.75 0.18 190)",
              }}
            >
              Book Appointment
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export function AboutPage() {
  return (
    <div className="min-h-screen">
      <PageHero />
      <PhilosophySection />
      <StorySection />
      <WhyUsSection />
      <ValuesSection />
      <BookCTASection />
    </div>
  );
}
