"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { whyCards } from "@/lib/why-data";
import { easings } from "@/lib/tokens";

function WhyIcon({ icon, variant }: { icon: string; variant: "accent" | "ink" }) {
  const bgClass = variant === "accent" ? "bg-accent" : "bg-ink";
  const iconColor = variant === "accent" ? "#121211" : "#ece8df";

  const icons: Record<string, React.ReactNode> = {
    people: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke={iconColor} strokeWidth="2">
        <circle cx="9" cy="7" r="3" />
        <path d="M3 21v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2" />
        <circle cx="17" cy="7" r="2.5" />
        <path d="M21 21v-1.5a3 3 0 0 0-2-2.83" />
      </svg>
    ),
    ruler: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke={iconColor} strokeWidth="2">
        <path d="M3 5h18v14H3z" />
        <path d="M7 5v4M11 5v6M15 5v4M19 5v8" />
      </svg>
    ),
    clock: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke={iconColor} strokeWidth="2">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 3" />
      </svg>
    ),
    check: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke={iconColor} strokeWidth="2">
        <rect x="3" y="3" width="18" height="18" rx="4" />
        <path d="M9 12l2 2 4-4" />
      </svg>
    ),
  };

  return (
    <div className={`flex h-16 w-16 items-center justify-center rounded-full ${bgClass}`}>
      {icons[icon] || icons.check}
    </div>
  );
}

export function WhyHau() {
  return (
    <section className="bg-paper-2 py-28 md:py-44" id="why-hau">
      <Container>
        <SectionLabel>Why HA&U</SectionLabel>

        <h2 className="mt-8 text-display-xl text-ink">
          Small team.{" "}
          <span className="text-serif-accent text-accent">Hands on.</span>
        </h2>

        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {whyCards.map((card, i) => (
            <motion.div
              key={card.title}
              className="group rounded-card border border-line bg-paper-2 p-6 transition-all hover:bg-card active:scale-[0.98]"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{
                duration: 0.6,
                delay: i * 0.08,
                ease: easings.outSoft,
              }}
            >
              <WhyIcon
                icon={card.icon}
                variant={i % 2 === 0 ? "accent" : "ink"}
              />

              <h3
                className="mt-6 text-title-m text-ink"
                style={{
                  fontWeight: 800,
                  fontVariationSettings: "'wdth' 112",
                }}
              >
                {card.title}
              </h3>

              <p className="mt-3 text-body text-mute">{card.description}</p>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
