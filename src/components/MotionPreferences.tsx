"use client";

import { MotionConfig } from "framer-motion";
import type { ReactNode } from "react";

// Framer animations follow the visitor's reduced-motion setting, like the CSS ones.
export default function MotionPreferences({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
