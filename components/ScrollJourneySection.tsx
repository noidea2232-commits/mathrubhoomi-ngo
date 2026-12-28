"use client";

import React, { useRef, useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
} from "framer-motion";
import { CheckCircle2, Sparkles } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

export function ScrollJourneySection() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState<number>(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 70%", "end 70%"],
  });

  const smoothLine = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const total = siteConfig.journeySteps.length;
    const idx = Math.min(total - 1, Math.max(0, Math.floor(latest * total)));
    setActiveIndex(idx);
  });

  return (
    <section
      ref={containerRef}
      className="border-y border-stone-200 bg-[#FAF9F6] py-16 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-stone-200 bg-white px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-[#86198F]">
            <Sparkles className="h-3.5 w-3.5" />
            Scroll-Connected Journey
          </span>
          <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-zinc-900 sm:text-4xl">
            How every step connects a child&apos;s future
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-600 sm:text-base">
            Watch each milestone connect as you scroll—or select any stage
            below to see how shelter, nutrition, and learning build on one
            another.
          </p>
        </div>

        {/* Interactive Quick-Jump Step Dots */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
          {siteConfig.journeySteps.map((item, idx) => {
            const isReached = idx <= activeIndex;
            const isCurrent = idx === activeIndex;
            return (
              <button
                key={item.step}
                type="button"
                onClick={() => setActiveIndex(idx)}
                style={{
                  borderColor: isCurrent ? item.accent : undefined,
                  backgroundColor: isCurrent ? item.tint : undefined,
                }}
                className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all duration-200 ${
                  isCurrent
                    ? "text-zinc-900 shadow-sm"
                    : isReached
                    ? "border-stone-300 bg-white text-zinc-800"
                    : "border-stone-200 bg-white/70 text-zinc-500 hover:text-zinc-800"
                }`}
              >
                <span
                  style={{ backgroundColor: item.accent }}
                  className="h-2 w-2 rounded-full"
                />
                <span>
                  {item.step}. {item.badge}
                </span>
              </button>
            );
          })}
        </div>

        {/* Scroll-Connected Vertical Spine & Alternating Cards */}
        <div className="relative mt-14 mx-auto max-w-5xl">
          {/* Static Background Spine */}
          <div
            aria-hidden="true"
            className="absolute left-5 top-4 bottom-4 w-1 rounded-full bg-stone-200 md:left-1/2 md:-translate-x-1/2"
          />

          {/* Live Scroll-Drawn 5-Color Spectrum Spine */}
          <motion.div
            aria-hidden="true"
            style={{ scaleY: smoothLine, transformOrigin: "50% 0%" }}
            className="absolute left-5 top-4 bottom-4 w-1 rounded-full bg-gradient-to-b from-[#EA580C] via-[#15803D] via-50% via-[#0284C7] via-75% to-[#D97706] md:left-1/2 md:-translate-x-1/2"
          />

          <div className="space-y-8 md:space-y-10">
            {siteConfig.journeySteps.map((item, idx) => {
              const isLeft = idx % 2 === 0;
              const isReached = idx <= activeIndex;
              const isCurrent = idx === activeIndex;

              return (
                <div
                  key={item.step}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => setActiveIndex(idx)}
                  className="relative grid grid-cols-1 items-center gap-4 pl-14 md:grid-cols-2 md:gap-12 md:pl-0"
                >
                  {/* Center / Rail Checkpoint Node */}
                  <motion.div
                    animate={{
                      scale: isCurrent ? 1.18 : isReached ? 1.04 : 0.96,
                    }}
                    transition={{ type: "spring", stiffness: 320, damping: 24 }}
                    style={{
                      backgroundColor: isReached ? item.accent : "#FFFFFF",
                      borderColor: item.accent,
                      color: isReached ? "#FFFFFF" : item.accent,
                    }}
                    className="absolute left-0.5 top-6 z-10 flex h-10 w-10 items-center justify-center rounded-full border-2 font-serif text-sm font-bold shadow-sm md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2"
                  >
                    {item.step}
                  </motion.div>

                  {/* Card Slot (alternating sides on desktop) */}
                  <div
                    className={`${
                      isLeft
                        ? "md:col-start-1 md:text-right"
                        : "md:col-start-2 md:text-left"
                    }`}
                  >
                    <motion.div
                      animate={{
                        y: isCurrent ? -2 : 0,
                      }}
                      transition={{ duration: 0.25 }}
                      style={{
                        borderColor: isCurrent ? item.accent : undefined,
                        backgroundColor: isCurrent ? item.tint : "#FFFFFF",
                      }}
                      className={`cursor-pointer rounded-2xl border p-6 transition-all duration-300 ${
                        isCurrent
                          ? "shadow-[0_10px_30px_-14px_rgba(24,24,27,0.18)]"
                          : "border-stone-200 hover:border-stone-300"
                      }`}
                    >
                      <div
                        className={`flex flex-wrap items-center gap-2 ${
                          isLeft ? "md:justify-end" : "md:justify-start"
                        }`}
                      >
                        <span
                          style={{
                            backgroundColor: item.tint,
                            color: item.accent,
                            borderColor: `${item.accent}40`,
                          }}
                          className="inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold"
                        >
                          <CheckCircle2 className="h-3 w-3" />
                          {item.badge}
                        </span>
                        <span className="text-xs font-medium text-zinc-500">
                          {item.subtitle}
                        </span>
                      </div>

                      <h3 className="mt-2.5 font-serif text-xl font-semibold text-zinc-900">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                        {item.description}
                      </p>
                    </motion.div>
                  </div>

                  {/* Opposite Spacer on Desktop */}
                  <div
                    aria-hidden="true"
                    className={`hidden md:block ${
                      isLeft ? "md:col-start-2" : "md:col-start-1 md:row-start-1"
                    }`}
                  />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
