import type { ReactNode } from "react";
interface EmergencyType {
  icon: ReactNode;
  title: string;
  desc: string;
}

interface ActionStep {
  num: number;
  title: string;
  desc: string;
}

interface TrustSignal {
  icon: ReactNode;
  title: string;
  desc: string;
}

export function EmergencyPage() {
  const emergencyTypes: EmergencyType[] = [
    {
      icon: (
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
            d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z"
          />
        </svg>
      ),
      title: "Severe Toothache",
      desc: "Intense, throbbing pain that doesn't subside — may indicate infection or nerve damage.",
    },
    {
      icon: (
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
            d="M9.75 9.75l4.5 4.5m0-4.5l-4.5 4.5M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
      ),
      title: "Knocked Out Tooth",
      desc: "Time-critical — act within 30 minutes to save the tooth. Keep it moist immediately.",
    },
    {
      icon: (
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
            d="M11.42 15.17L17.25 21A2.652 2.652 0 0021 17.25l-5.877-5.877M11.42 15.17l2.496-3.03c.317-.384.74-.626 1.208-.766M11.42 15.17L7.61 19.28a2.652 2.652 0 01-3.75-3.75l3.836-3.836m5.567-5.567c.53-.53 1.294-.773 2.043-.577l.165.046a2.652 2.652 0 002.138-.636l.084-.074a2.652 2.652 0 013.75 3.75l-.074.084a2.652 2.652 0 00-.636 2.138l.046.165c.196.749-.047 1.514-.577 2.043L14.5 9.5"
          />
        </svg>
      ),
      title: "Broken or Chipped Tooth",
      desc: "Sharp edges can injure soft tissue. Immediate care prevents further damage or infection.",
    },
    {
      icon: (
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
            d="M20.25 7.5l-.625 10.632a2.25 2.25 0 01-2.247 2.118H6.622a2.25 2.25 0 01-2.247-2.118L3.75 7.5m8.25 3v6.75m0 0l-3-3m3 3l3-3M3.75 7.5h16.5M5.625 7.5a1.125 1.125 0 01-1.125-1.125v-1.5a1.125 1.125 0 011.125-1.125h12.75a1.125 1.125 0 011.125 1.125v1.5a1.125 1.125 0 01-1.125 1.125"
          />
        </svg>
      ),
      title: "Lost Crown or Filling",
      desc: "Exposed nerve or decay risk — causes sensitivity and pain if left untreated.",
    },
    {
      icon: (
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
            d="M12 9v3.75m0-10.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.75c0 5.592 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.57-.598-3.75h-.152c-3.196 0-6.1-1.249-8.25-3.286zm0 13.036h.008v.008H12v-.008z"
          />
        </svg>
      ),
      title: "Dental Abscess",
      desc: "Pus-filled infection that can spread rapidly. Fever, swelling, and throbbing pain — urgent care needed.",
    },
    {
      icon: (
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
            d="M15.182 15.182a4.5 4.5 0 01-6.364 0M21 12a9 9 0 11-18 0 9 9 0 0118 0zM9.75 9.75c0 .414-.168.75-.375.75S9 10.164 9 9.75 9.168 9 9.375 9s.375.336.375.75zm-.375 0h.008v.015h-.008V9.75zm5.625 0c0 .414-.168.75-.375.75s-.375-.336-.375-.75.168-.75.375-.75.375.336.375.75zm-.375 0h.008v.015h-.008V9.75z"
          />
        </svg>
      ),
      title: "Swollen Jaw or Gums",
      desc: "Swelling may indicate a serious infection. Do not ignore — it can worsen quickly.",
    },
  ];

  const steps: ActionStep[] = [
    {
      num: 1,
      title: "Keep the tooth moist",
      desc: "If a tooth is knocked out, place it in milk or hold it under your tongue to preserve it.",
    },
    {
      num: 2,
      title: "Apply a cold compress",
      desc: "For swelling or pain, apply ice wrapped in cloth to the outside of your cheek for 20 minutes.",
    },
    {
      num: 3,
      title: "Avoid hot or cold foods",
      desc: "Temperature extremes aggravate exposed nerves — stick to room-temperature liquids only.",
    },
    {
      num: 4,
      title: "Call us immediately",
      desc: "Our team will guide you through the next steps and prepare for your arrival.",
    },
  ];

  const trustSignals: TrustSignal[] = [
    {
      icon: (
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
            d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
      ),
      title: "Pain-Free Protocol",
      desc: "Advanced numbing techniques that make every procedure comfortable and stress-free.",
    },
    {
      icon: (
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
            d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
      ),
      title: "Same-Visit Treatment",
      desc: "We prioritize emergency cases and aim to resolve your issue on the same visit.",
    },
    {
      icon: (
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
            d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z"
          />
        </svg>
      ),
      title: "Expert Team",
      desc: "Experienced dental professionals who handle emergencies with calm precision.",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* HERO */}
      <section className="relative overflow-hidden bg-background pt-16 pb-20">
        {/* Pulsing bg accent */}
        <div className="absolute inset-0 pointer-events-none">
          <div
            className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full opacity-10"
            style={{
              background:
                "radial-gradient(circle, oklch(0.55 0.22 25) 0%, transparent 70%)",
              animation: "pulse-emergency 2.5s ease-in-out infinite",
            }}
          />
          <div
            className="absolute top-1/4 right-0 w-[400px] h-[400px] rounded-full opacity-8"
            style={{
              background:
                "radial-gradient(circle, oklch(0.65 0.18 190) 0%, transparent 70%)",
            }}
          />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          {/* Badge */}
          <div
            className="inline-flex items-center gap-2 mb-8"
            data-ocid="emergency.badge"
          >
            <span
              className="w-2 h-2 rounded-full bg-destructive"
              style={{ animation: "pulse-emergency 1.2s ease-in-out infinite" }}
            />
            <span className="text-xs font-display tracking-[0.25em] uppercase text-destructive font-semibold px-4 py-1.5 rounded-full border border-destructive/40 bg-destructive/10">
              Emergency Dental Care
            </span>
            <span
              className="w-2 h-2 rounded-full bg-destructive"
              style={{
                animation: "pulse-emergency 1.2s ease-in-out infinite 0.6s",
              }}
            />
          </div>

          <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-foreground mb-6 leading-[1.05]">
            Dental Emergency?
            <br />
            <span className="text-primary">We&apos;re Here.</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-xl mx-auto mb-12 leading-relaxed">
            Don&apos;t wait — call us now for immediate assistance. Every minute
            matters.
          </p>

          <div
            className="flex flex-col sm:flex-row gap-4 justify-center"
            data-ocid="emergency.hero_ctas"
          >
            <a
              href="tel:+918765306258"
              data-ocid="emergency.call_button"
              className="group inline-flex items-center justify-center gap-3 px-8 py-5 rounded-2xl bg-destructive text-destructive-foreground font-display font-bold text-lg transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:brightness-110"
              style={{ boxShadow: "0 0 40px oklch(0.55 0.22 25 / 0.35)" }}
            >
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                className="w-6 h-6 flex-shrink-0"
                aria-hidden={true}
              >
                <path
                  fillRule="evenodd"
                  d="M1.5 4.5a3 3 0 013-3h1.372c.86 0 1.61.586 1.819 1.42l1.105 4.423a1.875 1.875 0 01-.694 1.955l-1.293.97c-.135.101-.164.249-.126.352a11.285 11.285 0 006.697 6.697c.103.038.25.009.352-.126l.97-1.293a1.875 1.875 0 011.955-.694l4.423 1.105c.834.209 1.42.959 1.42 1.82V19.5a3 3 0 01-3 3h-2.25C8.552 22.5 1.5 15.448 1.5 6.75V4.5z"
                  clipRule="evenodd"
                />
              </svg>
              Call Now: 87653 06258
            </a>
            <a
              href="https://wa.me/918765306258?text=Hi%2C%20I%20have%20a%20dental%20emergency%20and%20need%20immediate%20help."
              target="_blank"
              rel="noopener noreferrer"
              data-ocid="emergency.whatsapp_button"
              className="inline-flex items-center justify-center gap-3 px-8 py-5 rounded-2xl border-2 border-primary/50 text-primary font-display font-bold text-lg transition-all duration-300 hover:scale-105 hover:border-primary hover:bg-primary/10 glass"
            >
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                className="w-6 h-6 flex-shrink-0"
                aria-hidden={true}
              >
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                <path d="M12 0C5.373 0 0 5.373 0 12c0 2.126.557 4.126 1.526 5.858L0 24l6.335-1.499A11.955 11.955 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.885 0-3.666-.496-5.21-1.365l-.374-.213-3.76.889.908-3.671-.233-.385A10 10 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z" />
              </svg>
              WhatsApp Us Immediately
            </a>
          </div>
        </div>
      </section>

      {/* WHAT COUNTS AS AN EMERGENCY */}
      <section
        className="py-20 bg-muted/30"
        data-ocid="emergency.types_section"
      >
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-14">
            <span className="text-xs font-display tracking-[0.2em] uppercase text-primary font-semibold mb-4 block">
              Recognize the Signs
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
              What Counts as a Dental Emergency?
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              If you&apos;re unsure, err on the side of caution. Call us and
              we&apos;ll advise you instantly.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {emergencyTypes.map((item, i) => (
              <div
                key={item.title}
                data-ocid={`emergency.type_card.${i + 1}`}
                className="glass rounded-2xl p-6 border border-destructive/15 hover:border-destructive/40 transition-all duration-300 group hover:scale-[1.02]"
              >
                <div className="w-12 h-12 rounded-xl bg-destructive/10 flex items-center justify-center text-destructive mb-4 group-hover:bg-destructive/20 transition-colors">
                  {item.icon}
                </div>
                <h3 className="font-display font-semibold text-foreground text-lg mb-2">
                  {item.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* IMMEDIATE ACTIONS */}
      <section
        className="py-20 bg-background"
        data-ocid="emergency.actions_section"
      >
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-14">
            <span className="text-xs font-display tracking-[0.2em] uppercase text-primary font-semibold mb-4 block">
              Stay Calm
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
              What To Do While You Come In
            </h2>
            <p className="text-muted-foreground max-w-md mx-auto">
              These steps can make a significant difference in your treatment
              outcome.
            </p>
          </div>

          <div className="space-y-5">
            {steps.map((step) => (
              <div
                key={step.num}
                data-ocid={`emergency.step.${step.num}`}
                className="flex items-start gap-6 glass rounded-2xl p-6 border border-border/50 hover:border-primary/30 transition-all duration-300 group"
              >
                <div
                  className="flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center font-display font-bold text-xl text-primary-foreground shadow-glow-teal"
                  style={{
                    background:
                      "linear-gradient(135deg, oklch(0.65 0.18 190), oklch(0.55 0.2 200))",
                  }}
                >
                  {step.num}
                </div>
                <div className="min-w-0">
                  <h3 className="font-display font-semibold text-foreground text-lg mb-1.5 group-hover:text-primary transition-colors">
                    {step.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section
        className="py-20 bg-muted/30"
        data-ocid="emergency.contact_section"
      >
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-14">
            <span className="text-xs font-display tracking-[0.2em] uppercase text-destructive font-semibold mb-4 block">
              Reach Us Now
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
              Get Immediate Help
            </h2>
            <p className="text-muted-foreground">
              Available for emergency cases during clinic hours — we&apos;ll fit
              you in.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Phone */}
            <div className="glass rounded-2xl p-8 border border-border/50 flex flex-col items-center text-center gap-5 hover:border-destructive/40 transition-all duration-300 group">
              <div className="w-14 h-14 rounded-2xl bg-destructive/10 flex items-center justify-center text-destructive group-hover:bg-destructive/20 transition-colors">
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="w-7 h-7"
                  aria-hidden={true}
                >
                  <path
                    fillRule="evenodd"
                    d="M1.5 4.5a3 3 0 013-3h1.372c.86 0 1.61.586 1.819 1.42l1.105 4.423a1.875 1.875 0 01-.694 1.955l-1.293.97c-.135.101-.164.249-.126.352a11.285 11.285 0 006.697 6.697c.103.038.25.009.352-.126l.97-1.293a1.875 1.875 0 011.955-.694l4.423 1.105c.834.209 1.42.959 1.42 1.82V19.5a3 3 0 01-3 3h-2.25C8.552 22.5 1.5 15.448 1.5 6.75V4.5z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
              <div>
                <p className="font-display font-semibold text-foreground text-lg mb-1">
                  Call Directly
                </p>
                <p className="text-3xl font-display font-bold text-foreground tracking-wide mb-4">
                  87653 06258
                </p>
              </div>
              <a
                href="tel:+918765306258"
                data-ocid="emergency.contact_call_button"
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-destructive text-destructive-foreground font-display font-semibold transition-all duration-300 hover:brightness-110 hover:scale-105 text-sm"
                style={{ boxShadow: "0 0 24px oklch(0.55 0.22 25 / 0.3)" }}
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="w-4 h-4"
                  aria-hidden={true}
                >
                  <path
                    fillRule="evenodd"
                    d="M1.5 4.5a3 3 0 013-3h1.372c.86 0 1.61.586 1.819 1.42l1.105 4.423a1.875 1.875 0 01-.694 1.955l-1.293.97c-.135.101-.164.249-.126.352a11.285 11.285 0 006.697 6.697c.103.038.25.009.352-.126l.97-1.293a1.875 1.875 0 011.955-.694l4.423 1.105c.834.209 1.42.959 1.42 1.82V19.5a3 3 0 01-3 3h-2.25C8.552 22.5 1.5 15.448 1.5 6.75V4.5z"
                    clipRule="evenodd"
                  />
                </svg>
                Call Now
              </a>
            </div>

            {/* WhatsApp */}
            <div className="glass rounded-2xl p-8 border border-border/50 flex flex-col items-center text-center gap-5 hover:border-primary/40 transition-all duration-300 group">
              <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary/20 transition-colors">
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="w-7 h-7"
                  aria-hidden={true}
                >
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                  <path d="M12 0C5.373 0 0 5.373 0 12c0 2.126.557 4.126 1.526 5.858L0 24l6.335-1.499A11.955 11.955 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.885 0-3.666-.496-5.21-1.365l-.374-.213-3.76.889.908-3.671-.233-.385A10 10 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z" />
                </svg>
              </div>
              <div>
                <p className="font-display font-semibold text-foreground text-lg mb-1">
                  WhatsApp Chat
                </p>
                <p className="text-3xl font-display font-bold text-foreground tracking-wide mb-4">
                  87653 06258
                </p>
              </div>
              <a
                href="https://wa.me/918765306258?text=Hi%2C%20I%20have%20a%20dental%20emergency%20and%20need%20immediate%20help."
                target="_blank"
                rel="noopener noreferrer"
                data-ocid="emergency.contact_whatsapp_button"
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-display font-semibold transition-all duration-300 hover:scale-105 text-sm text-primary-foreground"
                style={{
                  background:
                    "linear-gradient(135deg, oklch(0.65 0.18 190), oklch(0.55 0.2 200))",
                  boxShadow: "0 0 24px oklch(0.65 0.18 190 / 0.3)",
                }}
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="w-4 h-4"
                  aria-hidden={true}
                >
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                  <path d="M12 0C5.373 0 0 5.373 0 12c0 2.126.557 4.126 1.526 5.858L0 24l6.335-1.499A11.955 11.955 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.885 0-3.666-.496-5.21-1.365l-.374-.213-3.76.889.908-3.671-.233-.385A10 10 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z" />
                </svg>
                Chat on WhatsApp
              </a>
            </div>

            {/* Address & Hours */}
            <div className="glass rounded-2xl p-8 border border-border/50 flex flex-col items-center text-center gap-5 hover:border-border transition-all duration-300 group">
              <div className="w-14 h-14 rounded-2xl bg-muted flex items-center justify-center text-muted-foreground">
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
                    d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z"
                  />
                </svg>
              </div>
              <div className="space-y-2">
                <p className="font-display font-semibold text-foreground text-lg">
                  Find Us
                </p>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Gole Ka Mandir Rd, Hanuman Nagar,
                  <br />
                  Morar, Gwalior, MP 474005
                </p>
                <p className="text-xs text-muted-foreground mt-3 pt-3 border-t border-border/40">
                  Emergency cases seen during clinic hours
                </p>
              </div>
              <a
                href="https://maps.app.goo.gl/QYmBDdvWGFouNPXx9"
                target="_blank"
                rel="noopener noreferrer"
                data-ocid="emergency.directions_button"
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl border border-border text-foreground font-display font-semibold transition-all duration-300 hover:scale-105 hover:border-primary/40 hover:bg-primary/5 text-sm"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  className="w-4 h-4"
                  aria-hidden={true}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 6.75V15m6-6v8.25m.503 3.498l4.875-2.437c.381-.19.622-.58.622-1.006V4.82c0-.836-.88-1.38-1.628-1.006l-3.869 1.934c-.317.159-.69.159-1.006 0L9.503 3.252a1.125 1.125 0 00-1.006 0L3.622 5.689C3.24 5.88 3 6.27 3 6.695V19.18c0 .836.88 1.38 1.628 1.006l3.869-1.934c.317-.159.69-.159 1.006 0l4.994 2.497c.317.158.69.158 1.006 0z"
                  />
                </svg>
                Get Directions
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* REASSURANCE */}
      <section
        className="py-20 bg-background"
        data-ocid="emergency.reassurance_section"
      >
        <div className="max-w-4xl mx-auto px-6 text-center">
          <span className="text-xs font-display tracking-[0.2em] uppercase text-primary font-semibold mb-4 block">
            You&apos;re Not Alone
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
            You&apos;re in Safe Hands
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto mb-16 leading-relaxed">
            Our team handles dental emergencies with calm expertise and zero
            judgment. Walk in — we&apos;ll take care of the rest.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
            {trustSignals.map((signal, i) => (
              <div
                key={signal.title}
                data-ocid={`emergency.trust_signal.${i + 1}`}
                className="glass rounded-2xl p-7 border border-border/40 hover:border-primary/30 transition-all duration-300 group text-center"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary mx-auto mb-4 group-hover:bg-primary/20 transition-colors">
                  {signal.icon}
                </div>
                <h3 className="font-display font-semibold text-foreground text-lg mb-2">
                  {signal.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {signal.desc}
                </p>
              </div>
            ))}
          </div>

          {/* Final CTA */}
          <div
            className="glass rounded-3xl p-10 border border-primary/20 relative overflow-hidden"
            data-ocid="emergency.final_cta"
          >
            <div
              className="absolute inset-0 pointer-events-none rounded-3xl opacity-20"
              style={{
                background:
                  "radial-gradient(ellipse at center, oklch(0.65 0.18 190 / 0.3) 0%, transparent 70%)",
              }}
            />
            <p className="font-display font-bold text-2xl md:text-3xl text-foreground mb-3 relative z-10">
              Every second counts in a dental emergency.
            </p>
            <p className="text-muted-foreground mb-8 relative z-10">
              Don&apos;t delay — contact Happy Tooth right now.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center relative z-10">
              <a
                href="tel:+918765306258"
                data-ocid="emergency.final_call_button"
                className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-xl bg-destructive text-destructive-foreground font-display font-bold text-base transition-all duration-300 hover:brightness-110 hover:scale-105"
                style={{ boxShadow: "0 0 32px oklch(0.55 0.22 25 / 0.35)" }}
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="w-5 h-5"
                  aria-hidden={true}
                >
                  <path
                    fillRule="evenodd"
                    d="M1.5 4.5a3 3 0 013-3h1.372c.86 0 1.61.586 1.819 1.42l1.105 4.423a1.875 1.875 0 01-.694 1.955l-1.293.97c-.135.101-.164.249-.126.352a11.285 11.285 0 006.697 6.697c.103.038.25.009.352-.126l.97-1.293a1.875 1.875 0 011.955-.694l4.423 1.105c.834.209 1.42.959 1.42 1.82V19.5a3 3 0 01-3 3h-2.25C8.552 22.5 1.5 15.448 1.5 6.75V4.5z"
                    clipRule="evenodd"
                  />
                </svg>
                Call: 87653 06258
              </a>
              <a
                href="https://wa.me/918765306258?text=Hi%2C%20I%20have%20a%20dental%20emergency%20and%20need%20immediate%20help."
                target="_blank"
                rel="noopener noreferrer"
                data-ocid="emergency.final_whatsapp_button"
                className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-xl border-2 border-primary/50 text-primary font-display font-bold text-base transition-all duration-300 hover:border-primary hover:bg-primary/10"
              >
                WhatsApp Now
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
