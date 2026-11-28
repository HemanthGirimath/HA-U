"use client";

import { cn } from "@/lib/utils";
import { ServiceData } from "@/types";

interface ServiceCardProps {
  service: ServiceData;
  className?: string;
}

const toneStyles: Record<
  ServiceData["tone"],
  { container: string; description: string; border: string }
> = {
  accent: {
    container: "bg-accent text-ink",
    description: "text-ink/80",
    border: "",
  },
  ink: {
    container: "bg-ink text-paper",
    description: "text-mute-2",
    border: "",
  },
  card: {
    container: "bg-card text-ink",
    description: "text-mute",
    border: "ring-[1.5px] ring-inset ring-ink",
  },
};

export function ServiceCard({ service, className }: ServiceCardProps) {
  const styles = toneStyles[service.tone];

  return (
    <div
      className={cn(
        "flex h-[380px] w-[270px] select-none shrink-0 flex-col justify-between rounded-card p-5 shadow-card md:h-[420px] md:w-[290px] md:p-6",
        styles.container,
        styles.border,
        className
      )}
    >
      {/* Top: Number + Tag */}
      <div className="flex items-start justify-between font-mono text-xs font-medium uppercase tracking-[0.06em]">
        <span>{service.number}</span>
        <span>{service.tag}</span>
      </div>

      {/* Middle: Illustration */}
      <div className="flex flex-1 items-center justify-center py-4">
        <ServiceIllustration tone={service.tone} tag={service.tag} />
      </div>

      {/* Bottom: Title + Description */}
      <div>
        <h3
          className="mb-2 text-title-m"
          style={{ fontVariationSettings: "'wdth' 125" }}
        >
          {service.title}
        </h3>
        <p className={cn("text-body-s", styles.description)}>
          {service.description}
        </p>
      </div>
    </div>
  );
}

function ServiceIllustration({
  tone,
  tag,
}: {
  tone: ServiceData["tone"];
  tag: string;
}) {
  const strokeColor = tone === "ink" ? "#ece8df" : "#121211";
  const accentFill = tone === "accent" ? "#f6f3ec" : "#ff5a1f";

  switch (tag) {
    case "BRAND":
      return (
        <svg viewBox="0 0 130 130" fill="none" className="h-24 w-auto md:h-28">
          <circle cx="65" cy="65" r="56" stroke={strokeColor} strokeWidth="2.5" />
          <circle
            cx="65"
            cy="65"
            r="38"
            stroke={strokeColor}
            strokeWidth="2.5"
            strokeDasharray="4 6"
          />
          <path
            d="M65 34 L74 56 L98 58 L79 72 L85 96 L65 82 L45 96 L51 72 L32 58 L56 56 Z"
            fill={accentFill}
          />
        </svg>
      );
    case "WEB":
      return (
        <svg viewBox="0 0 150 120" fill="none" className="h-24 w-auto md:h-28">
          <rect
            x="4"
            y="6"
            width="142"
            height="104"
            rx="10"
            stroke={strokeColor}
            strokeWidth="2.5"
          />
          <path d="M4 28h142" stroke={strokeColor} strokeWidth="2.5" />
          <rect x="20" y="44" width="62" height="10" rx="5" fill={strokeColor} />
          <rect
            x="20"
            y="62"
            width="44"
            height="7"
            rx="3.5"
            fill={strokeColor}
            opacity="0.45"
          />
          <rect x="96" y="42" width="34" height="50" rx="6" fill={accentFill} />
        </svg>
      );
    case "UI/UX":
      return (
        <svg viewBox="0 0 130 130" fill="none" className="h-24 w-auto md:h-28">
          <rect
            x="10"
            y="10"
            width="110"
            height="110"
            rx="12"
            stroke={strokeColor}
            strokeWidth="2.5"
          />
          <rect x="22" y="28" width="40" height="6" rx="3" fill={strokeColor} />
          <rect
            x="22"
            y="42"
            width="28"
            height="6"
            rx="3"
            fill={strokeColor}
            opacity="0.45"
          />
          <circle cx="90" cy="38" r="18" fill={accentFill} />
          <rect
            x="22"
            y="70"
            width="86"
            height="36"
            rx="8"
            stroke={strokeColor}
            strokeWidth="2.5"
          />
        </svg>
      );
    case "CONTENT":
      return (
        <svg viewBox="0 0 130 130" fill="none" className="h-24 w-auto md:h-28">
          <rect
            x="20"
            y="10"
            width="90"
            height="110"
            rx="8"
            stroke={strokeColor}
            strokeWidth="2.5"
          />
          <rect x="34" y="30" width="62" height="6" rx="3" fill={strokeColor} />
          <rect
            x="34"
            y="44"
            width="48"
            height="6"
            rx="3"
            fill={strokeColor}
            opacity="0.45"
          />
          <rect
            x="34"
            y="58"
            width="55"
            height="6"
            rx="3"
            fill={strokeColor}
            opacity="0.45"
          />
          <rect x="34" y="80" width="30" height="24" rx="4" fill={accentFill} />
        </svg>
      );
    case "SOCIAL":
      return (
        <svg viewBox="0 0 130 130" fill="none" className="h-24 w-auto md:h-28">
          <rect
            x="8"
            y="8"
            width="52"
            height="52"
            rx="6"
            stroke={strokeColor}
            strokeWidth="2.5"
          />
          <rect
            x="70"
            y="8"
            width="52"
            height="52"
            rx="6"
            stroke={strokeColor}
            strokeWidth="2.5"
          />
          <rect
            x="8"
            y="70"
            width="52"
            height="52"
            rx="6"
            stroke={strokeColor}
            strokeWidth="2.5"
          />
          <rect x="70" y="70" width="52" height="52" rx="6" fill={accentFill} />
        </svg>
      );
    case "GROWTH":
      return (
        <svg viewBox="0 0 140 120" fill="none" className="h-24 w-auto md:h-28">
          <path d="M6 112h128" stroke={strokeColor} strokeWidth="2.5" />
          <rect
            x="14"
            y="76"
            width="20"
            height="36"
            rx="3"
            fill={strokeColor}
            opacity="0.45"
          />
          <rect
            x="44"
            y="58"
            width="20"
            height="54"
            rx="3"
            fill={strokeColor}
            opacity="0.65"
          />
          <rect
            x="74"
            y="38"
            width="20"
            height="74"
            rx="3"
            fill={strokeColor}
          />
          <rect x="104" y="12" width="20" height="100" rx="3" fill={accentFill} />
        </svg>
      );
    default:
      return null;
  }
}
