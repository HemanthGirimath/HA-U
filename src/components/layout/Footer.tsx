import { Container } from "@/components/ui/Container";
import { LogoSeal } from "@/components/icons";

const socialLinks = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/handyouofficial",
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/share/1A4phj3xCD/",
  },
  {
    label: "X",
    href: "https://x.com/HandYouOfficial",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/handyou/",
  },
];

export function Footer() {
  return (
    <footer className="bg-ink pt-16 pb-12 md:pt-20 md:pb-16" data-theme="dark">
      <Container>
        {/* Giant Typographic HAND YOU Signature at the top */}
        <div className="pb-12 text-center select-none md:pb-16">
          <svg
            viewBox="0 0 1000 150"
            className="h-auto w-full select-none overflow-visible"
            aria-label="HAND YOU"
          >
            <text
              x="500"
              y="125"
              textAnchor="middle"
              className="fill-accent font-display font-black tracking-[-0.04em]"
              style={{
                fontSize: "148px",
                fontVariationSettings: "'wdth' 125",
              }}
            >
              HAND YOU
            </text>
          </svg>
        </div>

        {/* Middle Info Grid */}
        <div className="flex flex-col gap-12 border-t border-line-dark pt-12 md:flex-row md:items-start md:justify-between md:pt-16">
          {/* Left: Seal Logo + tagline */}
          <div className="max-w-sm">
            <LogoSeal
              variant="dark"
              className="mb-5 h-16 w-16 md:h-20 md:w-20"
            />
            <p className="text-base leading-relaxed text-mute-2">
              We make it, then we hand it to you. Brands, websites, content and
              marketing from Bengaluru.
            </p>
          </div>

          {/* Right: Links */}
          <div className="flex flex-wrap gap-12 sm:gap-16">
            <div>
              <h4 className="mb-4 font-mono text-xs font-medium uppercase tracking-[0.06em] text-mute-2">
                NAVIGATE
              </h4>
              <ul className="space-y-3">
                {["Services", "How we work", "Why HA&U", "Get a quote"].map(
                  (item) => (
                    <li key={item}>
                      <a
                        href={`#${item.toLowerCase().replace(/\s+/g, "-").replace(/&/g, "")}`}
                        className="text-sm text-paper transition-colors hover:text-accent"
                      >
                        {item}
                      </a>
                    </li>
                  )
                )}
              </ul>
            </div>
            <div>
              <h4 className="mb-4 font-mono text-xs font-medium uppercase tracking-[0.06em] text-mute-2">
                SOCIAL
              </h4>
              <ul className="space-y-3">
                {socialLinks.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-paper transition-colors hover:text-accent"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="mb-4 font-mono text-xs font-medium uppercase tracking-[0.06em] text-mute-2">
                CONTACT
              </h4>
              <ul className="space-y-3">
                <li>
                  <a
                    href="mailto:hello@handyou.in"
                    className="text-sm text-paper transition-colors hover:text-accent"
                  >
                    hello@handyou.in
                  </a>
                </li>
                <li>
                  <span className="text-sm text-mute-2">Bengaluru, India</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom bar - copyright at the very end */}
        <div className="mt-12 flex flex-col gap-4 border-t border-line-dark pt-6 md:mt-16 md:flex-row md:items-center md:justify-between">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.06em] text-mute-2">
            &copy; 2026 HA&U. All rights reserved.
          </p>
          <p className="font-mono text-xs font-medium tracking-[0.06em] text-mute-2">
            Made by hand in Bengaluru.
          </p>
        </div>
      </Container>
    </footer>
  );
}
