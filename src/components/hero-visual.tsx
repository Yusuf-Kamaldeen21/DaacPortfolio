"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ShieldCheck, Database, LineChart, Target, ArrowRight } from "lucide-react";

/**
 * Abstract analytical composition for the Hero section.
 * Depicts conceptual intelligence workflow (Data → Analysis → Strategy → Impact)
 * without fabricating any business metrics, client logos or fake KPI values.
 */
export function HeroVisual() {
  const prefersReduced = useReducedMotion();

  const bars = [32, 48, 42, 64, 58, 78, 71, 90, 84, 96];

  return (
    <div className="relative mx-auto w-full max-w-[540px]">
      {/* Subtle ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-6 rounded-[36px] bg-gradient-to-tr from-gold/20 via-transparent to-accent/20 blur-3xl opacity-70"
      />

      {/* Main precision frame */}
      <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-navy/95 p-6 text-white shadow-2xl backdrop-blur-sm">
        {/* Top bar */}
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-gold">
              Conceptual Decision Architecture
            </p>
            <p className="mt-1 font-heading text-sm font-semibold text-white">
              Evidence-to-Impact Pipeline
            </p>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-accent" />
            <span className="h-2 w-2 rounded-full bg-gold" />
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
          </div>
        </div>

        {/* Animated conceptual signal bars & connected curve */}
        <div className="relative mt-6 h-44 rounded-xl border border-white/10 bg-[#050e31] p-4 overflow-hidden">
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-30"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.08) 1px, transparent 1px)",
              backgroundSize: "28px 28px",
            }}
          />

          <div className="relative flex h-full items-end justify-between gap-2 pt-6">
            {bars.map((height, idx) => (
              <motion.div
                key={idx}
                initial={prefersReduced ? { scaleY: 1 } : { scaleY: 0.15, opacity: 0.3 }}
                animate={{ scaleY: 1, opacity: 1 }}
                transition={{
                  duration: 0.7,
                  delay: prefersReduced ? 0 : idx * 0.055,
                  ease: [0.22, 1, 0.36, 1],
                }}
                style={{ height: `${height}%`, transformOrigin: "bottom" }}
                className="relative flex-1 rounded-t-sm"
              >
                <div
                  className="h-full w-full rounded-t-sm"
                  style={{
                    background:
                      idx >= 8
                        ? "linear-gradient(to top, #EF7435, #F5B51B)"
                        : idx >= 5
                          ? "linear-gradient(to top, #163091, #F5B51B)"
                          : "linear-gradient(to top, rgba(255,255,255,0.16), rgba(255,255,255,0.45))",
                  }}
                />
              </motion.div>
            ))}
          </div>

          {/* Overlay connected trendline */}
          <svg
            viewBox="0 0 360 120"
            className="pointer-events-none absolute inset-x-4 top-6 h-[calc(100%-2.5rem)] w-[calc(100%-2rem)]"
            fill="none"
            aria-hidden="true"
          >
            <motion.path
              d="M8 94 L46 74 L84 82 L122 52 L160 60 L198 34 L236 42 L274 20 L312 26 L350 10"
              stroke="#F5B51B"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={prefersReduced ? { pathLength: 1 } : { pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.25, delay: 0.2, ease: "easeInOut" }}
            />
            {[
              [8, 94],
              [122, 52],
              [198, 34],
              [274, 20],
              [350, 10],
            ].map(([cx, cy], i) => (
              <circle
                key={i}
                cx={cx}
                cy={cy}
                r="4"
                fill="#07154D"
                stroke="#F5B51B"
                strokeWidth="2"
              />
            ))}
          </svg>
        </div>

        {/* Conceptual workflow stages */}
        <div className="mt-5 grid grid-cols-3 gap-2.5">
          {[
            { icon: Database, label: "Structured Data", note: "Audit & Govern" },
            { icon: LineChart, label: "Intelligence", note: "Model & Visualize" },
            { icon: Target, label: "Strategic Impact", note: "Act & Evaluate" },
          ].map((stage, i) => (
            <div
              key={stage.label}
              className="rounded-xl border border-white/10 bg-white/[0.04] p-3"
            >
              <stage.icon
                className={
                  i === 1
                    ? "h-4 w-4 text-gold"
                    : i === 2
                      ? "h-4 w-4 text-accent"
                      : "h-4 w-4 text-slate-300"
                }
              />
              <p className="mt-2 text-xs font-semibold text-white">{stage.label}</p>
              <p className="mt-0.5 text-[10px] text-slate-400">{stage.note}</p>
            </div>
          ))}
        </div>

        {/* Bottom footnote */}
        <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3.5 text-[11px] text-slate-300">
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck className="h-3.5 w-3.5 text-gold" />
            Illustrative model — not client data
          </span>
          <span className="inline-flex items-center gap-1 font-medium text-gold">
            Kano HQ <ArrowRight className="h-3 w-3" />
          </span>
        </div>
      </div>
    </div>
  );
}
