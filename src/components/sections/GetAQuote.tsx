"use client";

import { useState, FormEvent } from "react";
import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import { easings } from "@/lib/tokens";

const serviceChips = [
  "Branding",
  "Website",
  "UI/UX",
  "Content",
  "Social",
  "Marketing",
];

export function GetAQuote() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const toggleService = (service: string) => {
    setSelectedServices((prev) =>
      prev.includes(service)
        ? prev.filter((s) => s !== service)
        : [...prev, service]
    );
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;

    setError(null);
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          company,
          services: selectedServices,
          message,
          website,
        }),
      });

      const data = (await response.json().catch(() => ({}))) as { error?: string };

      if (!response.ok) {
        setError(data.error || "Something went wrong. Please try again.");
        return;
      }

      setSubmitted(true);
    } catch {
      setError("Network error. Please check your connection and try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      className="relative bg-ink py-16 md:py-12 lg:min-h-screen lg:flex lg:flex-col lg:justify-center overflow-hidden"
      id="get-a-quote"
      data-theme="dark"
      style={{
        borderTopLeftRadius: "var(--radius-section)",
        borderTopRightRadius: "var(--radius-section)",
        marginTop: "-40px",
      }}
    >
      <Container>
        <SectionLabel dark>Get a quote</SectionLabel>

        <div className="mt-6 lg:mt-8 flex flex-col gap-8 lg:flex-row lg:gap-14 xl:gap-20 lg:items-center">
          {/* Left: headline */}
          <motion.div
            className="max-w-lg flex-shrink-0"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: easings.outSoft }}
          >
            <h2 className="text-4xl md:text-5xl lg:text-display-l text-paper leading-[0.9]">
              Got something to{" "}
              <span className="text-serif-accent text-accent">
                hand over?
              </span>
            </h2>
            <p className="mt-4 md:mt-5 text-sm md:text-body-l text-mute-2">
              Tell us what you&apos;re working on. No commitment, no sales
              pitch. We&apos;ll get back to you within a day.
            </p>
          </motion.div>

          {/* Right: form */}
          <motion.div
            className="w-full max-w-xl"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.7, ease: easings.outSoft }}
          >
            {submitted ? (
              <div className="rounded-card bg-ink-2 p-8 text-center">
                <div className="mb-4 flex justify-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-accent text-ink">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path d="M5 12l5 5L20 7" />
                    </svg>
                  </div>
                </div>
                <h3 className="text-title-m text-paper">Handed over.</h3>
                <p className="mt-2 text-sm md:text-body-l text-mute-2">
                  Check your inbox for a confirmation email. We&apos;ll get back
                  to you within a working day.
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="rounded-card bg-ink-2 p-6 md:p-8 shadow-card"
              >
                <div className="space-y-4 md:space-y-4.5">
                  {/* Honeypot field for spam protection */}
                  <input
                    type="text"
                    name="website"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                    className="hidden"
                  />

                  {/* Name */}
                  <div>
                    <label className="mb-1 block font-mono text-xs font-medium uppercase tracking-[0.06em] text-mute-2">
                      Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      style={{ fontSize: "16px" }}
                      className="w-full border-b border-field-line bg-transparent pb-2 text-base text-paper outline-none transition-colors focus:border-accent"
                      placeholder="Your name"
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label className="mb-1 block font-mono text-xs font-medium uppercase tracking-[0.06em] text-mute-2">
                      Email
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      style={{ fontSize: "16px" }}
                      className="w-full border-b border-field-line bg-transparent pb-2 text-base text-paper outline-none transition-colors focus:border-accent"
                      placeholder="you@company.com"
                    />
                  </div>

                  {/* Company */}
                  <div>
                    <label className="mb-1 block font-mono text-xs font-medium uppercase tracking-[0.06em] text-mute-2">
                      Company / Brand
                    </label>
                    <input
                      type="text"
                      name="company"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      style={{ fontSize: "16px" }}
                      className="w-full border-b border-field-line bg-transparent pb-2 text-base text-paper outline-none transition-colors focus:border-accent"
                      placeholder="Your company"
                    />
                  </div>

                  {/* Service chips */}
                  <div>
                    <label className="mb-2 block font-mono text-xs font-medium uppercase tracking-[0.06em] text-mute-2">
                      What do you need?
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {serviceChips.map((chip) => {
                        const selected = selectedServices.includes(chip);
                        return (
                          <button
                            key={chip}
                            type="button"
                            onClick={() => toggleService(chip)}
                            className={cn(
                              "rounded-full border px-3.5 py-1.5 min-h-[38px] md:min-h-[36px] flex items-center font-mono text-xs font-medium uppercase tracking-[0.06em] transition-colors",
                              selected
                                ? "border-accent bg-accent text-ink"
                                : "border-field-line text-mute-2 hover:border-accent hover:text-paper"
                            )}
                          >
                            {chip}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label className="mb-1 block font-mono text-xs font-medium uppercase tracking-[0.06em] text-mute-2">
                      Tell us more
                    </label>
                    <textarea
                      name="message"
                      rows={2}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      style={{ fontSize: "16px" }}
                      className="w-full resize-none border-b border-field-line bg-transparent pb-2 text-base text-paper outline-none transition-colors focus:border-accent"
                      placeholder="What are you working on?"
                    />
                  </div>
                </div>

                {error && (
                  <p role="alert" className="mt-4 text-sm text-red-400">
                    {error}
                  </p>
                )}

                <div className="mt-6 md:mt-7">
                  <Button
                    variant="light"
                    withArrow
                    type="submit"
                    disabled={isSubmitting}
                    className={isSubmitting ? "opacity-60 pointer-events-none" : undefined}
                  >
                    {isSubmitting ? "Sending..." : "Send it over"}
                  </Button>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
