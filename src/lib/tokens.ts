export type CubicBezierTuple = [number, number, number, number];

// Motion easing values for Framer Motion
export const easings = {
  snap: [0.7, 0, 0.2, 1] as CubicBezierTuple,
  outSoft: [0.2, 0.7, 0.2, 1] as CubicBezierTuple,
  spring: [0.3, 1.5, 0.5, 1] as CubicBezierTuple,
};

// Duration constraints (ms)
export const durations = {
  fast: 300,
  normal: 500,
  slow: 700,
  max: 900,
};

// Navigation items
export const navItems = [
  { label: "SERVICES", href: "#services" },
  { label: "HOW WE WORK", href: "#how-we-work" },
  { label: "WHY HA&U", href: "#why-hau" },
];
