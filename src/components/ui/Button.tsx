"use client";

import { useRef } from "react";
import { motion, useMotionValue, useSpring, type HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";
import { useReducedMotion } from "@/hooks/useReducedMotion";

type ButtonVariant = "solid" | "outline" | "light";

interface ButtonProps extends HTMLMotionProps<"button"> {
  variant?: ButtonVariant;
  withArrow?: boolean;
  children: React.ReactNode;
  href?: string;
}

const variantStyles: Record<ButtonVariant, string> = {
  solid:
    "bg-ink text-paper-2 border-ink hover:bg-accent hover:text-ink hover:border-accent",
  outline:
    "bg-transparent text-ink border-ink hover:bg-accent hover:text-ink hover:border-accent",
  light:
    "bg-transparent text-paper border-paper hover:bg-accent hover:text-ink hover:border-accent",
};

function ArrowBadge() {
  return (
    <span className="-mr-1 inline-flex h-7 w-7 items-center justify-center rounded-full bg-accent text-ink transition-all duration-300 ease-spring group-hover:-rotate-45 group-hover:bg-ink group-hover:text-paper-2">
      <svg
        width="14"
        height="14"
        viewBox="0 0 16 16"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <path d="M2 8h11M9 4l4 4-4 4" />
      </svg>
    </span>
  );
}

export function Button({
  variant = "solid",
  withArrow = false,
  children,
  className,
  href,
  ...props
}: ButtonProps) {
  const ref = useRef<HTMLButtonElement>(null);
  const prefersReduced = useReducedMotion();

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 150, damping: 15 });
  const springY = useSpring(y, { stiffness: 150, damping: 15 });

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (prefersReduced || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    x.set((e.clientX - centerX) * 0.15);
    y.set((e.clientY - centerY) * 0.15);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  if (href) {
    return (
      <a
        href={href}
        className={cn(
          "group inline-flex min-h-[44px] cursor-pointer items-center gap-3 rounded-full border-[1.5px] px-5 font-sans text-[15px] font-semibold leading-none transition-colors duration-300 ease-spring",
          variantStyles[variant],
          className
        )}
      >
        {children}
        {withArrow && <ArrowBadge />}
      </a>
    );
  }

  return (
    <motion.button
      ref={ref}
      className={cn(
        "group inline-flex min-h-[44px] cursor-pointer items-center gap-3 rounded-full border-[1.5px] px-5 font-sans text-[15px] font-semibold leading-none transition-colors duration-300 ease-spring",
        variantStyles[variant],
        className
      )}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x: springX, y: springY }}
      {...props}
    >
      {children}
      {withArrow && <ArrowBadge />}
    </motion.button>
  );
}
