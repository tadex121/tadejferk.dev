"use client";

import Image from "next/image";
import {
  AnimatePresence,
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { useLocale } from "@/lib/locale-context";

const AUTO_SCROLL_SHARE = 0.5;
const AUTO_SCROLL_SECONDS = 16;
const WHEEL_SPRING = { stiffness: 140, damping: 26, mass: 0.6 };

type ScrollPreviewProps = {
  src: string;
  alt: string;
  width: number;
  height: number;
  sizes: string;
  className?: string;
};

// Full-page screenshot: drifts on its own while on screen, and can be scrolled with the wheel on hover.
export default function ScrollPreview({
  src,
  alt,
  width,
  height,
  sizes,
  className = "",
}: ScrollPreviewProps) {
  const { t } = useLocale();
  const frameRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const isInView = useInView(frameRef, { amount: 0.5 });
  const reduceMotion = useReducedMotion();
  const [hovered, setHovered] = useState(false);
  const [maxScroll, setMaxScroll] = useState(0);

  const target = useMotionValue(0);
  const smooth = useSpring(target, WHEEL_SPRING);
  const offset = reduceMotion ? target : smooth;
  const y = useTransform(offset, (value) => -value);
  const progress = useTransform(offset, (value) =>
    maxScroll > 0 ? value / maxScroll : 0,
  );

  useEffect(() => {
    const frame = frameRef.current;
    const image = imageRef.current;
    if (!frame || !image) return;
    const measure = () =>
      setMaxScroll(Math.max(0, image.offsetHeight - frame.clientHeight));
    const observer = new ResizeObserver(measure);
    observer.observe(frame);
    observer.observe(image);
    return () => observer.disconnect();
  }, []);

  // Gentle down-and-back drift while visible and not being driven by the visitor.
  useEffect(() => {
    if (!isInView || hovered || reduceMotion || maxScroll === 0) return;
    const startAt = target.get();
    const controls = animate(target, [startAt, maxScroll * AUTO_SCROLL_SHARE, 0], {
      duration: AUTO_SCROLL_SECONDS,
      ease: "easeInOut",
      repeat: Infinity,
      repeatDelay: 1,
      delay: 0.6,
    });
    return () => controls.stop();
  }, [isInView, hovered, reduceMotion, maxScroll, target]);

  // Wheel scrolls the preview; at the top or bottom the page takes over again.
  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;
    function handleWheel(event: WheelEvent) {
      const current = target.get();
      const next = Math.min(maxScroll, Math.max(0, current + event.deltaY));
      if (next === current) return;
      event.preventDefault();
      target.set(next);
    }
    frame.addEventListener("wheel", handleWheel, { passive: false });
    return () => frame.removeEventListener("wheel", handleWheel);
  }, [maxScroll, target]);

  return (
    <div
      ref={frameRef}
      onPointerEnter={(event) =>
        event.pointerType === "mouse" && setHovered(true)
      }
      onPointerLeave={() => setHovered(false)}
      className={`relative w-full overflow-hidden [clip-path:inset(0)] ${className}`}
    >
      <motion.div style={{ y }} className="absolute inset-x-0 top-0">
        <Image
          ref={imageRef}
          src={src}
          alt={alt}
          width={width}
          height={height}
          sizes={sizes}
          className="h-auto w-full"
        />
      </motion.div>

      <AnimatePresence>
        {hovered && maxScroll > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="pointer-events-none absolute inset-0"
            aria-hidden="true"
          >
            <div className="absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-bg/50 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-bg/50 to-transparent" />
            <div className="absolute top-3 right-2 bottom-3 w-1 overflow-hidden rounded-full bg-black/25">
              <motion.div
                style={{ scaleY: progress }}
                className="h-full w-full origin-top rounded-full bg-lilac"
              />
            </div>
            <span className="glass glass-dark absolute right-5 bottom-3 inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs text-ink">
              <svg
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 5v14M7 10l5-5 5 5M7 14l5 5 5-5" />
              </svg>
              {t.work.scrollHint}
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
