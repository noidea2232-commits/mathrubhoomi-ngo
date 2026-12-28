"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

interface AnimatedHeadlineProps {
  text: string;
  highlightWords?: string[];
  className?: string;
  as?: "h1" | "h2";
}

export function AnimatedHeadline({
  text,
  highlightWords = [],
  className = "",
  as = "h1",
}: AnimatedHeadlineProps) {
  const words = text.split(" ");
  const Tag = as === "h1" ? motion.h1 : motion.h2;

  return (
    <Tag
      initial="hidden"
      animate="visible"
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: 0.055,
            delayChildren: 0.04,
          },
        },
      }}
      className={className}
    >
      {words.map((word, idx) => {
        const clean = word.replace(/[.,!?]/g, "").toLowerCase();
        const isHighlighted = highlightWords.some(
          (hw) => hw.toLowerCase() === clean
        );
        return (
          <span
            key={`${word}-${idx}`}
            className="inline-block overflow-hidden align-bottom mr-[0.26em] pb-[0.04em]"
          >
            <motion.span
              variants={{
                hidden: { y: "105%", opacity: 0 },
                visible: {
                  y: "0%",
                  opacity: 1,
                  transition: {
                    duration: 0.52,
                    ease: [0.22, 1, 0.36, 1],
                  },
                },
              }}
              className={`inline-block ${
                isHighlighted ? "text-[#143D2B] underline decoration-[#D97706]/70 decoration-[3px] underline-offset-[6px]" : ""
              }`}
            >
              {word}
            </motion.span>
          </span>
        );
      })}
    </Tag>
  );
}

export function OnLoadReveal({
  children,
  delay = 0.25,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

const rotatingPillars = [
  { text: "Better Education", color: "text-[#0284C7] bg-sky-50 border-sky-200" },
  { text: "Better Care", color: "text-[#15803D] bg-emerald-50 border-emerald-200" },
  { text: "Better Future", color: "text-[#EA580C] bg-orange-50 border-orange-200" },
];

export function RotatingPillarTag() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % rotatingPillars.length);
    }, 2600);
    return () => clearInterval(timer);
  }, []);

  const current = rotatingPillars[index];

  return (
    <div className="inline-flex items-center gap-2 text-xs font-semibold">
      <span className="text-zinc-500 uppercase tracking-wider text-[11px]">
        Our Promise:
      </span>
      <div className="relative h-7 min-w-[140px] overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.span
            key={current.text}
            initial={{ y: 14, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -14, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className={`inline-flex items-center rounded-full border px-3 py-0.5 text-xs font-semibold ${current.color}`}
          >
            {current.text}
          </motion.span>
        </AnimatePresence>
      </div>
    </div>
  );
}
