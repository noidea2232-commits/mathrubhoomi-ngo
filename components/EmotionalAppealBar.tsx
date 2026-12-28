"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Heart, Sparkles } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

export function EmotionalAppealBar() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % siteConfig.emotionalAppeals.length);
    }, 4800);
    return () => clearInterval(timer);
  }, []);

  const current = siteConfig.emotionalAppeals[index];

  return (
    <div className="relative overflow-hidden rounded-2xl border border-amber-300/80 bg-gradient-to-r from-[#FFF7E6] via-[#FFFDF9] to-[#FEF0E6] p-3.5 sm:px-5 sm:py-3.5 shadow-[0_6px_22px_-12px_rgba(217,119,6,0.35)]">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3 sm:items-center">
          {/* Blinking / Pulsing Emotional Heart Beacon */}
          <div className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#EA580C]/10 text-[#EA580C]">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#D97706]/35" />
            <Heart className="relative h-4 w-4 fill-[#EA580C] text-[#EA580C]" />
          </div>

          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <motion.span
                animate={{ opacity: [1, 0.45, 1] }}
                transition={{
                  duration: 1.6,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="inline-flex items-center gap-1 rounded-full bg-[#EA580C] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white"
              >
                <Sparkles className="h-2.5 w-2.5" />
                {current.badge}
              </motion.span>
              <div className="flex items-center gap-1">
                {siteConfig.emotionalAppeals.map((appeal, i) => (
                  <button
                    key={appeal.badge}
                    type="button"
                    aria-label={`Show appeal ${i + 1}`}
                    onClick={() => setIndex(i)}
                    className={`h-1.5 rounded-full transition-all ${
                      i === index
                        ? "w-4 bg-[#D97706]"
                        : "w-1.5 bg-amber-300/80 hover:bg-amber-400"
                    }`}
                  />
                ))}
              </div>
            </div>

            <div className="mt-1 min-h-[2.2rem] sm:min-h-[1.5rem] flex items-center">
              <AnimatePresence mode="wait">
                <motion.p
                  key={current.tagline}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.28 }}
                  className="text-xs font-medium text-zinc-800 sm:text-sm"
                >
                  {current.tagline}
                </motion.p>
              </AnimatePresence>
            </div>
          </div>
        </div>

        <Link
          href={current.href}
          className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-full bg-[#143D2B] px-4 py-2 text-xs font-semibold text-white transition-all hover:bg-[#0F2E20] hover:scale-[1.02]"
        >
          <span>{current.ctaLabel}</span>
          <ArrowRight className="h-3.5 w-3.5 text-amber-300" />
        </Link>
      </div>
    </div>
  );
}
