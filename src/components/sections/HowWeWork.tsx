"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { processSteps } from "@/lib/process-data";
import { cn } from "@/lib/utils";

export function HowWeWork() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const lastCardRef = useRef<HTMLDivElement>(null);
  const mobileScrollRef = useRef<HTMLDivElement>(null);
  const [maxDistance, setMaxDistance] = useState(1300);
  const [activeCard, setActiveCard] = useState(0);

  useEffect(() => {
    const container = mobileScrollRef.current;
    if (!container) return;

    const handleScroll = () => {
      const scrollLeft = container.scrollLeft;
      const cardEl = container.firstElementChild as HTMLElement;
      const cardWidth = cardEl ? cardEl.offsetWidth + 16 : container.offsetWidth * 0.88 + 16;
      const index = Math.round(scrollLeft / cardWidth);
      setActiveCard(Math.min(Math.max(index, 0), processSteps.length - 1));
    };

    container.addEventListener("scroll", handleScroll, { passive: true });
    return () => container.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const calculateDistance = () => {
      if (lastCardRef.current) {
        // Exact coordinate where Card 04 ends in the track
        const cardRight =
          lastCardRef.current.offsetLeft + lastCardRef.current.offsetWidth;
        const windowWidth = window.innerWidth;
        // Exactly 40px right margin so Card 04 fits cleanly inside the screen width
        const rightMargin = windowWidth >= 768 ? 40 : 20;
        const dist = Math.max(0, cardRight - (windowWidth - rightMargin));
        setMaxDistance(dist);
      }
    };

    calculateDistance();
    window.addEventListener("resize", calculateDistance);
    return () => window.removeEventListener("resize", calculateDistance);
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    mass: 0.2,
    restDelta: 0.0001,
  });

  // Translates precisely until Card 04 docks, reaching 100% in exact sync with the progress bar
  const x = useTransform(smoothProgress, [0.02, 1.0], [0, -maxDistance]);

  return (
    <>
      {/* ── Mobile: Native Touch Swipeable Carousel (no 260vh scroll-trap) ── */}
      <section
        className="bg-ink py-12 md:hidden overflow-hidden"
        id="how-we-work"
        data-theme="dark"
      >
        <Container>
          <div className="flex items-center justify-between border-b border-line-dark pb-4 font-mono text-xs font-medium uppercase tracking-[0.06em] text-mute-2 select-none">
            <SectionLabel dark>How we work</SectionLabel>
            <span>From hello to handed over</span>
          </div>

          <div className="pt-8 pb-6">
            <h2 className="text-4xl font-black tracking-[-0.04em] text-paper leading-[0.9]">
              The{" "}
              <span className="font-serif font-normal italic text-accent">
                hand-off,
              </span>
              <br />
              in four
              <br />
              moves.
            </h2>
            <p className="mt-4 text-sm text-mute-2 leading-relaxed">
              You always know what&apos;s happening and who&apos;s doing it.
            </p>
          </div>
        </Container>

        {/* Swipeable card track */}
        <div
          ref={mobileScrollRef}
          className="flex overflow-x-auto gap-4 px-5 pb-4 snap-x snap-mandatory scrollbar-hide"
          style={{ scrollSnapType: "x mandatory", WebkitOverflowScrolling: "touch" }}
        >
          {processSteps.map((step, i) => (
            <div
              key={step.number}
              className="shrink-0 w-[88vw] max-w-[360px] snap-center"
              style={{ scrollSnapAlign: "center" }}
            >
              <ProcessCard step={step} index={i} className="w-full" />
            </div>
          ))}
          <div className="shrink-0 w-3" aria-hidden="true" />
        </div>

        {/* Dot indicators */}
        <div className="flex items-center justify-center gap-2 pt-4 pb-2">
          {processSteps.map((_, i) => (
            <button
              key={i}
              aria-label={`Go to step ${i + 1}`}
              onClick={() => {
                const container = mobileScrollRef.current;
                if (!container) return;
                const cardEl = container.firstElementChild as HTMLElement;
                const cardWidth = cardEl ? cardEl.offsetWidth + 16 : container.offsetWidth * 0.88 + 16;
                container.scrollTo({ left: cardWidth * i, behavior: "smooth" });
              }}
              className="transition-all duration-300"
              style={{
                width: activeCard === i ? "24px" : "8px",
                height: "8px",
                borderRadius: "4px",
                background: activeCard === i ? "var(--accent)" : "var(--mute-2)",
                opacity: activeCard === i ? 1 : 0.5,
              }}
            />
          ))}
        </div>

        {/* Progress bar — fills based on active card */}
        <div className="mx-5 mt-3 h-[2px] bg-line-dark relative overflow-hidden rounded-full">
          <div
            className="h-full bg-accent transition-all duration-500 ease-out origin-left"
            style={{ width: `${((activeCard + 1) / processSteps.length) * 100}%` }}
          />
        </div>
      </section>

      {/* ── Desktop: Pinned scroll-driven unified track ── */}
      <section
        ref={sectionRef}
        className="relative hidden md:block h-[260vh] bg-ink"
        id="how-we-work-desktop"
        data-theme="dark"
      >
        {/* Sticky Full-Viewport Stage */}
        <div className="sticky top-0 flex h-screen w-full flex-col justify-between overflow-hidden py-8 md:py-12">
          {/* Top Header Row (Container-aligned) */}
          <Container>
            <div className="flex items-center justify-between border-b border-line-dark pb-4 font-mono text-xs font-medium uppercase tracking-[0.06em] text-mute-2 select-none">
              <SectionLabel dark>How we work</SectionLabel>
              <span className="hidden sm:inline">From hello to handed over</span>
            </div>
          </Container>

          {/* Full-Bleed Edge-to-Edge Unified Horizontal Track */}
          <div className="my-auto w-full overflow-hidden pt-3 pb-0">
            {/* Desktop scroll-driven unified track (Full Bleed across entire viewport) */}
            <motion.div
              ref={trackRef}
              style={{ x }}
              className="flex items-center gap-8 md:gap-10 w-max pl-5 md:pl-10 lg:pl-[max(40px,calc((100vw-1380px)/2+40px))] pr-12 md:pr-24"
            >
              {/* Headline Block (scrolls with cards to the screen edge) */}
              <div className="shrink-0 w-[340px] md:w-[420px] select-none pr-4">
                <h2 className="text-display-xl font-black tracking-[-0.04em] text-paper leading-[0.88]">
                  The{" "}
                  <span className="font-serif font-normal italic text-accent text-[1.12em]">
                    hand-off,
                  </span>
                  <br />
                  in four
                  <br />
                  moves.
                </h2>
                <p className="mt-5 max-w-[320px] text-base md:text-lg text-mute-2 leading-relaxed">
                  You always know what&apos;s happening and who&apos;s doing it.
                </p>
              </div>

              {/* Four Process Cards */}
              {processSteps.map((step, i) => (
                <ProcessCard
                  key={step.number}
                  step={step}
                  index={i}
                  cardRef={i === processSteps.length - 1 ? lastCardRef : undefined}
                />
              ))}
            </motion.div>

            {/* Full-Width Edge-to-Edge Progress Loader Line (directly below cards with ~10px gap) */}
            <div className="mt-2.5 w-full h-[2px] bg-line-dark relative overflow-hidden">
              <motion.div
                className="h-full bg-accent origin-left"
                style={{ scaleX: smoothProgress }}
              />
            </div>
          </div>

          {/* Empty bottom spacer to keep top header aligned */}
          <div className="hidden md:block h-6" />
        </div>
      </section>
    </>
  );
}

function ProcessCard({
  step,
  index,
  cardRef,
  className,
}: {
  step: (typeof processSteps)[number];
  index: number;
  cardRef?: React.Ref<HTMLDivElement>;
  className?: string;
}) {
  const floatDuration = 3.6 + (index % 3) * 0.4;
  const floatDelay = index * 0.2;

  return (
    <div
      ref={cardRef}
      className={cn(
        "relative flex h-[350px] w-[340px] md:h-[390px] md:w-[520px] lg:w-[560px] shrink-0 flex-col justify-between rounded-card border border-line-dark bg-ink-2 p-8 md:p-10 select-none overflow-hidden",
        className
      )}
    >
      {/* Top Number */}
      <span className="font-mono text-base md:text-lg font-bold text-paper">
        {step.number}
      </span>

      {/* Center Left: Title & Description (constrained width to guarantee zero overlap with badge) */}
      <div className="relative z-10 max-w-[220px] md:max-w-[270px]">
        <h3
          className="text-3xl md:text-5xl font-black tracking-[-0.03em] text-paper leading-[0.95]"
          style={{ fontVariationSettings: "'wdth' 125" }}
        >
          {step.title}
        </h3>
        <p className="mt-4 text-xs md:text-sm text-mute-2 leading-relaxed">
          {step.description}
        </p>
      </div>

      {/* Graphic / Badge Disc with organic floating animation & depth shadow */}
      {step.badge && (
        <motion.div
          animate={{
            y: [-8, 8, -8],
            rotate: [-2.5, 2.5, -2.5],
          }}
          transition={{
            repeat: Infinity,
            duration: floatDuration,
            delay: floatDelay,
            ease: "easeInOut",
          }}
          className={cn(
            "absolute right-6 md:right-10 top-1/2 -translate-y-1/2 flex h-24 w-24 md:h-36 md:w-36 items-center justify-center rounded-full select-none",
            step.badge.variant === "accent"
              ? "bg-accent text-ink shadow-[0_16px_36px_rgba(255,90,31,0.32)]"
              : "border border-line-dark bg-ink text-paper shadow-[0_16px_36px_rgba(0,0,0,0.6)]"
          )}
        >
          <span className="font-serif text-3xl md:text-5xl font-normal italic">
            {step.badge.text}
          </span>
        </motion.div>
      )}

      {/* Bottom Tag */}
      <span className="font-mono text-xs font-semibold uppercase tracking-[0.08em] text-mute-2">
        {step.tag}
      </span>
    </div>
  );
}
