"use client";

import { useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { DraftingGrid } from "./DraftingGrid";

export function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.65], [1, 0]);
  const y = useTransform(scrollYProgress, [0, 0.65], [0, -60]);

  return (
    <section
      ref={heroRef}
      className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden bg-paper pt-28 pb-12 md:pt-36 md:pb-16"
      id="hero"
    >
      {/* Interactive Drafting Grid Canvas with cursor warp */}
      <DraftingGrid />

      {/* Main Hero Content that fades out on scroll */}
      <motion.div
        style={{ opacity, y }}
        className="relative z-10 flex flex-1 flex-col justify-between"
      >
        <Container className="flex flex-1 flex-col justify-between">
          {/* Top Metadata Row */}
          <div className="flex items-center justify-between border-b border-line pb-4 font-mono text-xs font-medium uppercase tracking-[0.06em] text-mute select-none">
            <span>CREATIVE AGENCY</span>
            <span className="hidden sm:inline">BENGALURU, IN</span>
            <span>TAKING ON NEW CLIENTS</span>
          </div>

        {/* Center: Dynamic Cursor-Reactive Wordmark */}
        <div className="my-auto py-8 text-center select-none">
          <InteractiveWordmark />
        </div>

        {/* Bottom Row: Lede Sentence & Scroll Indicator */}
        <div className="flex flex-col justify-between gap-6 pt-6 md:flex-row md:items-end">
          {/* Lede sentence */}
          <motion.p
            className="max-w-[500px] text-lg font-medium leading-[1.3] tracking-[-0.015em] text-ink md:text-2xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.7, ease: [0.2, 0.7, 0.2, 1] }}
          >
            Brands, websites, content and marketing for
            <br className="hidden sm:inline" /> Bengaluru businesses. We make it, then we
            <br className="hidden sm:inline" />{" "}
            <span className="font-serif text-[1.12em] font-normal italic text-ink">
              hand it to you.
            </span>
          </motion.p>

          {/* Scroll Indicator */}
          <motion.div
            className="flex items-center gap-3 self-end md:self-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            <span className="font-mono text-xs font-medium uppercase tracking-[0.06em] text-mute">
              SCROLL
            </span>
            <div className="flex h-8 w-4.5 items-start justify-center rounded-full border border-ink/40 p-1">
              <motion.div
                className="h-2 w-0.5 rounded-full bg-ink/70"
                animate={{ y: [0, 8, 0] }}
                transition={{
                  repeat: Infinity,
                  duration: 1.8,
                  ease: "easeInOut",
                }}
              />
            </div>
          </motion.div>
        </div>
      </Container>
      </motion.div>
    </section>
  );
}

function InteractiveWordmark() {
  const hRef = useRef<HTMLSpanElement>(null);
  const aRef = useRef<HTMLSpanElement>(null);
  const ampRef = useRef<HTMLSpanElement>(null);
  const uRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let animId: number;
    let mouseX = -1000;
    let mouseY = -1000;

    const letters = [
      { ref: hRef, width: 75, targetWidth: 75, weight: 640, targetWeight: 640 },
      { ref: aRef, width: 75, targetWidth: 75, weight: 640, targetWeight: 640 },
      { ref: uRef, width: 75, targetWidth: 75, weight: 640, targetWeight: 640 },
    ];

    const amp = { ref: ampRef, scale: 1, targetScale: 1 };

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    const onTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        mouseX = e.touches[0].clientX;
        mouseY = e.touches[0].clientY;
      }
    };

    const onTouchEnd = () => {
      mouseX = -1000;
      mouseY = -1000;
    };

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    window.addEventListener("touchstart", onTouchMove, { passive: true });
    window.addEventListener("touchend", onTouchEnd, { passive: true });

    const update = () => {
      // Update H, A, U
      letters.forEach((item) => {
        const el = item.ref.current;
        if (!el) return;

        const rect = el.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;

        const dx = mouseX - centerX;
        const dy = mouseY - centerY;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const maxDist = 340;

        if (dist < maxDist && mouseX > 0) {
          const factor = Math.pow(1 - dist / maxDist, 1.2);
          item.targetWidth = 75 + factor * 50; // 75 -> 125
          item.targetWeight = 640 + factor * 260; // 640 -> 900
        } else {
          item.targetWidth = 75;
          item.targetWeight = 640;
        }

        item.width += (item.targetWidth - item.width) * 0.16;
        item.weight += (item.targetWeight - item.weight) * 0.16;

        el.style.fontVariationSettings = `'wdth' ${Math.round(item.width)}`;
        el.style.fontWeight = `${Math.round(item.weight)}`;
      });

      // Update &
      if (amp.ref.current) {
        const rect = amp.ref.current.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;

        const dx = mouseX - centerX;
        const dy = mouseY - centerY;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const maxDist = 340;

        if (dist < maxDist && mouseX > 0) {
          const factor = Math.pow(1 - dist / maxDist, 1.2);
          amp.targetScale = 1 + factor * 0.12;
        } else {
          amp.targetScale = 1;
        }

        amp.scale += (amp.targetScale - amp.scale) * 0.16;
        amp.ref.current.style.transform = `scale(${amp.scale.toFixed(3)})`;
      }

      animId = requestAnimationFrame(update);
    };

    update();

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchstart", onTouchMove);
      window.removeEventListener("touchend", onTouchEnd);
      cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <h1
      className="inline-flex items-baseline justify-center font-display tracking-[-0.05em] text-ink select-none"
      style={{
        fontSize: "clamp(72px, 22vw, 360px)",
        lineHeight: 0.8,
      }}
      aria-label="HA and U"
    >
      <span
        ref={hRef}
        className="inline-block transition-transform duration-75"
        style={{ fontWeight: 640, fontVariationSettings: "'wdth' 75" }}
      >
        H
      </span>
      <span
        ref={aRef}
        className="inline-block transition-transform duration-75"
        style={{ fontWeight: 640, fontVariationSettings: "'wdth' 75" }}
      >
        A
      </span>
      <span
        ref={ampRef}
        className="inline-block font-serif font-normal italic text-accent transition-transform duration-75 origin-center"
        style={{
          fontSize: "1.12em",
          margin: "0 0.02em",
        }}
      >
        &amp;
      </span>
      <span
        ref={uRef}
        className="inline-block transition-transform duration-75"
        style={{ fontWeight: 640, fontVariationSettings: "'wdth' 75" }}
      >
        U
      </span>
    </h1>
  );
}
