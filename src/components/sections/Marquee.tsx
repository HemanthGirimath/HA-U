"use client";

const marqueeItems = [
  "BRANDING",
  "WEBSITES",
  "UI/UX",
  "CONTENT",
  "SOCIAL MEDIA",
  "DIGITAL MARKETING",
  "STRATEGY",
  "DESIGN SYSTEMS",
];

export function Marquee() {
  return (
    <section
      className="group overflow-hidden border-y border-line-dark bg-ink py-8 md:py-11"
      aria-label="Services ticker banner"
    >
      <div className="flex w-max select-none">
        {/* Two identical track copies for infinite seamless loop */}
        {[0, 1].map((copyIndex) => (
          <div
            key={copyIndex}
            className="flex shrink-0 items-center gap-10 pr-10 animate-marquee group-hover:[animation-play-state:paused] md:gap-16 md:pr-16"
            aria-hidden={copyIndex === 1}
          >
            {marqueeItems.map((item) => (
              <div key={item} className="flex items-center gap-10 md:gap-16">
                <span className="font-display text-3xl font-black uppercase tracking-[-0.03em] text-paper md:text-5xl lg:text-6xl whitespace-nowrap">
                  {item}
                </span>
                <span className="h-3 w-3 shrink-0 rounded-full bg-accent md:h-4 md:w-4" />
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
