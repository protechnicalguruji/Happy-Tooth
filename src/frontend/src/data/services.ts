import type { Service } from "@/types";

export const heroServices: Service[] = [
  {
    id: "dental-implants",
    name: "Dental Implants",
    description:
      "Permanent tooth replacement with titanium implants that look, feel, and function like natural teeth. Lifetime durability with a 98% success rate.",
    icon: "🦷",
    hero: true,
    category: "hero",
    whatsappMsg:
      "Hi, I'm interested in Dental Implants. Can you share more details?",
  },
  {
    id: "clear-aligners",
    name: "Clear Aligners",
    description:
      "Nearly invisible, removable aligners crafted with precision digital scanning. Straighten your teeth comfortably without metal brackets or wires.",
    icon: "✨",
    hero: true,
    category: "hero",
    whatsappMsg:
      "Hi, I'm interested in Clear Aligners. Can you share more details?",
  },
  {
    id: "smile-designing",
    name: "Smile Designing",
    description:
      "Bespoke smile makeovers combining veneers, whitening, contouring and more. Achieve your dream smile with our expert cosmetic team.",
    icon: "💎",
    hero: true,
    category: "hero",
    whatsappMsg:
      "Hi, I'm interested in Smile Designing. Can you share more details?",
  },
];

export const generalServices: Service[] = [
  {
    id: "root-canal",
    name: "Root Canal Treatment",
    description:
      "Pain-free endodontic therapy using rotary instruments and apex locators for precision and comfort.",
    icon: "🔬",
    category: "general",
  },
  {
    id: "braces",
    name: "Teeth Braces",
    description:
      "Metal and ceramic orthodontic braces for effective, long-lasting teeth alignment correction.",
    icon: "⚙️",
    category: "general",
  },
  {
    id: "cleaning",
    name: "Teeth Cleaning",
    description:
      "Professional dental prophylaxis removing plaque, tartar and surface stains for a healthier mouth.",
    icon: "🌊",
    category: "general",
  },
  {
    id: "whitening",
    name: "Teeth Whitening",
    description:
      "Advanced laser and bleaching whitening for a dramatically brighter, confident smile in one visit.",
    icon: "⭐",
    category: "general",
  },
  {
    id: "crown",
    name: "Tooth Crown",
    description:
      "Custom-fabricated ceramic and zirconia crowns that restore damaged teeth with a natural appearance.",
    icon: "👑",
    category: "general",
  },
  {
    id: "bridges",
    name: "Dental Bridges",
    description:
      "Fixed prosthetic bridges that seamlessly replace missing teeth and restore your complete smile.",
    icon: "🌉",
    category: "general",
  },
  {
    id: "extraction",
    name: "Tooth Extraction",
    description:
      "Gentle, atraumatic extractions with local anesthesia for a comfortable, anxiety-free experience.",
    icon: "🩺",
    category: "general",
  },
  {
    id: "scaling",
    name: "Teeth Scaling",
    description:
      "Deep ultrasonic scaling to remove calculus and prevent gum disease progression.",
    icon: "🔭",
    category: "general",
  },
  {
    id: "gingivitis",
    name: "Gingivitis Treatment",
    description:
      "Targeted treatment for inflamed gums, halting early-stage gum disease before it worsens.",
    icon: "🌿",
    category: "general",
  },
  {
    id: "gum-surgery",
    name: "Gum Surgeries",
    description:
      "Advanced periodontal surgeries including flap surgery and gum grafting for severe gum conditions.",
    icon: "🏥",
    category: "general",
  },
];

export const allServices: Service[] = [...heroServices, ...generalServices];

export const WHATSAPP_NUMBER = "918765306258";
export const PHONE_NUMBER = "+918765306258";
export const CLINIC_ADDRESS =
  "Gole Ka Mandir Rd, Hanuman Nagar, Morar, Gwalior, MP 474005";
export const MAPS_URL = "https://maps.app.goo.gl/QYmBDdvWGFouNPXx9";

export const workingHours = [
  { day: "Monday", hours: "10:30 AM–3 PM, 5–8:30 PM" },
  { day: "Tuesday", hours: "10:30 AM–3 PM, 5–8:30 PM" },
  { day: "Wednesday", hours: "10:30 AM–3 PM, 5:30–8:30 PM" },
  { day: "Thursday", hours: "10:30 AM–3 PM, 5–8:30 PM" },
  { day: "Friday", hours: "10:30 AM–2:30 PM, 5:30–9 PM" },
  { day: "Saturday", hours: "10:30 AM–3 PM, 5:30–8:30 PM" },
  { day: "Sunday", hours: "10:30 AM–2:30 PM" },
];
