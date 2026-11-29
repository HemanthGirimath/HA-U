"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function StickyContactTicker() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      // Show after scrolling past top 120px
      const isPastTop = scrollY > 120;

      // Hide when user reaches GetAQuote section to avoid redundancy
      const contactSection = document.getElementById("get-a-quote");
      let isInContact = false;
      if (contactSection) {
        const rect = contactSection.getBoundingClientRect();
        isInContact = rect.top <= window.innerHeight * 0.4 && rect.bottom >= 0;
      }

      setVisible(isPastTop && !isInContact);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.aside
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 24 }}
          transition={{ duration: 0.25, ease: [0.2, 0.7, 0.2, 1] }}
          className="fixed right-0 top-1/2 -translate-y-1/2 z-40 select-none"
          aria-label="Quick contact shortcut"
        >
          <a
            href="#get-a-quote"
            className="group flex flex-col items-center gap-2.5 rounded-l-2xl border border-r-0 border-line-dark bg-ink/95 py-3.5 px-2.5 shadow-card backdrop-blur-md transition-all duration-200 hover:border-accent/60 hover:pl-3.5 hover:bg-ink"
          >
            {/* Pulsing Accent Dot */}
            <span className="relative flex h-2 w-2 my-0.5" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>

            {/* Rotated Vertical Text */}
            <span
              className="font-mono text-[10px] md:text-[11px] font-semibold uppercase tracking-[0.16em] text-paper transition-colors group-hover:text-accent"
              style={{
                writingMode: "vertical-rl",
                transform: "rotate(180deg)",
              }}
            >
              GET A QUOTE
            </span>

            {/* Indicator Arrow */}
            <span
              className="font-mono text-xs text-accent transition-transform duration-200 group-hover:translate-y-0.5"
              aria-hidden="true"
            >
              ↓
            </span>
          </a>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
