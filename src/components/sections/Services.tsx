"use client";

import { useRef } from "react";
import { useScroll } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { CardFan } from "@/components/services/CardFan";

export function Services() {
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  return (
    <section
      ref={sectionRef}
      className="relative h-[220vh] bg-paper-2 md:h-[240vh]"
      id="services"
    >
      {/* Pinned Sticky Viewport */}
      <div className="sticky top-0 flex h-screen w-full flex-col justify-between overflow-hidden py-10 md:py-14">
        {/* Top Header */}
        <Container>
          <SectionLabel>Services</SectionLabel>

          <h2 className="mt-4 text-display-xl text-ink md:mt-6">
            Here&apos;s your{" "}
            <span className="text-serif-accent text-accent">hand.</span>
          </h2>

          <p className="mt-2 max-w-[560px] text-body-l text-mute">
            Six things we do well. Pick one or bundle a few. Every project is
            scoped and quoted to fit.
          </p>
        </Container>

        {/* Fanned Cards Deck (Pinned Deal Animation) */}
        <div className="relative flex flex-1 items-center justify-center overflow-visible">
          <CardFan scrollProgress={scrollYProgress} />
        </div>

        {/* Bottom Status Row */}
        <Container className="flex items-center justify-between border-t border-line pt-3 font-mono text-xs font-medium uppercase tracking-[0.06em] text-mute select-none">
          <span>SCROLL TO DEAL • 6 SERVICES</span>
          <span>THE HAND-OFF</span>
        </Container>
      </div>
    </section>
  );
}
