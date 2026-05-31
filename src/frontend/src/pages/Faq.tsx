import { MessageCircle, Minus, Phone, Plus } from "lucide-react";
import { useState } from "react";

type FaqCategory =
  | "All"
  | "Treatments"
  | "Pain & Comfort"
  | "Technology"
  | "Booking";

interface FaqItem {
  id: number;
  category: Exclude<FaqCategory, "All">;
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    id: 1,
    category: "Treatments",
    question: "How long do dental implants last?",
    answer:
      "With proper care, dental implants can last a lifetime. They're designed to be a permanent solution, fusing with your jawbone to provide a stable foundation. At Happy Tooth, we use premium implants with a 97% success rate.",
  },
  {
    id: 2,
    category: "Treatments",
    question: "Are clear aligners better than traditional braces?",
    answer:
      "Clear aligners offer several advantages: they're virtually invisible, removable for eating, and generally more comfortable. However, traditional braces may be more effective for complex corrections. Our specialists will recommend the best option for your case.",
  },
  {
    id: 3,
    category: "Treatments",
    question: "How long does a smile design procedure take?",
    answer:
      "A complete smile design typically takes 2–4 visits depending on the treatments involved. We'll create a detailed treatment plan and preview your results digitally before any procedure begins.",
  },
  {
    id: 4,
    category: "Pain & Comfort",
    question: "Is dental treatment really pain-free at Happy Tooth?",
    answer:
      "Absolutely. We use advanced local anesthesia techniques and the latest gentle instruments. Most patients report feeling minimal to no discomfort. Our team is trained in anxiety management to ensure a calm, comfortable experience.",
  },
  {
    id: 5,
    category: "Pain & Comfort",
    question: "I'm scared of dentists. What should I do?",
    answer:
      "Dental anxiety is very common. Our team creates a relaxing, judgment-free environment. We use gentle techniques, explain each step before proceeding, and take breaks whenever needed. Many anxious patients become our most loyal ones.",
  },
  {
    id: 6,
    category: "Pain & Comfort",
    question: "Is teeth whitening safe?",
    answer:
      "Yes, professional teeth whitening at our clinic is completely safe. We use clinically approved whitening agents and protect your gums throughout the process. Results can be 3–8 shades brighter.",
  },
  {
    id: 7,
    category: "Technology",
    question: "What advanced technology do you use?",
    answer:
      "We use digital X-rays, intraoral cameras, laser dentistry tools, and advanced sterilization equipment. Our technology reduces procedure time, improves accuracy, and enhances comfort.",
  },
  {
    id: 8,
    category: "Technology",
    question: "Do you have digital smile design?",
    answer:
      "Yes! We use digital smile design software to preview your results before any treatment begins. You'll see exactly how your smile will look.",
  },
  {
    id: 9,
    category: "Booking",
    question: "Do you provide emergency dental care?",
    answer:
      "Yes, we handle dental emergencies during clinic hours. Call 87653 06258 or WhatsApp us for immediate assistance. We do our best to see emergency cases the same day.",
  },
  {
    id: 10,
    category: "Booking",
    question: "How do I book an appointment?",
    answer:
      "You can book through our website, WhatsApp (87653 06258), or call us directly. We confirm appointments within 30 minutes and same-day slots are often available.",
  },
  {
    id: 11,
    category: "Booking",
    question: "What are your working hours?",
    answer:
      "Monday–Friday 10:30 AM – 3:00 PM and 5:00 PM – 8:30 PM (with slight variations). Saturday 10:30 AM – 3:00 PM and 5:30 PM – 8:30 PM. Sunday 10:30 AM – 2:30 PM.",
  },
];

const CATEGORIES: FaqCategory[] = [
  "All",
  "Treatments",
  "Pain & Comfort",
  "Technology",
  "Booking",
];

interface AccordionItemProps {
  item: FaqItem;
  isOpen: boolean;
  onToggle: () => void;
  index: number;
}

function AccordionItem({ item, isOpen, onToggle, index }: AccordionItemProps) {
  return (
    <div
      data-ocid={`faq.item.${index}`}
      className="glass rounded-2xl overflow-hidden border border-border/40 transition-premium"
    >
      <button
        type="button"
        onClick={onToggle}
        data-ocid={`faq.toggle.${index}`}
        className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left transition-premium hover:bg-primary/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
        aria-expanded={isOpen}
      >
        <span className="font-display text-base font-semibold text-foreground leading-snug pr-2">
          {item.question}
        </span>
        <span
          className={`shrink-0 flex items-center justify-center w-8 h-8 rounded-full border transition-premium ${
            isOpen
              ? "bg-primary border-primary text-primary-foreground"
              : "border-border/60 text-muted-foreground"
          }`}
        >
          {isOpen ? (
            <Minus className="w-4 h-4" />
          ) : (
            <Plus className="w-4 h-4" />
          )}
        </span>
      </button>

      <div
        className="overflow-hidden transition-all duration-500 ease-in-out"
        style={{
          maxHeight: isOpen ? "400px" : "0px",
          opacity: isOpen ? 1 : 0,
        }}
      >
        <div className="px-6 pb-6">
          <div className="h-px bg-border/40 mb-4" />
          <p className="text-muted-foreground leading-relaxed text-sm font-body">
            {item.answer}
          </p>
        </div>
      </div>
    </div>
  );
}

export function FaqPage() {
  const [activeCategory, setActiveCategory] = useState<FaqCategory>("All");
  const [openId, setOpenId] = useState<number | null>(null);

  const filtered =
    activeCategory === "All"
      ? FAQ_ITEMS
      : FAQ_ITEMS.filter((f) => f.category === activeCategory);

  const toggle = (id: number) => setOpenId((prev) => (prev === id ? null : id));

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section
        data-ocid="faq.page"
        className="relative py-24 md:py-32 overflow-hidden bg-background"
      >
        {/* Decorative glow */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="w-[600px] h-[400px] rounded-full bg-primary/5 blur-[120px]" />
        </div>

        <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <div className="inline-flex items-center gap-2 glass border border-primary/30 rounded-full px-4 py-1.5 text-xs font-display font-medium text-primary mb-6 tracking-widest uppercase">
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
            Support & Information
          </div>

          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-4 leading-tight">
            Frequently Asked
            <span className="block gradient-teal bg-clip-text text-transparent">
              Questions
            </span>
          </h1>

          <p className="text-muted-foreground text-lg font-body max-w-xl mx-auto">
            Everything you need to know before your visit
          </p>
        </div>
      </section>

      {/* Category Filter */}
      <section className="sticky top-16 z-20 bg-background/80 backdrop-blur-lg border-b border-border/40 py-4">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div
            data-ocid="faq.filter"
            className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none"
            role="tablist"
            aria-label="FAQ categories"
          >
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={activeCategory === cat}
                data-ocid="faq.filter.tab"
                onClick={() => {
                  setActiveCategory(cat);
                  setOpenId(null);
                }}
                className={`shrink-0 px-4 py-2 rounded-full text-sm font-display font-medium transition-premium whitespace-nowrap ${
                  activeCategory === cat
                    ? "bg-primary text-primary-foreground shadow-glow-teal"
                    : "glass border border-border/40 text-muted-foreground hover:border-primary/40 hover:text-primary"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="py-16 bg-background">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          {filtered.length === 0 ? (
            <div
              data-ocid="faq.empty_state"
              className="text-center py-16 text-muted-foreground font-body"
            >
              No questions found in this category.
            </div>
          ) : (
            <div className="space-y-3">
              {filtered.map((item, idx) => (
                <AccordionItem
                  key={item.id}
                  item={item}
                  isOpen={openId === item.id}
                  onToggle={() => toggle(item.id)}
                  index={idx + 1}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Still Have Questions CTA */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center">
          <div
            data-ocid="faq.cta.section"
            className="glass border border-primary/20 rounded-3xl p-10 md:p-14 relative overflow-hidden"
          >
            {/* Glow accent */}
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
              <div className="w-80 h-40 rounded-full bg-primary/8 blur-3xl" />
            </div>

            <div className="relative z-10">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-3">
                Still have questions?
              </h2>
              <p className="text-muted-foreground font-body mb-8">
                We're happy to help. Reach out and we'll get back to you
                instantly.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <a
                  href="https://wa.me/918765306258"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-ocid="faq.whatsapp_button"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-full bg-primary text-primary-foreground font-display font-semibold text-sm shadow-glow-teal transition-premium hover:scale-105 hover:brightness-110"
                >
                  <MessageCircle className="w-5 h-5" />
                  WhatsApp Us
                </a>

                <a
                  href="tel:+918765306258"
                  data-ocid="faq.call_button"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-full glass border border-border/60 text-foreground font-display font-semibold text-sm transition-premium hover:border-primary/60 hover:text-primary hover:scale-105"
                >
                  <Phone className="w-5 h-5" />
                  Call Clinic
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
