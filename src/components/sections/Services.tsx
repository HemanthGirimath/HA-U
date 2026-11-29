"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useScroll } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { CardFan } from "@/components/services/CardFan";
import { ServiceCard } from "@/components/services/ServiceCard";
import { services } from "@/lib/services-data";

export function Services() {
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  return (
    <>
      {/* ── Mobile: Native Touch Swipeable Peek Carousel (no 220vh scroll-trap) ── */}
      <section className="bg-paper-2 py-14 md:hidden overflow-hidden" id="services">
        <Container>
          <SectionLabel>Services</SectionLabel>

          <h2 className="mt-4 text-4xl font-black tracking-[-0.04em] text-ink leading-[0.9]">
            Here&apos;s your{" "}
            <span className="font-serif font-normal italic text-accent">hand.</span>
          </h2>

          <p className="mt-3 text-sm text-mute leading-relaxed">
            Six things we do well. Pick one or bundle a few. Every project is
            scoped and quoted to fit.
          </p>
        </Container>

        <MobileServiceCarousel />
      </section>

      {/* ── Desktop: Pinned scroll-driven card fan ── */}
      <section
        ref={sectionRef}
        className="relative hidden md:block h-[220vh] bg-paper-2 md:h-[240vh]"
        id="services-desktop"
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
    </>
  );
}

function MobileServiceCarousel() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [activeCard, setActiveCard] = useState(0);

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const handleScroll = () => {
      const scrollLeft = container.scrollLeft;
      const cardEl = container.firstElementChild as HTMLElement;
      const cardWidth = cardEl ? cardEl.offsetWidth + 16 : window.innerWidth * 0.75 + 16;
      const index = Math.round(scrollLeft / cardWidth);
      setActiveCard(Math.min(Math.max(index, 0), services.length - 1));
    };

    container.addEventListener("scroll", handleScroll, { passive: true });
    return () => container.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="mt-8">
      {/* Card track with 75vw cards for 1.3 peek */}
      <div
        ref={scrollContainerRef}
        className="flex overflow-x-auto gap-4 pl-5 pb-4 snap-x snap-mandatory scrollbar-hide"
        style={{ scrollSnapType: "x mandatory", WebkitOverflowScrolling: "touch" }}
      >
        {services.map((service, i) => (
          <motion.div
            key={service.number}
            className="shrink-0 snap-start"
            style={{ width: "75vw", maxWidth: "320px" }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5, delay: i * 0.05, ease: [0.2, 0.7, 0.2, 1] }}
          >
            <ServiceCard service={service} className="w-full h-[380px]" />
          </motion.div>
        ))}
        {/* Right padding sentinel */}
        <div className="shrink-0 w-5" aria-hidden="true" />
      </div>

      {/* Dot indicators + progress bar */}
      <div className="mt-5 px-5">
        {/* Dots */}
        <div className="flex items-center gap-2 mb-3">
          {services.map((_, i) => (
            <button
              key={i}
              aria-label={`View service ${i + 1}`}
              onClick={() => {
                const container = scrollContainerRef.current;
                if (!container) return;
                const cardEl = container.firstElementChild as HTMLElement;
                const cardWidth = cardEl ? cardEl.offsetWidth + 16 : window.innerWidth * 0.75 + 16;
                container.scrollTo({ left: cardWidth * i, behavior: "smooth" });
              }}
              className="transition-all duration-300 rounded-full"
              style={{
                width: activeCard === i ? "24px" : "8px",
                height: "8px",
                background: activeCard === i ? "var(--accent)" : "var(--mute-2)",
                opacity: activeCard === i ? 1 : 0.4,
              }}
            />
          ))}
        </div>
        {/* Progress bar */}
        <div className="h-[2px] bg-line rounded-full overflow-hidden">
          <div
            className="h-full bg-accent transition-all duration-500 ease-out origin-left"
            style={{ width: `${((activeCard + 1) / services.length) * 100}%` }}
          />
        </div>
      </div>
    </div>
  );
}
