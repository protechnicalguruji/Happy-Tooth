import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { CLINIC_ADDRESS, PHONE_NUMBER, WHATSAPP_NUMBER } from "@/data/services";
import { useCreateAppointment } from "@/hooks/useBackend";
import type { AppointmentFormData } from "@/types";
import {
  Calendar,
  CheckCircle,
  ChevronRight,
  Clock,
  MessageCircle,
  Phone,
  Sparkles,
  User,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";

const SERVICE_LIST = [
  "Dental Implants",
  "Clear Aligners",
  "Smile Designing",
  "Root Canal Treatment",
  "Teeth Braces",
  "Teeth Cleaning",
  "Teeth Whitening",
  "Tooth Crown",
  "Dental Bridges",
  "Tooth Extraction",
  "Teeth Scaling",
  "Gingivitis Treatment",
  "Gum Surgeries",
  "Other",
];

const TIME_SLOTS = [
  { value: "morning", label: "Morning — 10:30–11 AM" },
  { value: "mid-morning", label: "Mid Morning — 11 AM–12 PM" },
  { value: "afternoon", label: "Afternoon — 12–1 PM" },
  { value: "late-afternoon", label: "Late Afternoon — 1–2 PM" },
  { value: "evening", label: "Evening — 5–6 PM" },
  { value: "late-evening", label: "Late Evening — 6–7 PM" },
  { value: "night", label: "Night — 7–8 PM" },
];

const TRUST_BADGES = [
  { label: "Same Day Available", icon: "⚡" },
  { label: "Free Consultation", icon: "🎁" },
  { label: "No Waiting", icon: "✓" },
];

const STEPS = [
  {
    num: "01",
    title: "Submit Your Request",
    desc: "Fill out the form with your details and preferred timing.",
  },
  {
    num: "02",
    title: "We Confirm in 30 Min",
    desc: "Our team calls you back to confirm your appointment slot.",
  },
  {
    num: "03",
    title: "Visit the Clinic",
    desc: "Arrive at Happy Tooth for your comfortable, premium experience.",
  },
  {
    num: "04",
    title: "Leave With a Beautiful Smile",
    desc: "Walk out confident, transformed, and smiling brighter.",
  },
];

const TODAY = new Date().toISOString().split("T")[0];

export function BookPage() {
  const { mutateAsync, isPending } = useCreateAppointment();
  const [form, setForm] = useState<AppointmentFormData>({
    name: "",
    phone: "",
    serviceType: "",
    preferredDate: "",
    preferredTime: "",
  });
  const [errors, setErrors] = useState<Partial<AppointmentFormData>>({});
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  function validate(): boolean {
    const newErrors: Partial<AppointmentFormData> = {};
    if (!form.name.trim()) newErrors.name = "Full name is required";
    if (!form.phone.trim()) newErrors.phone = "Phone number is required";
    else if (!/^[\d\s+\-()]{10,15}$/.test(form.phone.trim()))
      newErrors.phone = "Enter a valid phone number";
    if (!form.serviceType) newErrors.serviceType = "Please select a service";
    if (!form.preferredDate) newErrors.preferredDate = "Please select a date";
    if (!form.preferredTime)
      newErrors.preferredTime = "Please select a time slot";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    try {
      await mutateAsync(form);
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  function handleChange(field: keyof AppointmentFormData, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  }

  const whatsappMsg = encodeURIComponent(
    `Hi Happy Tooth! I'd like to book an appointment for ${form.serviceType || "dental care"}. My name is ${form.name || "..."}, phone: ${form.phone || "..."}. Preferred date: ${form.preferredDate || "..."}`,
  );

  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <section className="relative pt-28 pb-20 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-primary/10 rounded-full blur-3xl opacity-60" />
        </div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/30 bg-primary/10 text-primary text-sm font-body mb-6">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Appointments Available Today</span>
            </div>
            <h1 className="font-display text-5xl md:text-6xl font-bold text-foreground mb-4 leading-tight">
              Book Your{" "}
              <span className="gradient-teal bg-clip-text text-transparent">
                Appointment
              </span>
            </h1>
            <p className="text-muted-foreground text-lg font-body max-w-lg mx-auto mb-8">
              Same day appointments available — we'll confirm within 30 minutes
            </p>
            {/* Trust badges */}
            <div className="flex flex-wrap items-center justify-center gap-3">
              {TRUST_BADGES.map((badge) => (
                <div
                  key={badge.label}
                  className="flex items-center gap-2 px-4 py-2 rounded-full glass border border-border/40 text-sm font-body text-foreground"
                >
                  <span>{badge.icon}</span>
                  <span>{badge.label}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Main content — form + side */}
      <section className="pb-24">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-10 items-start">
            {/* FORM */}
            <motion.div
              className="lg:col-span-2"
              initial={{ opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
            >
              {status === "success" ? (
                <div
                  data-ocid="book.success_state"
                  className="glass rounded-2xl border border-primary/30 p-10 text-center shadow-glow-teal"
                >
                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.5 }}
                  >
                    <div className="w-20 h-20 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-6">
                      <CheckCircle className="w-10 h-10 text-primary" />
                    </div>
                    <h2 className="font-display text-3xl font-bold text-foreground mb-3">
                      Appointment Requested!
                    </h2>
                    <p className="text-muted-foreground font-body mb-2">
                      We've received your request for{" "}
                      <strong className="text-foreground">
                        {form.serviceType}
                      </strong>
                      .
                    </p>
                    <p className="text-muted-foreground font-body mb-8">
                      Our team will call you at{" "}
                      <strong className="text-foreground">{form.phone}</strong>{" "}
                      within 30 minutes to confirm.
                    </p>
                    <a
                      href={`https://wa.me/${WHATSAPP_NUMBER}?text=${whatsappMsg}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-ocid="book.whatsapp_confirm_button"
                    >
                      <Button className="gradient-teal text-primary-foreground font-body font-semibold rounded-xl px-8 py-5 text-base shadow-glow-teal">
                        <MessageCircle className="w-4 h-4 mr-2" />
                        Confirm via WhatsApp
                      </Button>
                    </a>
                    <p className="text-muted-foreground text-sm font-body mt-4">
                      or wait for our call — whichever you prefer
                    </p>
                  </motion.div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate data-ocid="book.form">
                  <div className="glass rounded-2xl border border-border/50 p-8 shadow-lg">
                    <h2 className="font-display text-2xl font-bold text-foreground mb-1">
                      Your Details
                    </h2>
                    <p className="text-muted-foreground text-sm font-body mb-8">
                      Fill in the form below — it takes less than a minute.
                    </p>

                    <div className="grid sm:grid-cols-2 gap-6 mb-6">
                      {/* Full Name */}
                      <div className="flex flex-col gap-1.5">
                        <Label
                          htmlFor="name"
                          className="font-body text-sm text-foreground font-medium flex items-center gap-1.5"
                        >
                          <User className="w-3.5 h-3.5 text-primary" /> Full
                          Name
                        </Label>
                        <Input
                          id="name"
                          data-ocid="book.name_input"
                          type="text"
                          placeholder="e.g. Priya Sharma"
                          value={form.name}
                          onChange={(e) => handleChange("name", e.target.value)}
                          className={`bg-card/60 border-border/50 font-body rounded-xl h-11 transition-colors ${errors.name ? "border-destructive" : "focus:border-primary"}`}
                        />
                        {errors.name && (
                          <span
                            data-ocid="book.name_field_error"
                            className="text-destructive text-xs font-body"
                          >
                            {errors.name}
                          </span>
                        )}
                      </div>

                      {/* Phone */}
                      <div className="flex flex-col gap-1.5">
                        <Label
                          htmlFor="phone"
                          className="font-body text-sm text-foreground font-medium flex items-center gap-1.5"
                        >
                          <Phone className="w-3.5 h-3.5 text-primary" /> Phone
                          Number
                        </Label>
                        <Input
                          id="phone"
                          data-ocid="book.phone_input"
                          type="tel"
                          placeholder="87653 06258"
                          value={form.phone}
                          onChange={(e) =>
                            handleChange("phone", e.target.value)
                          }
                          className={`bg-card/60 border-border/50 font-body rounded-xl h-11 transition-colors ${errors.phone ? "border-destructive" : "focus:border-primary"}`}
                        />
                        {errors.phone && (
                          <span
                            data-ocid="book.phone_field_error"
                            className="text-destructive text-xs font-body"
                          >
                            {errors.phone}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Service Type */}
                    <div className="flex flex-col gap-1.5 mb-6">
                      <Label
                        htmlFor="service"
                        className="font-body text-sm text-foreground font-medium"
                      >
                        Service Type
                      </Label>
                      <div className="relative">
                        <select
                          id="service"
                          data-ocid="book.service_select"
                          value={form.serviceType}
                          onChange={(e) =>
                            handleChange("serviceType", e.target.value)
                          }
                          className={`w-full appearance-none bg-card/60 border font-body text-sm text-foreground rounded-xl h-11 px-3 pr-10 focus:outline-none focus:ring-2 focus:ring-ring transition-colors ${
                            errors.serviceType
                              ? "border-destructive"
                              : "border-border/50 focus:border-primary"
                          }`}
                        >
                          <option
                            value=""
                            className="bg-card text-muted-foreground"
                          >
                            Select a service…
                          </option>
                          {SERVICE_LIST.map((s) => (
                            <option
                              key={s}
                              value={s}
                              className="bg-card text-foreground"
                            >
                              {s}
                            </option>
                          ))}
                        </select>
                        <ChevronRight className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground rotate-90 pointer-events-none" />
                      </div>
                      {errors.serviceType && (
                        <span
                          data-ocid="book.service_field_error"
                          className="text-destructive text-xs font-body"
                        >
                          {errors.serviceType}
                        </span>
                      )}
                    </div>

                    <div className="grid sm:grid-cols-2 gap-6 mb-8">
                      {/* Date */}
                      <div className="flex flex-col gap-1.5">
                        <Label
                          htmlFor="date"
                          className="font-body text-sm text-foreground font-medium flex items-center gap-1.5"
                        >
                          <Calendar className="w-3.5 h-3.5 text-primary" />{" "}
                          Preferred Date
                        </Label>
                        <Input
                          id="date"
                          data-ocid="book.date_input"
                          type="date"
                          min={TODAY}
                          value={form.preferredDate}
                          onChange={(e) =>
                            handleChange("preferredDate", e.target.value)
                          }
                          className={`bg-card/60 border-border/50 font-body rounded-xl h-11 transition-colors ${errors.preferredDate ? "border-destructive" : "focus:border-primary"}`}
                        />
                        {errors.preferredDate && (
                          <span
                            data-ocid="book.date_field_error"
                            className="text-destructive text-xs font-body"
                          >
                            {errors.preferredDate}
                          </span>
                        )}
                      </div>

                      {/* Time */}
                      <div className="flex flex-col gap-1.5">
                        <Label
                          htmlFor="time"
                          className="font-body text-sm text-foreground font-medium flex items-center gap-1.5"
                        >
                          <Clock className="w-3.5 h-3.5 text-primary" />{" "}
                          Preferred Time
                        </Label>
                        <div className="relative">
                          <select
                            id="time"
                            data-ocid="book.time_select"
                            value={form.preferredTime}
                            onChange={(e) =>
                              handleChange("preferredTime", e.target.value)
                            }
                            className={`w-full appearance-none bg-card/60 border font-body text-sm text-foreground rounded-xl h-11 px-3 pr-10 focus:outline-none focus:ring-2 focus:ring-ring transition-colors ${
                              errors.preferredTime
                                ? "border-destructive"
                                : "border-border/50 focus:border-primary"
                            }`}
                          >
                            <option
                              value=""
                              className="bg-card text-muted-foreground"
                            >
                              Select a time…
                            </option>
                            {TIME_SLOTS.map((t) => (
                              <option
                                key={t.value}
                                value={t.value}
                                className="bg-card text-foreground"
                              >
                                {t.label}
                              </option>
                            ))}
                          </select>
                          <ChevronRight className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground rotate-90 pointer-events-none" />
                        </div>
                        {errors.preferredTime && (
                          <span
                            data-ocid="book.time_field_error"
                            className="text-destructive text-xs font-body"
                          >
                            {errors.preferredTime}
                          </span>
                        )}
                      </div>
                    </div>

                    {status === "error" && (
                      <div
                        data-ocid="book.error_state"
                        className="mb-6 p-4 rounded-xl border border-destructive/40 bg-destructive/10 text-destructive text-sm font-body"
                      >
                        Something went wrong. Please try again or contact us on
                        WhatsApp.
                      </div>
                    )}

                    <Button
                      type="submit"
                      disabled={isPending}
                      data-ocid="book.submit_button"
                      className="w-full gradient-teal text-primary-foreground font-display font-semibold text-base rounded-xl py-6 shadow-glow-teal transition-all hover:opacity-90 disabled:opacity-60"
                    >
                      {isPending ? (
                        <span
                          data-ocid="book.loading_state"
                          className="flex items-center gap-2"
                        >
                          <svg
                            className="animate-spin h-4 w-4"
                            viewBox="0 0 24 24"
                            fill="none"
                            aria-hidden={true}
                          >
                            <circle
                              className="opacity-25"
                              cx="12"
                              cy="12"
                              r="10"
                              stroke="currentColor"
                              strokeWidth="4"
                            />
                            <path
                              className="opacity-75"
                              fill="currentColor"
                              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                            />
                          </svg>
                          Confirming…
                        </span>
                      ) : (
                        "Confirm Appointment"
                      )}
                    </Button>
                  </div>
                </form>
              )}
            </motion.div>

            {/* SIDEBAR */}
            <motion.div
              className="flex flex-col gap-6"
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              {/* Direct Contact */}
              <div className="glass rounded-2xl border border-border/50 p-6">
                <h3 className="font-display text-lg font-semibold text-foreground mb-1">
                  Prefer to book directly?
                </h3>
                <p className="text-muted-foreground text-sm font-body mb-5">
                  Chat on WhatsApp or give us a call — we're ready.
                </p>
                <div className="flex flex-col gap-3">
                  <a
                    href={`https://wa.me/${WHATSAPP_NUMBER}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-ocid="book.whatsapp_button"
                  >
                    <Button className="w-full gradient-teal text-primary-foreground font-body font-semibold rounded-xl shadow-glow-teal hover:opacity-90">
                      <MessageCircle className="w-4 h-4 mr-2" />
                      Chat on WhatsApp
                    </Button>
                  </a>
                  <a href={`tel:${PHONE_NUMBER}`} data-ocid="book.call_button">
                    <Button
                      variant="outline"
                      className="w-full font-body font-semibold rounded-xl border-border/60 hover:border-primary/50 hover:bg-primary/5"
                    >
                      <Phone className="w-4 h-4 mr-2 text-primary" />
                      Call {PHONE_NUMBER}
                    </Button>
                  </a>
                </div>
              </div>

              {/* Clinic Info */}
              <div className="glass rounded-2xl border border-border/50 p-6">
                <h3 className="font-display text-base font-semibold text-foreground mb-3">
                  Clinic Address
                </h3>
                <p className="text-muted-foreground text-sm font-body leading-relaxed">
                  {CLINIC_ADDRESS}
                </p>
                <div className="mt-4 pt-4 border-t border-border/30">
                  <p className="text-muted-foreground text-xs font-body mb-1">
                    Working Hours
                  </p>
                  <p className="text-foreground text-sm font-body">
                    Mon–Sat: 10:30 AM – 3 PM &amp; 5 – 8:30 PM
                  </p>
                  <p className="text-foreground text-sm font-body">
                    Sunday: 10:30 AM – 2:30 PM
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* What to Expect */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-14"
          >
            <h2 className="font-display text-4xl font-bold text-foreground mb-3">
              What to Expect
            </h2>
            <p className="text-muted-foreground font-body">
              Your journey from booking to a beautiful smile — in 4 simple
              steps.
            </p>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {STEPS.map((step, i) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="glass rounded-2xl border border-border/40 p-6 relative overflow-hidden group hover:border-primary/30 transition-colors"
              >
                <div className="font-display text-5xl font-bold text-primary/20 group-hover:text-primary/30 transition-colors mb-4 leading-none">
                  {step.num}
                </div>
                <h3 className="font-display text-base font-semibold text-foreground mb-2">
                  {step.title}
                </h3>
                <p className="text-muted-foreground text-sm font-body leading-relaxed">
                  {step.desc}
                </p>
                <div className="absolute top-0 right-0 w-16 h-16 bg-primary/5 rounded-bl-full" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
