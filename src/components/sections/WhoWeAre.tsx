"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, MotionValue } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { useIsMobile } from "@/hooks/useIsMobile";
import { cn } from "@/lib/utils";

const statementWords = [
  { text: "Most", italic: false },
  { text: "brands", italic: false },
  { text: "don't", italic: false },
  { text: "need", italic: false },
  { text: "a", italic: false },
  { text: "bigger", italic: false },
  { text: "agency.", italic: false },
  { text: "They", italic: false },
  { text: "need", italic: false },
  { text: "a", italic: true },
  { text: "few", italic: true },
  { text: "good", italic: true },
  { text: "people", italic: true },
  { text: "who", italic: false },
  { text: "make", italic: false },
  { text: "the", italic: false },
  { text: "work,", italic: false },
  { text: "test", italic: false },
  { text: "it,", italic: false },
  { text: "and", italic: false },
  { text: "hand", italic: true },
  { text: "it", italic: true },
  { text: "over.", italic: true },
];

export function WhoWeAre() {
  const sectionRef = useRef<HTMLElement>(null);
  const isMobile = useIsMobile();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: isMobile ? ["start 0.90", "end 0.60"] : ["start 0.75", "end 0.55"],
  });

  return (
    <section
      ref={sectionRef}
      className="bg-paper py-32 md:py-48"
      id="who-we-are"
    >
      <Container>
        <SectionLabel>Who we are</SectionLabel>

        {/* Scroll-filling Statement Paragraph */}
        <div className="mt-12 max-w-5xl">
          <p
            className="text-statement leading-[1.1] tracking-[-0.03em] select-none"
            style={{ fontVariationSettings: "'wdth' 112" }}
          >
            {statementWords.map((word, i) => {
              const total = statementWords.length;
              const start = i / total;
              const end = Math.min(1, (i + 1) / total + 0.05);

              return (
                <ScrollWord
                  key={`${word.text}-${i}`}
                  word={word}
                  progress={scrollYProgress}
                  range={[start, end]}
                />
              );
            })}
          </p>
        </div>

        {/* Supporting Narrative Paragraph */}
        <motion.p
          className="mt-14 max-w-[560px] text-body-l text-mute"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          HA&U is a creative studio in Bengaluru. A small team that makes
          brands, websites, content and marketing. You talk to the people
          doing the work. When it&apos;s done, we hand everything over. Files,
          logins, docs. The handoff is the whole point.
        </motion.p>
      </Container>
    </section>
  );
}

function ScrollWord({
  word,
  progress,
  range,
}: {
  word: { text: string; italic: boolean };
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.18, 1]);

  return (
    <span className="relative inline-block mr-[0.26em] last:mr-0">
      {/* Inactive grayed-out base (light version of black) */}
      <span
        className={cn(
          "text-ink/20 transition-colors",
          word.italic && "font-serif italic text-ink/25 text-[1.08em]"
        )}
      >
        {word.text}
      </span>

      {/* Active black text illuminated on scroll */}
      <motion.span
        style={{ opacity }}
        className={cn(
          "absolute inset-0 text-ink select-none",
          word.italic && "font-serif italic text-[1.08em]"
        )}
        aria-hidden="true"
      >
        {word.text}
      </motion.span>
    </span>
  );
}
