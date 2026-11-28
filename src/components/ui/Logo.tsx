import { cn } from "@/lib/utils";

type LogoVariant = "primary" | "reversed" | "on-accent" | "one-colour";

interface LogoProps {
  variant?: LogoVariant;
  className?: string;
}

const variantStyles: Record<LogoVariant, { letters: string; ampersand: string }> = {
  primary: {
    letters: "text-ink",
    ampersand: "text-accent",
  },
  reversed: {
    letters: "text-paper",
    ampersand: "text-accent",
  },
  "on-accent": {
    letters: "text-ink",
    ampersand: "text-ink",
  },
  "one-colour": {
    letters: "text-ink",
    ampersand: "text-ink",
  },
};

export function Logo({ variant = "primary", className }: LogoProps) {
  const styles = variantStyles[variant];

  return (
    <span
      className={cn(
        "inline-flex items-baseline font-display text-[44px] font-black tracking-[-0.03em]",
        className
      )}
      style={{ fontVariationSettings: "'wdth' 125" }}
      aria-label="HA and U"
    >
      <span className={styles.letters}>HA</span>
      <span
        className={cn(
          "font-serif text-[1.25em] font-normal italic",
          styles.ampersand
        )}
      >
        &amp;
      </span>
      <span className={styles.letters}>U</span>
    </span>
  );
}
