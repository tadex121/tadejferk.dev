"use client";

import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import type { PointerEvent, ReactNode } from "react";
import { staggerItemVariants } from "@/components/Stagger";

const HOVER_LIFT = -6;
const SPRING = { stiffness: 160, damping: 18 };

type TiltCardProps = {
  children: ReactNode;
  className?: string;
};

export default function TiltCard({ children, className = "" }: TiltCardProps) {
  const pointerX = useMotionValue(0.5);
  const pointerY = useMotionValue(0.5);
  const hover = useMotionValue(0);
  const lift = useSpring(useTransform(hover, [0, 1], [0, HOVER_LIFT]), SPRING);
  const glareX = useTransform(pointerX, [0, 1], [0, 100]);
  const glareY = useTransform(pointerY, [0, 1], [0, 100]);
  const glareOpacity = useSpring(hover, SPRING);
  const glare = useMotionTemplate`radial-gradient(30rem circle at ${glareX}% ${glareY}%, rgba(255,255,255,0.09), transparent 45%)`;

  const reduceMotion = useReducedMotion();

  function handlePointerMove(event: PointerEvent<HTMLElement>) {
    if (reduceMotion) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    pointerX.set((event.clientX - bounds.left) / bounds.width);
    pointerY.set((event.clientY - bounds.top) / bounds.height);
    hover.set(1);
  }

  function handlePointerLeave() {
    pointerX.set(0.5);
    pointerY.set(0.5);
    hover.set(0);
  }

  return (
    <motion.div
      variants={staggerItemVariants}
      className={`min-w-0 ${className}`}
    >
      <motion.article
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={{ y: lift }}
        className="glass relative h-full overflow-hidden rounded-[1.75rem] transition-[border-color,box-shadow] duration-500 hover:border-white/20 hover:shadow-card-hover"
      >
        {children}
        <motion.div
          aria-hidden="true"
          style={{ background: glare, opacity: glareOpacity }}
          className="pointer-events-none absolute inset-0"
        />
      </motion.article>
    </motion.div>
  );
}
