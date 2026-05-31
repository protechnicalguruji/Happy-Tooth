import { Badge } from "@/components/ui/badge";
import {
  Award,
  BookOpen,
  Briefcase,
  CalendarDays,
  GraduationCap,
  Heart,
  Layers,
  MessageCircle,
  Palette,
  Quote,
  Scan,
  ShieldCheck,
  Sparkles,
  Star,
  User,
  Users,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";

type CredentialItem = {
  icon: React.ElementType;
  title: string;
  detail: string;
  sub: string;
};

type PhilosophyPillar = {
  icon: React.ElementType;
  title: string;
  desc: string;
};

type ExpertiseArea = {
  icon: React.ElementType;
  title: string;
  desc: string;
};

const credentials: CredentialItem[] = [
  {
    icon: GraduationCap,
    title: "Education",
    detail: "BDS (Bachelor of Dental Surgery)",
    sub: "MDS (Orthodontics) — [University Placeholder]",
  },
  {
    icon: Briefcase,
    title: "Experience",
    detail: "15+ Years Clinical Practice",
    sub: "Serving patients in Gwalior & beyond",
  },
  {
    icon: Award,
    title: "Certifications",
    detail: "Advanced Implantology",
    sub: "Cosmetic Dentistry · Clear Aligner Therapy",
  },
  {
    icon: Star,
    title: "Specializations",
    detail: "Smile Designing · Clear Aligners",
    sub: "Dental Implants · Cosmetic Dentistry",
  },
];

const philosophyPillars: PhilosophyPillar[] = [
  {
    icon: Heart,
    title: "Patient-First Care",
    desc: "Every decision we make starts and ends with your comfort, health, and satisfaction.",
  },
  {
    icon: ShieldCheck,
    title: "Pain-Free Promise",
    desc: "Advanced techniques and modern anaesthesia ensure every visit is as comfortable as possible.",
  },
  {
    icon: BookOpen,
    title: "Continuous Learning",
    desc: "Staying ahead with the latest in dental science to deliver world-class care to every patient.",
  },
];

const expertiseAreas: ExpertiseArea[] = [
  {
    icon: Sparkles,
    title: "Smile Transformation",
    desc: "Complete aesthetic redesign of your smile with precision artistry.",
  },
  {
    icon: Scan,
    title: "Clear Aligners",
    desc: "Invisible orthodontics for a straighter smile without metal braces.",
  },
  {
    icon: Layers,
    title: "Dental Implants",
    desc: "Permanent, natural-looking tooth replacement anchored to your jaw.",
  },
  {
    icon: Palette,
    title: "Cosmetic Dentistry",
    desc: "Veneers, bonding, and contouring to perfect every detail of your smile.",
  },
  {
    icon: Users,
    title: "Family Dentistry",
    desc: "Gentle, comprehensive care for every member of your family.",
  },
  {
    icon: Zap,
    title: "Emergency Care",
    desc: "Same-day appointments for urgent dental pain and trauma.",
  },
];

export function DoctorPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <section className="relative py-24 md:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/5 pointer-events-none" />
        <div className="absolute top-20 right-10 w-72 h-72 rounded-full bg-primary/8 blur-3xl pointer-events-none" />
        <div className="absolute bottom-10 left-10 w-48 h-48 rounded-full bg-accent/6 blur-3xl pointer-events-none" />
        <div className="container mx-auto px-6 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <Badge className="mb-6 px-4 py-1.5 gradient-teal text-primary-foreground border-0 text-xs tracking-widest uppercase font-display">
              Our Specialist
            </Badge>
            <h1 className="font-display text-5xl md:text-7xl font-bold tracking-tight mb-6">
              Meet Your <span className="text-gradient-teal">Doctor</span>
            </h1>
            <p className="text-muted-foreground text-xl md:text-2xl max-w-2xl mx-auto font-body leading-relaxed">
              Experienced. Compassionate. Dedicated to Your Smile.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Doctor Profile Card */}
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="glass rounded-3xl p-8 md:p-12 max-w-5xl mx-auto"
            data-ocid="doctor.profile_card"
          >
            <div className="flex flex-col md:flex-row gap-10 items-center md:items-start">
              <div className="flex-shrink-0">
                <div className="w-52 h-52 md:w-64 md:h-64 rounded-2xl gradient-teal shadow-glow-teal flex flex-col items-center justify-center relative overflow-hidden">
                  <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_30%_20%,white,transparent_60%)]" />
                  <User className="w-16 h-16 text-primary-foreground/70 mb-3" />
                  <span className="text-primary-foreground font-display font-semibold text-sm tracking-wide">
                    Dr. [Name]
                  </span>
                </div>
              </div>
              <div className="flex-1 text-center md:text-left">
                <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-2">
                  Dr. [Your Name]
                </h2>
                <p className="text-primary font-display text-lg font-medium mb-6">
                  Principal Dentist &amp; Smile Specialist, Happy Tooth
                </p>
                <div className="flex flex-wrap gap-3 justify-center md:justify-start mb-8">
                  {["BDS", "MDS", "15+ Years Experience"].map((badge) => (
                    <span
                      key={badge}
                      className="glass-sm px-4 py-1.5 rounded-full text-sm font-display font-semibold text-primary border border-primary/30"
                    >
                      {badge}
                    </span>
                  ))}
                </div>
                <p className="text-muted-foreground text-lg leading-relaxed max-w-2xl">
                  A passionate smile transformation specialist with over 15
                  years of experience in comprehensive and cosmetic dentistry.
                  Trained in advanced techniques with a commitment to pain-free,
                  patient-first care.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Credentials */}
      <section className="py-16 md:py-20 bg-muted/30">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-3">
              Credentials &amp;{" "}
              <span className="text-gradient-teal">Expertise</span>
            </h2>
            <p className="text-muted-foreground text-lg">
              Built on years of dedication and advanced training.
            </p>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {credentials.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="glass rounded-2xl p-6 flex flex-col gap-4 group hover:shadow-glow-teal transition-premium"
                data-ocid={`doctor.credential.${i + 1}`}
              >
                <div className="w-12 h-12 rounded-xl gradient-teal flex items-center justify-center shadow-glow-teal group-hover:scale-110 transition-premium">
                  <item.icon className="w-6 h-6 text-primary-foreground" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-foreground text-lg mb-1">
                    {item.title}
                  </h3>
                  <p className="text-foreground/80 font-medium text-sm mb-1">
                    {item.detail}
                  </p>
                  <p className="text-muted-foreground text-xs leading-relaxed">
                    {item.sub}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="max-w-4xl mx-auto text-center mb-16"
          >
            <div className="relative inline-block mb-8">
              <Quote className="absolute -top-4 -left-6 w-10 h-10 text-primary/40" />
              <blockquote className="font-display text-2xl md:text-3xl font-semibold text-foreground leading-snug">
                “My goal is not just to treat teeth —{" "}
                <span className="text-gradient-teal">
                  it’s to transform lives through confident, beautiful smiles.
                </span>
                ”
              </blockquote>
            </div>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {philosophyPillars.map((pillar, i) => (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.12 }}
                className="glass rounded-2xl p-6 flex flex-col gap-4"
                data-ocid={`doctor.philosophy.${i + 1}`}
              >
                <div className="w-11 h-11 rounded-xl gradient-teal flex items-center justify-center">
                  <pillar.icon className="w-5 h-5 text-primary-foreground" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-foreground mb-2">
                    {pillar.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Expertise Areas */}
      <section className="py-16 md:py-20 bg-muted/30">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-3">
              Areas of <span className="text-gradient-teal">Expertise</span>
            </h2>
            <p className="text-muted-foreground text-lg">
              Comprehensive skills across modern dentistry.
            </p>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-5xl mx-auto">
            {expertiseAreas.map((area, i) => (
              <motion.div
                key={area.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="glass rounded-2xl p-5 flex items-start gap-4 group hover:shadow-glow-teal transition-premium"
                data-ocid={`doctor.expertise.${i + 1}`}
              >
                <div className="w-11 h-11 rounded-xl gradient-teal flex-shrink-0 flex items-center justify-center group-hover:scale-110 transition-premium">
                  <area.icon className="w-5 h-5 text-primary-foreground" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-display font-bold text-foreground mb-1 truncate">
                    {area.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {area.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Book CTA */}
      <section className="py-20 md:py-24">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="glass rounded-3xl p-10 md:p-16 max-w-3xl mx-auto text-center relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-primary/8 via-transparent to-accent/5 pointer-events-none" />
            <div className="relative z-10">
              <div className="w-14 h-14 rounded-2xl gradient-teal shadow-glow-teal flex items-center justify-center mx-auto mb-6">
                <CalendarDays className="w-7 h-7 text-primary-foreground" />
              </div>
              <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
                Book a Consultation with Our{" "}
                <span className="text-gradient-teal">Specialist</span>
              </h2>
              <p className="text-muted-foreground text-lg mb-8 max-w-lg mx-auto">
                Experience personalised, pain-free dental care from a specialist
                who truly cares about your smile.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="https://wa.me/918765306258?text=Hi%2C%20I%20would%20like%20to%20book%20a%20consultation%20with%20the%20doctor."
                  target="_blank"
                  rel="noopener noreferrer"
                  data-ocid="doctor.whatsapp_button"
                  className="inline-flex items-center justify-center gap-2 gradient-teal shadow-glow-teal text-primary-foreground font-display font-semibold px-8 py-4 rounded-xl transition-premium hover:opacity-90 hover:scale-105"
                >
                  <MessageCircle className="w-5 h-5" />
                  WhatsApp Consultation
                </a>
                <a
                  href="/book"
                  data-ocid="doctor.book_button"
                  className="inline-flex items-center justify-center gap-2 glass border border-primary/40 text-primary font-display font-semibold px-8 py-4 rounded-xl transition-premium hover:bg-primary/10 hover:scale-105"
                >
                  <CalendarDays className="w-5 h-5" />
                  Book Appointment
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
