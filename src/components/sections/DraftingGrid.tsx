"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function DraftingGrid() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = 0;
    let height = 0;

    // Mouse coordinates in canvas space
    const mouse = {
      x: -1000,
      y: -1000,
      targetX: -1000,
      targetY: -1000,
      active: false,
    };

    const handleResize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      width = rect.width;
      height = rect.height;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.scale(dpr, dpr);

      // Default mouse to an interesting spot if not yet moved
      if (!mouse.active) {
        mouse.targetX = width * 0.54;
        mouse.targetY = height * 0.32;
        mouse.x = mouse.targetX;
        mouse.y = mouse.targetY;
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.targetX = e.clientX - rect.left;
      mouse.targetY = e.clientY - rect.top;
      mouse.active = true;
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        const rect = canvas.getBoundingClientRect();
        mouse.targetX = e.touches[0].clientX - rect.left;
        mouse.targetY = e.touches[0].clientY - rect.top;
        mouse.active = true;
      }
    };

    const handleMouseLeave = () => {
      mouse.active = false;
    };

    window.addEventListener("resize", handleResize);
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("touchmove", handleTouchMove, { passive: true });
    window.addEventListener("touchstart", handleTouchMove, { passive: true });
    window.addEventListener("touchend", handleMouseLeave, { passive: true });
    canvas.addEventListener("mouseleave", handleMouseLeave);
    handleResize();

    const GRID_SPACING = 72; // Pitch in pixels
    const WARP_RADIUS = 180;
    const MAX_DISPLACEMENT = 36;

    const render = () => {
      // Smooth lerp mouse coordinates
      mouse.x += (mouse.targetX - mouse.x) * 0.15;
      mouse.y += (mouse.targetY - mouse.y) * 0.15;

      ctx.clearRect(0, 0, width, height);

      const cols = Math.ceil(width / GRID_SPACING) + 2;
      const rows = Math.ceil(height / GRID_SPACING) + 2;

      // Generate warped points grid
      const points: { x: number; y: number; warped: boolean }[][] = [];

      for (let r = 0; r < rows; r++) {
        points[r] = [];
        const baseY = r * GRID_SPACING;
        for (let c = 0; c < cols; c++) {
          const baseX = c * GRID_SPACING;

          if (prefersReduced || mouse.x < 0) {
            points[r][c] = { x: baseX, y: baseY, warped: false };
            continue;
          }

          const dx = baseX - mouse.x;
          const dy = baseY - mouse.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < WARP_RADIUS && dist > 0) {
            // Push points away from cursor (bulge / magnifying deformation)
            const factor = Math.sin((1 - dist / WARP_RADIUS) * (Math.PI / 2));
            const push = factor * MAX_DISPLACEMENT;
            const nx = dx / dist;
            const ny = dy / dist;

            points[r][c] = {
              x: baseX + nx * push,
              y: baseY + ny * push,
              warped: true,
            };
          } else {
            points[r][c] = { x: baseX, y: baseY, warped: false };
          }
        }
      }

      // Draw grid lines
      ctx.lineWidth = 1;
      ctx.strokeStyle = "rgba(18, 18, 17, 0.08)";

      // Horizontal lines
      for (let r = 0; r < rows; r++) {
        ctx.beginPath();
        for (let c = 0; c < cols; c++) {
          const pt = points[r][c];
          if (c === 0) {
            ctx.moveTo(pt.x, pt.y);
          } else {
            ctx.lineTo(pt.x, pt.y);
          }
        }
        ctx.stroke();
      }

      // Vertical lines
      for (let c = 0; c < cols; c++) {
        ctx.beginPath();
        for (let r = 0; r < rows; r++) {
          const pt = points[r][c];
          if (r === 0) {
            ctx.moveTo(pt.x, pt.y);
          } else {
            ctx.lineTo(pt.x, pt.y);
          }
        }
        ctx.stroke();
      }

      // Draw orange accent crosses (+) at warped intersections near cursor
      if (!prefersReduced && mouse.x > 0 && mouse.x < width && mouse.y > 0 && mouse.y < height) {
        ctx.strokeStyle = "#ff5a1f";
        ctx.lineWidth = 1.5;
        const crossSize = 4;

        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            const pt = points[r][c];
            const dx = pt.x - mouse.x;
            const dy = pt.y - mouse.y;
            const dist = Math.sqrt(dx * dx + dy * dy);

            if (dist < WARP_RADIUS * 0.9) {
              ctx.beginPath();
              // horizontal tick
              ctx.moveTo(pt.x - crossSize, pt.y);
              ctx.lineTo(pt.x + crossSize, pt.y);
              // vertical tick
              ctx.moveTo(pt.x, pt.y - crossSize);
              ctx.lineTo(pt.x, pt.y + crossSize);
              ctx.stroke();
            }
          }
        }

        // Draw cursor target circle
        ctx.beginPath();
        ctx.strokeStyle = "#121211";
        ctx.lineWidth = 1.5;
        ctx.arc(mouse.x, mouse.y, 14, 0, Math.PI * 2);
        ctx.stroke();

        // Draw cursor metadata text (EST. 2026, coordinates)
        const posX = Math.round(mouse.x).toString().padStart(4, "0");
        const posY = Math.round(mouse.y).toString().padStart(4, "0");

        ctx.font = "500 11px 'IBM Plex Mono', ui-monospace, monospace";
        ctx.fillStyle = "#57564f";
        ctx.letterSpacing = "0.06em";

        // Readout placed top-right of cursor
        const textX = mouse.x + 24;
        const textY = mouse.y - 12;

        ctx.fillText("EST. 2026", textX, textY);
        ctx.fillText(`X ${posX}  Y ${posY}`, textX, textY + 16);
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("touchstart", handleTouchMove);
      window.removeEventListener("touchend", handleMouseLeave);
      canvas.removeEventListener("mouseleave", handleMouseLeave);
      cancelAnimationFrame(animationFrameId);
    };
  }, [prefersReduced]);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 h-full w-full"
      aria-hidden="true"
    />
  );
}
