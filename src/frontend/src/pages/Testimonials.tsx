import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MessageCircle, Play, Quote, Star } from "lucide-react";
import { motion } from "motion/react";

interface Testimonial {
  name: string;
  treatment: string;
  quote: string;
  rating: number;
  initials: string;
  color: string;
}

const testimonials: Testimonial[] = [
  {
    name: "Priya Verma",
    treatment: "Clear Aligners",
    quote:
      "Incredible results in just months! My smile transformed beautifully. The team was patient and professional throughout my entire aligner journey.",
    rating: 5,
    initials: "PV",
    color: "from-teal-500/20 to-cyan-500/20",
  },
  {
    name: "Arjun Singh",
    treatment: "Smile Designing",
    quote:
      "My wedding smile was perfect thanks to Happy Tooth. I felt like a celebrity on my special day. Guests kept complimenting my teeth all evening.",
    rating: 5,
    initials: "AS",
    color: "from-primary/20 to-teal-400/20",
  },
  {
    name: "Sunita Gupta",
    treatment: "Root Canal",
    quote:
      "I was told it would hurt. It didn't at all. The anesthesia was perfect and the doctor made me feel completely comfortable. Zero pain, zero anxiety.",
    rating: 5,
    initials: "SG",
    color: "from-cyan-400/20 to-primary/20",
  },
  {
    name: "Mohit Sharma",
    treatment: "Teeth Whitening",
    quote:
      "5 shades whiter in one session — absolutely unbelievable! I had been self-conscious about my smile for years. Now I can't stop smiling.",
    rating: 5,
    initials: "MS",
    color: "from-teal-500/20 to-cyan-500/20",
  },
  {
    name: "Kavya Joshi",
    treatment: "Teeth Braces",
    quote:
      "My teenager actually looks forward to dental visits now. The staff is warm, welcoming, and made the whole braces process fun and stress-free.",
    rating: 5,
    initials: "KJ",
    color: "from-primary/20 to-teal-400/20",
  },
  {
    name: "Deepak Mishra",
    treatment: "Dental Crown",
    quote:
      "Looks exactly like my real tooth — I genuinely forget which tooth had the procedure. The precision and artistry here is truly world-class.",
    rating: 5,
    initials: "DM",
    color: "from-cyan-400/20 to-primary/20",
  },
  {
    name: "Aarti Pandey",
    treatment: "Teeth Cleaning",
    quote:
      "Most thorough and gentle cleaning I have ever experienced. The hygienist explained every step and my teeth feel brand new. Highly recommend!",
    rating: 5,
    initials: "AP",
    color: "from-teal-500/20 to-cyan-500/20",
  },
  {
    name: "Vikas Kumar",
    treatment: "Dental Bridge",
    quote:
      "Painless from start to finish. The bridge fits perfectly and feels completely natural. So relieved I finally took the step to visit Happy Tooth.",
    rating: 5,
    initials: "VK",
    color: "from-primary/20 to-teal-400/20",
  },
  {
    name: "Neha Singh",
    treatment: "Smile Makeover",
    quote:
      "Worth every rupee. Life-changing confidence — I finally smile in photos again. The transformation exceeded every expectation I had coming in.",
    rating: 5,
    initials: "NS",
    color: "from-cyan-400/20 to-primary/20",
  },
];

const stats = [
  { value: "1000+", label: "Happy Patients" },
  { value: "4.9/5", label: "Rating" },
  { value: "99%", label: "Recommend Us" },
];

const videoCards = [
  "Dental Implant Journey",
  "Smile Makeover Story",
  "Pain-Free Root Canal",
];

function StarRating({ count = 5 }: { count?: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }, (_, i) => `star-${i}-of-${count}`).map(
        (key) => (
          <span key={key} aria-hidden={true}>
            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
          </span>
        ),
      )}
    </div>
  );
}

export function TestimonialsPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <section className="relative pt-24 pb-16 px-4 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-primary/8 rounded-full blur-3xl" />
        </div>
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Badge className="mb-6 bg-primary/10 text-primary border-primary/20 px-4 py-1.5 text-sm font-medium">
              Patient Stories
            </Badge>
            <h1 className="font-display text-4xl md:text-6xl font-bold text-foreground mb-4 leading-tight">
              What Our Patients{" "}
              <span className="bg-gradient-to-r from-primary to-cyan-400 bg-clip-text text-transparent">
                Say
              </span>
            </h1>
            <p className="text-muted-foreground text-lg md:text-xl max-w-xl mx-auto mb-12">
              Real stories. Real smiles. Real transformations.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col sm:flex-row justify-center gap-8 sm:gap-16"
            data-ocid="testimonials.stats_row"
          >
            {stats.map((s) => (
              <div key={s.label} className="text-center">
                <div className="font-display text-3xl md:text-4xl font-bold bg-gradient-to-r from-primary to-cyan-400 bg-clip-text text-transparent">
                  {s.value}
                </div>
                <div className="text-muted-foreground text-sm mt-1 font-medium">
                  {s.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Featured Testimonial */}
      <section className="py-12 px-4" data-ocid="testimonials.featured_section">
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="glass relative rounded-2xl p-8 md:p-12 border border-primary/20 shadow-glow-teal overflow-hidden"
          >
            <div className="absolute -top-8 -right-8 w-32 h-32 bg-primary/10 rounded-full blur-2xl" />
            <div className="absolute -bottom-8 -left-8 w-24 h-24 bg-cyan-400/10 rounded-full blur-2xl" />
            <Quote className="w-12 h-12 text-primary/40 mb-6" />
            <blockquote className="font-display text-xl md:text-2xl text-foreground leading-relaxed mb-8 relative z-10">
              &ldquo;I was scared of dentists my entire life. Happy Tooth
              changed that completely. The procedure was entirely pain-free, and
              my smile now looks better than ever. Truly a world-class
              experience in Gwalior.&rdquo;
            </blockquote>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 relative z-10">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-primary to-cyan-400 flex items-center justify-center font-display font-bold text-primary-foreground text-lg flex-shrink-0">
                  RS
                </div>
                <div>
                  <div className="font-display font-semibold text-foreground text-lg">
                    Rahul Sharma
                  </div>
                  <Badge className="mt-1 bg-primary/10 text-primary border-primary/20 text-xs">
                    Dental Implants
                  </Badge>
                </div>
              </div>
              <StarRating />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Testimonials Grid */}
      <section
        className="py-16 px-4 bg-muted/20"
        data-ocid="testimonials.grid_section"
      >
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-3">
              More Happy Smiles
            </h2>
            <p className="text-muted-foreground">
              Hear directly from our valued patients
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.name}
                data-ocid={`testimonials.item.${i + 1}`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: (i % 3) * 0.1 }}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className="glass rounded-xl p-6 border border-border hover:border-primary/30 transition-colors duration-300 flex flex-col gap-4"
              >
                <div className="flex items-start justify-between">
                  <Quote className="w-7 h-7 text-primary/30 flex-shrink-0" />
                  <StarRating />
                </div>
                <p className="text-foreground/80 text-sm leading-relaxed flex-1 line-clamp-4">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="flex items-center gap-3 pt-2 border-t border-border/50">
                  <div
                    className={`w-10 h-10 rounded-full bg-gradient-to-br ${t.color} border border-primary/20 flex items-center justify-center font-display font-bold text-primary text-sm flex-shrink-0`}
                  >
                    {t.initials}
                  </div>
                  <div className="min-w-0">
                    <div className="font-display font-semibold text-foreground text-sm truncate">
                      {t.name}
                    </div>
                    <Badge className="mt-0.5 bg-primary/10 text-primary border-primary/15 text-xs px-2 py-0">
                      {t.treatment}
                    </Badge>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Google Reviews Callout */}
      <section className="py-16 px-4" data-ocid="testimonials.google_section">
        <div className="max-w-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass rounded-2xl p-8 md:p-10 border border-primary/20 text-center relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-cyan-400/5 pointer-events-none" />
            <div className="relative z-10">
              <div className="flex justify-center mb-4">
                <StarRating count={5} />
              </div>
              <div className="font-display text-5xl font-bold text-foreground mb-1">
                4.9
                <span className="text-2xl text-muted-foreground"> / 5</span>
              </div>
              <div className="text-primary font-semibold mb-2 text-lg">
                Rated on Google
              </div>
              <p className="text-muted-foreground mb-8">
                Join 1000+ satisfied patients who trust Happy Tooth for their
                smile.
              </p>
              <Button
                data-ocid="testimonials.whatsapp_cta"
                type="button"
                onClick={() =>
                  window.open(
                    "https://wa.me/918765306258?text=Hi%20Happy%20Tooth%2C%20I%20saw%20your%20reviews%20and%20would%20like%20to%20book%20a%20consultation.",
                    "_blank",
                  )
                }
                className="bg-green-600 hover:bg-green-700 text-white font-semibold px-8 py-3 rounded-xl inline-flex items-center gap-2"
              >
                <MessageCircle className="w-5 h-5" />
                WhatsApp Consultation
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Video Testimonials Placeholder */}
      <section
        className="py-16 px-4 bg-muted/20"
        data-ocid="testimonials.video_section"
      >
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-10"
          >
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-3">
              Watch Patient Stories
            </h2>
            <p className="text-muted-foreground">
              See real smile transformations come to life
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {videoCards.map((title, i) => (
              <motion.div
                key={title}
                data-ocid={`testimonials.video.${i + 1}`}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.12 }}
                className="group relative rounded-xl overflow-hidden glass border border-border hover:border-primary/30 transition-colors duration-300 cursor-pointer"
                style={{ aspectRatio: "16/9" }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-card to-cyan-900/30" />
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
                  <div className="w-14 h-14 rounded-full bg-primary/20 border border-primary/40 flex items-center justify-center group-hover:bg-primary/30 transition-colors duration-200">
                    <Play className="w-6 h-6 text-primary fill-primary ml-0.5" />
                  </div>
                  <span className="font-display font-medium text-foreground text-sm text-center px-4">
                    {title}
                  </span>
                </div>
                <div className="absolute top-3 right-3">
                  <Badge className="bg-card/80 text-muted-foreground border-border text-xs backdrop-blur-sm">
                    Coming Soon
                  </Badge>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
