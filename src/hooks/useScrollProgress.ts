"use client";

import { useState, useEffect, useRef, RefObject } from "react";

export function useScrollProgress(ref: RefObject<HTMLElement | null>): number {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          const handleScroll = () => {
            const rect = el.getBoundingClientRect();
            const viewHeight = window.innerHeight;
            const start = viewHeight;
            const end = -rect.height;
            const current = rect.top;
            const p = 1 - (current - end) / (start - end);
            setProgress(Math.max(0, Math.min(1, p)));
          };
          window.addEventListener("scroll", handleScroll, { passive: true });
          handleScroll();
          return () => window.removeEventListener("scroll", handleScroll);
        }
      },
      { threshold: 0 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [ref]);

  return progress;
}
