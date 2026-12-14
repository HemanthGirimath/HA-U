"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Logo } from "@/components/ui/Logo";
import { LogoSeal } from "@/components/icons";
import { Button } from "@/components/ui/Button";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // Always show at the very top of hero
      if (currentScrollY < 80) {
        setHidden(false);
      } else if (currentScrollY > lastScrollY.current + 6 && currentScrollY > 120) {
        // Scrolling down -> hide navbar so it never covers cards or words
        setHidden(true);
      } else if (currentScrollY < lastScrollY.current - 6) {
        // Scrolling up -> reveal navbar
        setHidden(false);
      }

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on scroll
  useEffect(() => {
    if (!mobileOpen) return;
    const handleScroll = () => setMobileOpen(false);
    window.addEventListener("scroll", handleScroll, { passive: true, once: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [mobileOpen]);

  return (
    <>
      {/* Mobile Drawer Backdrop Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-ink/40 backdrop-blur-sm md:hidden"
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
          />
        )}
      </AnimatePresence>

      <motion.header
        className="fixed left-1/2 top-4 z-50 w-[94%] max-w-[1280px] -translate-x-1/2 md:top-6"
        animate={{ y: hidden ? -130 : 0 }}
        transition={{ duration: 0.35, ease: [0.2, 0.7, 0.2, 1] }}
      >
        <nav className="flex items-center justify-between rounded-full border border-line bg-paper-2/[0.94] px-4 py-2 shadow-nav backdrop-blur-md md:px-6 md:py-2.5">
          {/* Left: Brand Seal + Wordmark */}
          <a
            href="#"
            className="flex items-center gap-2.5"
            aria-label="HA&U Home"
          >
            <LogoSeal
              variant="light"
              className="h-8 w-8 md:h-9 md:w-9"
              aria-hidden="true"
            />
          </a>

          {/* Center: Monospace Nav Links (Desktop) */}
          <div className="hidden items-center gap-8 md:flex">
            <a
              href="#how-we-work"
              className="font-mono text-xs font-medium uppercase tracking-[0.06em] text-mute transition-colors hover:text-ink"
            >
              HOW WE WORK
            </a>
            <a
              href="#why-hau"
              className="font-mono text-xs font-medium uppercase tracking-[0.06em] text-mute transition-colors hover:text-ink"
            >
              WHY US
            </a>
          </div>

          {/* Right: Actions (Desktop) */}
          <div className="hidden items-center gap-3 md:flex">
            <a href="#services">
              <Button variant="outline" className="text-xs">
                See what we do
              </Button>
            </a>
            <a href="#get-a-quote">
              <Button variant="solid" withArrow className="text-xs">
                Get a quote
              </Button>
            </a>
          </div>

          {/* Mobile menu trigger — 48x48 touch target on mobile */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="inline-flex h-12 w-12 md:h-10 md:w-10 items-center justify-center rounded-full text-ink md:hidden"
            aria-label="Toggle navigation menu"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              {mobileOpen ? (
                <path d="M4 4l12 12M4 16L16 4" />
              ) : (
                <path d="M3 6h14M3 10h14M3 14h14" />
              )}
            </svg>
          </button>
        </nav>

        {/* Mobile dropdown drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="mt-2 rounded-3xl border border-line bg-paper-2/95 p-5 shadow-nav backdrop-blur-md md:hidden"
            >
              <div className="flex flex-col space-y-4">
                <a
                  href="#how-we-work"
                  onClick={() => setMobileOpen(false)}
                  className="font-mono text-xs font-medium uppercase tracking-[0.06em] text-mute hover:text-ink"
                >
                  HOW WE WORK
                </a>
                <a
                  href="#why-hau"
                  onClick={() => setMobileOpen(false)}
                  className="font-mono text-xs font-medium uppercase tracking-[0.06em] text-mute hover:text-ink"
                >
                  WHY US
                </a>
                <div className="flex flex-col gap-2 pt-3 border-t border-line">
                  <a href="#services" onClick={() => setMobileOpen(false)}>
                    <Button variant="outline" className="w-full justify-center text-xs">
                      See what we do
                    </Button>
                  </a>
                  <a href="#get-a-quote" onClick={() => setMobileOpen(false)}>
                    <Button variant="solid" withArrow className="w-full justify-center text-xs">
                      Get a quote
                    </Button>
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>
    </>
  );
}
