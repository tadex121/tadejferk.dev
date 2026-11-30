"use client";

import Image from "next/image";
import { AnimatePresence, motion, useInView } from "framer-motion";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";

// Same look and copy as the extension's "Solve all" loader, one run from 1 to 5.
const CHALLENGES = [
  "Daily Bronze Upgrade",
  "Hybrid Leagues",
  "League and Nation Hybrid",
  "Marquee Matchups",
  "84+ Player Pick",
];
const TOTAL = CHALLENGES.length;
const STEP_MS = 1100;
const MAX_EVENTS = 3;

const LOADER_PHASE = { solving: "solving", done: "done" } as const;
type Phase = (typeof LOADER_PHASE)[keyof typeof LOADER_PHASE];

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeToReducedMotion(onChange: () => void) {
  const query = window.matchMedia(REDUCED_MOTION_QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

// Server and first client render agree on "no preference", so hydration matches.
function usePrefersReducedMotion() {
  return useSyncExternalStore(
    subscribeToReducedMotion,
    () => window.matchMedia(REDUCED_MOTION_QUERY).matches,
    () => false,
  );
}

type LoaderState = {
  phase: Phase;
  completed: number;
  currentLabel: string;
  events: string[];
};

const INITIAL_STATE: LoaderState = {
  phase: LOADER_PHASE.solving,
  completed: 0,
  currentLabel: `Solving ${CHALLENGES[0]}`,
  events: [`Queue ready: ${TOTAL} squads planned.`],
};

// Mid-run snapshot shown when motion is reduced.
const STATIC_STATE: LoaderState = {
  phase: LOADER_PHASE.solving,
  completed: 3,
  currentLabel: `Solving ${CHALLENGES[3]}`,
  events: [
    `${CHALLENGES[2]} submitted.`,
    `${CHALLENGES[1]} submitted.`,
    `${CHALLENGES[0]} submitted.`,
  ],
};

function withEvent(events: string[], text: string) {
  return [text, ...events].slice(0, MAX_EVENTS);
}

function nextState(state: LoaderState): LoaderState {
  const completed = state.completed + 1;
  const events = withEvent(
    state.events,
    `${CHALLENGES[state.completed]} submitted.`,
  );
  if (completed < TOTAL) {
    return {
      phase: LOADER_PHASE.solving,
      completed,
      currentLabel: `Solving ${CHALLENGES[completed]}`,
      events,
    };
  }
  return {
    phase: LOADER_PHASE.done,
    completed: TOTAL,
    currentLabel: "",
    events,
  };
}

function statusText(state: LoaderState) {
  return `${state.completed} / ${TOTAL} squads submitted`;
}

export default function FutwizardSimulator() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { amount: 0.4 });
  const reduceMotion = usePrefersReducedMotion();
  const [state, setState] = useState<LoaderState>(INITIAL_STATE);
  const [wasInView, setWasInView] = useState(isInView);

  // Leaving the card resets the run, so coming back plays it again from 1.
  if (wasInView !== isInView) {
    setWasInView(isInView);
    if (!isInView) setState(INITIAL_STATE);
  }
  const shown = reduceMotion ? STATIC_STATE : state;

  useEffect(() => {
    if (reduceMotion || state.phase === LOADER_PHASE.done) return;
    if (!isInView) return;
    const timer = setTimeout(() => setState(nextState), STEP_MS);
    return () => clearTimeout(timer);
  }, [state, isInView, reduceMotion]);

  const isDone = shown.phase === LOADER_PHASE.done;
  const ratio = shown.completed / TOTAL;
  const title = isDone
    ? "All challenges solved"
    : "Solving multiple challenges";
  const body = isDone
    ? `${TOTAL} squads submitted. Rewards are waiting in your club.`
    : "Checking every requirement, ordering the run, and building the cleanest sequence.";

  return (
    <div
      ref={containerRef}
      className="relative isolate min-h-[27rem] w-full transform-gpu overflow-hidden rounded-xl sm:aspect-[16/10] sm:min-h-0"
      aria-hidden="true"
    >
      <Image
        src="/showcase/futwizard-solve.webp"
        alt=""
        fill
        sizes="(min-width: 1024px) 50rem, 90vw"
        className="scale-110 object-cover object-left-top blur-md"
      />
      <div className="futwizard-sim absolute inset-0 flex items-center justify-center p-4">
        <div className="futwizard-sim-panel text-center">
          <div className="futwizard-sim-spinner-wrap max-sm:scale-75 max-sm:-my-2.5">
            {!isDone && <div className="futwizard-sim-spinner" />}
            <div className="futwizard-sim-mark">
              <AnimatePresence mode="wait" initial={false}>
                {isDone ? (
                  <motion.svg
                    key="done"
                    initial={{ scale: 0.4, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ opacity: 0 }}
                    width="30"
                    height="30"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="var(--futwizard-check)"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="m5 12 5 5 9-10" />
                  </motion.svg>
                ) : (
                  <motion.div
                    key="mark"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <Image
                      src="/showcase/futwizard-mark.webp"
                      alt=""
                      width={32}
                      height={32}
                    />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          <p className="mt-5 text-lg leading-tight font-extrabold tracking-[-0.02em] text-futwizard-ink sm:text-xl">
            {title}
          </p>
          <p className="mx-auto mt-2 max-w-80 text-xs leading-relaxed text-futwizard-muted sm:text-[0.8125rem]">
            {body}
          </p>

          <div className="mt-5 text-left">
            <div className="relative h-2 overflow-hidden rounded-full bg-white/[0.07]">
              <div
                className="futwizard-sim-fill"
                style={{ width: `${(ratio * 100).toFixed(1)}%` }}
              />
            </div>
            <div className="mt-2 flex justify-between gap-3 text-xs font-bold">
              <span className="text-futwizard-lime-soft">
                <span className="sm:hidden">
                  {shown.completed} / {TOTAL}
                </span>
                <span className="hidden sm:inline">{statusText(shown)}</span>
              </span>
              <span className="text-futwizard-muted tabular-nums">
                {Math.round(ratio * 100)}%
              </span>
            </div>
          </div>

          {shown.currentLabel && (
            <div className="mt-3.5 flex items-center gap-2 truncate rounded-xl bg-futwizard-lime/[0.07] px-3 py-2.5 text-left text-[0.8125rem] font-semibold text-futwizard-ink">
              <span className="futwizard-sim-ping h-1.75 w-1.75 shrink-0 rounded-full bg-futwizard-lime" />
              <span className="min-w-0 truncate">{shown.currentLabel}</span>
            </div>
          )}

          <div className="mt-3 hidden gap-1.5 text-left sm:grid">
            {shown.events.map((event, index) => (
              <motion.div
                key={event}
                layout
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1 - index * 0.3, y: 0 }}
                className="flex items-center gap-2 truncate text-xs text-futwizard-event"
              >
                <span className="inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-futwizard-lime/[0.16] text-[0.625rem] font-extrabold text-futwizard-check">
                  ✓
                </span>
                {event}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
