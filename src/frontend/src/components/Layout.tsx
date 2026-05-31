import { Button } from "@/components/ui/button";
import {
  CLINIC_ADDRESS,
  MAPS_URL,
  PHONE_NUMBER,
  WHATSAPP_NUMBER,
  workingHours,
} from "@/data/services";
import { Link, useLocation } from "@tanstack/react-router";
import {
  Calendar,
  ChevronDown,
  Menu,
  MessageCircle,
  Moon,
  Phone,
  Sun,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Gallery", href: "/gallery" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

const moreLinks = [
  { label: "Testimonials", href: "/testimonials" },
  { label: "Meet the Doctor", href: "/doctor" },
  { label: "Technology", href: "/technology" },
  { label: "Emergency", href: "/emergency" },
  { label: "FAQ", href: "/faq" },
];

function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return <div className="w-9 h-9" />;
  return (
    <button
      type="button"
      data-ocid="nav.theme_toggle"
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      className="w-9 h-9 rounded-lg flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-smooth"
      aria-label="Toggle theme"
    >
      {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
    </button>
  );
}

interface LayoutProps {
  children: React.ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  // biome-ignore lint/correctness/useExhaustiveDependencies: location.pathname triggers mobile close
  useEffect(() => setMobileOpen(false), [location.pathname]);

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hi, I'd like to book an appointment at Happy Tooth.")}`;

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Sticky header */}
      <header
        data-ocid="nav.header"
        className={`fixed top-0 left-0 right-0 z-50 transition-premium ${
          scrolled
            ? "glass shadow-elevated border-b border-border/50"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link
              to="/"
              className="flex items-center gap-2.5 group"
              data-ocid="nav.logo_link"
            >
              <div className="w-8 h-8 rounded-lg gradient-teal flex items-center justify-center shadow-glow-teal group-hover:scale-110 transition-smooth">
                <span className="text-lg">🦷</span>
              </div>
              <div className="leading-tight">
                <div className="font-display font-bold text-base text-foreground tracking-tight">
                  Happy Tooth
                </div>
                <div className="text-[10px] text-muted-foreground tracking-widest uppercase">
                  Gwalior
                </div>
              </div>
            </Link>

            {/* Desktop nav */}
            <nav className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  data-ocid={`nav.${link.label.toLowerCase()}_link`}
                  className="px-3 py-1.5 text-sm rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted/40 transition-smooth"
                  activeProps={{
                    className:
                      "px-3 py-1.5 text-sm rounded-lg text-primary bg-primary/10 transition-smooth",
                  }}
                >
                  {link.label}
                </Link>
              ))}
              {/* More dropdown */}
              <div className="relative" data-ocid="nav.more_dropdown">
                <button
                  type="button"
                  onClick={() => setMoreOpen((v) => !v)}
                  onBlur={() => setTimeout(() => setMoreOpen(false), 150)}
                  data-ocid="nav.more_button"
                  className="flex items-center gap-1 px-3 py-1.5 text-sm rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted/40 transition-smooth"
                >
                  More{" "}
                  <ChevronDown
                    size={13}
                    className={`transition-smooth ${moreOpen ? "rotate-180" : ""}`}
                  />
                </button>
                <AnimatePresence>
                  {moreOpen && (
                    <motion.div
                      key="more-dropdown"
                      initial={{ opacity: 0, y: -6, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -6, scale: 0.97 }}
                      transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                      className="absolute top-full right-0 mt-1.5 w-44 glass rounded-xl border border-border/50 shadow-elevated overflow-hidden z-50"
                    >
                      {moreLinks.map((link) => (
                        <Link
                          key={link.href}
                          to={link.href}
                          data-ocid={`nav.${link.label.toLowerCase().replace(/ /g, "_")}_link`}
                          className="block px-4 py-2.5 text-sm text-muted-foreground hover:text-foreground hover:bg-muted/40 transition-smooth"
                          activeProps={{
                            className:
                              "block px-4 py-2.5 text-sm text-primary bg-primary/10 transition-smooth",
                          }}
                        >
                          {link.label}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </nav>

            {/* Right actions */}
            <div className="hidden md:flex items-center gap-2">
              <ThemeToggle />
              <Link to="/book" data-ocid="nav.book_button">
                <Button
                  size="sm"
                  className="gradient-teal text-primary-foreground shadow-glow-teal hover:opacity-90 transition-smooth font-medium"
                >
                  Book Appointment
                </Button>
              </Link>
            </div>

            {/* Mobile menu button */}
            <div className="flex md:hidden items-center gap-2">
              <ThemeToggle />
              <button
                type="button"
                data-ocid="nav.mobile_menu_toggle"
                onClick={() => setMobileOpen(!mobileOpen)}
                className="w-9 h-9 rounded-lg flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-smooth"
                aria-label="Toggle mobile menu"
              >
                {mobileOpen ? <X size={18} /> : <Menu size={18} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              key="mobile-menu"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="md:hidden glass border-t border-border/50 overflow-hidden"
              data-ocid="nav.mobile_menu"
            >
              <div className="px-4 py-4 flex flex-col gap-1">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    to={link.href}
                    data-ocid={`nav.mobile_${link.label.toLowerCase()}_link`}
                    className="px-3 py-2.5 text-sm rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted/40 transition-smooth"
                    activeProps={{
                      className:
                        "px-3 py-2.5 text-sm rounded-lg text-primary bg-primary/10 transition-smooth",
                    }}
                  >
                    {link.label}
                  </Link>
                ))}
                <div className="border-t border-border/30 mt-1 pt-1">
                  <p className="px-3 py-1 text-[10px] font-semibold text-muted-foreground/60 uppercase tracking-widest">
                    More
                  </p>
                  {moreLinks.map((link) => (
                    <Link
                      key={link.href}
                      to={link.href}
                      data-ocid={`nav.mobile_${link.label.toLowerCase().replace(/ /g, "_")}_link`}
                      className="block px-3 py-2.5 text-sm rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted/40 transition-smooth"
                      activeProps={{
                        className:
                          "block px-3 py-2.5 text-sm rounded-lg text-primary bg-primary/10 transition-smooth",
                      }}
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
                <div className="pt-2 border-t border-border/50 mt-1">
                  <Link
                    to="/book"
                    className="block"
                    data-ocid="nav.mobile_book_button"
                  >
                    <Button className="w-full gradient-teal text-primary-foreground shadow-glow-teal">
                      Book Appointment
                    </Button>
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Main content */}
      <main className="flex-1 pt-16">{children}</main>

      {/* Footer */}
      <footer className="bg-card border-t border-border/50" data-ocid="footer">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Brand */}
            <div className="lg:col-span-1">
              <div className="flex items-center gap-2.5 mb-4">
                <div className="w-8 h-8 rounded-lg gradient-teal flex items-center justify-center shadow-glow-teal">
                  <span className="text-lg">🦷</span>
                </div>
                <div>
                  <div className="font-display font-bold text-sm text-foreground">
                    Happy Tooth
                  </div>
                  <div className="text-[10px] text-muted-foreground tracking-widest uppercase">
                    Premium Dental Clinic
                  </div>
                </div>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Luxury pain-free dental care with advanced technology in the
                heart of Gwalior.
              </p>
              <div className="flex items-center gap-2 mt-4">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-ocid="footer.whatsapp_link"
                  className="w-8 h-8 rounded-lg bg-muted/50 flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-primary/10 transition-smooth"
                  aria-label="WhatsApp"
                >
                  <MessageCircle size={15} />
                </a>
                <a
                  href={`tel:${PHONE_NUMBER}`}
                  data-ocid="footer.phone_link"
                  className="w-8 h-8 rounded-lg bg-muted/50 flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-primary/10 transition-smooth"
                  aria-label="Call us"
                >
                  <Phone size={15} />
                </a>
              </div>
            </div>

            {/* Quick links */}
            <div>
              <h3 className="font-display text-sm font-semibold text-foreground mb-4">
                Quick Links
              </h3>
              <ul className="space-y-2">
                {[
                  { label: "About Clinic", href: "/about" },
                  { label: "Services", href: "/services" },
                  { label: "Smile Gallery", href: "/gallery" },
                  { label: "Testimonials", href: "/testimonials" },
                  { label: "Blog", href: "/blog" },
                  { label: "FAQ", href: "/faq" },
                ].map((l) => (
                  <li key={l.href}>
                    <Link
                      to={l.href}
                      className="text-xs text-muted-foreground hover:text-primary transition-smooth"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h3 className="font-display text-sm font-semibold text-foreground mb-4">
                Contact
              </h3>
              <div className="space-y-3">
                <a
                  href={MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-ocid="footer.address_link"
                  className="text-xs text-muted-foreground hover:text-primary transition-smooth block leading-relaxed"
                >
                  {CLINIC_ADDRESS}
                </a>
                <a
                  href={`tel:${PHONE_NUMBER}`}
                  data-ocid="footer.phone_text_link"
                  className="text-xs text-muted-foreground hover:text-primary transition-smooth block"
                >
                  📞 87653 06258
                </a>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-ocid="footer.whatsapp_text_link"
                  className="text-xs text-muted-foreground hover:text-primary transition-smooth block"
                >
                  💬 WhatsApp Consultation
                </a>
              </div>
            </div>

            {/* Hours */}
            <div>
              <h3 className="font-display text-sm font-semibold text-foreground mb-4">
                Working Hours
              </h3>
              <div className="space-y-1.5">
                {workingHours.map((wh) => (
                  <div key={wh.day} className="flex justify-between text-xs">
                    <span className="text-muted-foreground">{wh.day}</span>
                    <span className="text-foreground/70 text-right ml-2">
                      {wh.hours}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="border-t border-border/30 mt-8 pt-6 flex flex-col sm:flex-row items-center justify-between gap-2">
            <p className="text-xs text-muted-foreground">
              © {new Date().getFullYear()} Happy Tooth Dental Clinic. All rights
              reserved.
            </p>
            <p className="text-xs text-muted-foreground">
              Built with love using{" "}
              <a
                href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary transition-smooth"
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </div>
      </footer>

      {/* Mobile floating CTAs */}
      <div
        className="fixed bottom-4 left-0 right-0 z-40 flex justify-center gap-2 px-4 md:hidden"
        data-ocid="mobile.floating_cta"
      >
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          data-ocid="mobile.whatsapp_button"
          className="flex items-center gap-1.5 px-4 py-2.5 rounded-full glass shadow-elevated text-xs font-medium text-foreground hover:text-primary transition-smooth"
          aria-label="WhatsApp"
        >
          <MessageCircle size={14} className="text-primary" />
          <span>WhatsApp</span>
        </a>
        <a
          href={`tel:${PHONE_NUMBER}`}
          data-ocid="mobile.call_button"
          className="flex items-center gap-1.5 px-4 py-2.5 rounded-full glass shadow-elevated text-xs font-medium text-foreground hover:text-primary transition-smooth"
          aria-label="Call Now"
        >
          <Phone size={14} className="text-primary" />
          <span>Call Now</span>
        </a>
        <Link
          to="/book"
          data-ocid="mobile.book_button"
          className="flex items-center gap-1.5 px-4 py-2.5 rounded-full gradient-teal shadow-glow-teal text-xs font-medium text-primary-foreground transition-smooth"
        >
          <Calendar size={14} />
          <span>Book</span>
        </Link>
      </div>
    </div>
  );
}
