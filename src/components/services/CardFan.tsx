"use client";

import { motion, useTransform, useSpring, MotionValue } from "framer-motion";
import { ServiceCard } from "./ServiceCard";
import { services } from "@/lib/services-data";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface CardFanProps {
  scrollProgress: MotionValue<number>;
}

export function CardFan({ scrollProgress }: CardFanProps) {
  const prefersReduced = useReducedMotion();

  // Responsive, snappy spring to eliminate delay while keeping motion fluid
  const smoothProgress = useSpring(scrollProgress, {
    stiffness: 140,
    damping: 24,
    mass: 0.2,
    restDelta: 0.0001,
  });

  return (
    <div className="relative flex h-[460px] w-full items-center justify-center">
      {/* Mobile: Horizontal scrollable deck */}
      <div className="flex w-full gap-4 overflow-x-auto px-5 pb-6 snap-x snap-mandatory scrollbar-hide md:hidden">
        {services.map((service) => (
          <div key={service.number} className="snap-center">
            <ServiceCard service={service} />
          </div>
        ))}
      </div>

      {/* Desktop: Pinned scroll-driven card deal */}
      <div className="relative hidden h-[460px] w-full items-center justify-center md:flex">
        {services.map((service, i) => {
          const totalCards = services.length;
          const centerIndex = (totalCards - 1) / 2; // 2.5
          const offset = i - centerIndex; // -2.5, -1.5, -0.5, 0.5, 1.5, 2.5
          const dist = Math.abs(offset); // 0.5 (inner), 1.5 (mid), 2.5 (outer)

          const targetRotation = offset * 8.5; // -21.25 to +21.25 deg
          const targetX = offset * 180; // -450px to +450px
          const targetY = dist * 12; // arc curve

          // Fast, punchy deal window: cards unfold rapidly as soon as scrolling starts
          const startProgress = 0.04 + (dist / 2.5) * 0.08;
          const endProgress = 0.40 + (dist / 2.5) * 0.12;

          return (
            <AnimatedFanCard
              key={service.number}
              service={service}
              index={i}
              targetRotation={targetRotation}
              targetX={targetX}
              targetY={targetY}
              startProgress={startProgress}
              endProgress={endProgress}
              scrollProgress={smoothProgress}
              prefersReduced={prefersReduced}
            />
          );
        })}
      </div>
    </div>
  );
}

function AnimatedFanCard({
  service,
  index,
  targetRotation,
  targetX,
  targetY,
  startProgress,
  endProgress,
  scrollProgress,
  prefersReduced,
}: {
  service: (typeof services)[number];
  index: number;
  targetRotation: number;
  targetX: number;
  targetY: number;
  startProgress: number;
  endProgress: number;
  scrollProgress: MotionValue<number>;
  prefersReduced: boolean;
}) {
  const rotate = useTransform(
    scrollProgress,
    [startProgress, endProgress],
    [0, targetRotation]
  );
  const x = useTransform(
    scrollProgress,
    [startProgress, endProgress],
    [0, targetX]
  );
  const y = useTransform(
    scrollProgress,
    [startProgress, endProgress],
    [0, targetY]
  );

  if (prefersReduced) {
    return (
      <div
        className="absolute cursor-pointer"
        style={{
          transform: `translateX(${targetX}px) translateY(${targetY}px) rotate(${targetRotation}deg)`,
          transformOrigin: "bottom center",
          zIndex: index,
        }}
      >
        <ServiceCard service={service} />
      </div>
    );
  }

  return (
    <motion.div
      className="absolute cursor-pointer"
      style={{
        rotate,
        x,
        y,
        transformOrigin: "bottom center",
        zIndex: index,
      }}
      whileHover={{
        scale: 1.05,
        zIndex: 50,
        transition: { duration: 0.2 },
      }}
    >
      <ServiceCard service={service} />
    </motion.div>
  );
}
