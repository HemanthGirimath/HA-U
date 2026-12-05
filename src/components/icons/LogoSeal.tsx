import { SVGProps } from "react";
import { cn } from "@/lib/utils";

type LogoSealVariant = "light" | "dark";

interface LogoSealProps extends Omit<SVGProps<SVGSVGElement>, "fill"> {
  /**
   * "light" for light backgrounds (ink #121211 rings & lettering)
   * "dark" for dark backgrounds (paper #ECE8DF rings & lettering)
   */
  variant?: LogoSealVariant;
  className?: string;
}

const variantColors: Record<LogoSealVariant, string> = {
  light: "#121211",
  dark: "#ECE8DF",
};

/**
 * HA&U circular seal mark with transparent background and theme-aware strokes.
 */
export function LogoSeal({
  variant = "light",
  className,
  ...props
}: LogoSealProps) {
  const strokeAndTextColor = variantColors[variant];

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 400 400"
      fill="none"
      aria-label="HA&U Seal Logo"
      className={cn("inline-block shrink-0 select-none", className)}
      {...props}
    >
      <g transform="translate(200, 192) scale(0.88) translate(-200, -200)">
      {/* Concentric broken stamp rings */}
      <g
        stroke={strokeAndTextColor}
        strokeWidth="12"
        strokeLinecap="butt"
        fill="none"
      >
        <path d="M 125,55 A 165,165 0 0,0 55,275" />
        <path d="M 68,295 A 165,165 0 0,0 310,340" />
        <path d="M 210,35 A 165,165 0 0,1 340,110" />
        <path d="M 345,140 A 165,165 0 0,1 340,290" />

        <g strokeWidth="8" opacity="0.95">
          <path d="M 140,80 A 120,120 0 0,0 80,240" />
          <path d="M 90,260 A 120,120 0 0,0 260,310" />
          <path d="M 285,240 A 120,120 0 0,0 280,125" />
          <path d="M 260,100 A 120,120 0 0,0 170,82" />
        </g>
      </g>

      {/* Brand typography + signature accent ampersand */}
      <g>
        <path
          d="M 216 112 
             C 190 112, 172 131, 172 152 
             C 172 170, 185 186, 203 205 
             C 183 234, 154 266, 154 286 
             C 154 300, 169 313, 188 313 
             C 219 313, 260 270, 260 220 
             C 260 195, 240 180, 222 180 
             C 230 167, 241 154, 241 144 
             C 241 126, 230 112, 216 112 Z
             M 215 125 
             C 221 125, 226 132, 226 142 
             C 226 153, 220 165, 211 179 
             C 200 165, 186 152, 186 142 
             C 186 131, 197 125, 215 125 Z
             M 194 300 
             C 180 300, 169 291, 169 281 
             C 169 269, 192 240, 212 212 
             C 226 226, 243 245, 243 260 
             C 243 283, 218 300, 194 300 Z"
          fill="#FF5A1F"
        />

        <text
          x="120"
          y="235"
          fontFamily="'Archivo Variable', 'Archivo', var(--font-display), 'Helvetica Neue', Arial, sans-serif"
          fontWeight={900}
          fontSize="78"
          fill={strokeAndTextColor}
          textAnchor="middle"
          letterSpacing="-0.03em"
        >
          HA
        </text>

        <text
          x="278"
          y="235"
          fontFamily="'Archivo Variable', 'Archivo', var(--font-display), 'Helvetica Neue', Arial, sans-serif"
          fontWeight={900}
          fontSize="78"
          fill={strokeAndTextColor}
          textAnchor="middle"
          letterSpacing="-0.03em"
        >
          U
        </text>
      </g>
      </g>
    </svg>
  );
}
