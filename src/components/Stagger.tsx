"use client";

import { motion, type Variants } from "framer-motion";
import type { ReactNode } from "react";
import { isLocaleSwitching } from "@/lib/locale-context";

const ENTER_EASE = [0.16, 1, 0.3, 1] as const;

const containerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09 } },
};

export const staggerItemVariants: Variants = {
  hidden: { opacity: 0, y: 28, filter: "blur(8px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.9, ease: ENTER_EASE },
  },
};

type StaggerProps = {
  children: ReactNode;
  className?: string;
  as?: "div" | "ol" | "ul" | "dl";
};

// Children wrapped in StaggerItem rise in one after another when the group scrolls into view.
export function Stagger({ children, className, as = "div" }: StaggerProps) {
  const Component = motion[as];
  return (
    <Component
      className={className}
      variants={containerVariants}
      initial={isLocaleSwitching() ? false : "hidden"}
      whileInView="visible"
      viewport={{ once: true, margin: "-12% 0px" }}
    >
      {children}
    </Component>
  );
}

type StaggerItemProps = {
  children: ReactNode;
  className?: string;
  as?: "div" | "li";
};

export function StaggerItem({
  children,
  className,
  as = "div",
}: StaggerItemProps) {
  const Component = motion[as];
  return (
    <Component className={className} variants={staggerItemVariants}>
      {children}
    </Component>
  );
}
