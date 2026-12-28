import React from "react";
import { AnimatedHeadline, OnLoadReveal } from "@/components/TextAnimations";

export type HeaderTint = "amber" | "mint" | "sky" | "lavender" | "terracotta";

const tintGradients: Record<HeaderTint, string> = {
  amber: "bg-gradient-to-b from-[#FAF9F6] via-[#FFFDF8] to-[#FEF6EA]",
  mint: "bg-gradient-to-b from-[#FAF9F6] via-[#F6FCF8] to-[#EFFAF3]",
  sky: "bg-gradient-to-b from-[#FAF9F6] via-[#F5FAFD] to-[#EEF6FA]",
  lavender: "bg-gradient-to-b from-[#FAF9F6] via-[#FCF8FE] to-[#F8F1FA]",
  terracotta: "bg-gradient-to-b from-[#FAF9F6] via-[#FFF9F6] to-[#FDF4EE]",
};

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description: string;
  align?: "left" | "center";
  tint?: HeaderTint;
  children?: React.ReactNode;
}

export function PageHeader({
  eyebrow,
  title,
  description,
  align = "left",
  tint = "amber",
  children,
}: PageHeaderProps) {
  const isCenter = align === "center";
  return (
    <section
      className={`relative pt-10 pb-11 sm:pt-16 sm:pb-14 ${tintGradients[tint]}`}
    >
      <div
        className={`mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 ${
          isCenter ? "text-center" : ""
        }`}
      >
        <OnLoadReveal delay={0.04}>
          <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#143D2B]">
            <span className="h-2 w-2 rounded-full bg-[#D97706]" />
            {eyebrow}
          </p>
        </OnLoadReveal>
        <AnimatedHeadline
          text={title}
          as="h1"
          className={`mt-3 font-serif text-3xl font-semibold tracking-tight text-zinc-900 sm:text-5xl ${
            isCenter ? "mx-auto max-w-3xl" : "max-w-3xl"
          }`}
        />
        <OnLoadReveal delay={0.22}>
          <p
            className={`mt-4 text-base leading-relaxed text-zinc-600 sm:text-lg ${
              isCenter ? "mx-auto max-w-2xl" : "max-w-2xl"
            }`}
          >
            {description}
          </p>
        </OnLoadReveal>
        {children && (
          <OnLoadReveal delay={0.3} className="mt-6">
            {children}
          </OnLoadReveal>
        )}
      </div>

      {/* Subtle 5-Color Logo Spectrum Bottom Rule */}
      <div className="absolute inset-x-0 bottom-0 grid h-[3px] grid-cols-5 opacity-85">
        <span className="bg-[#EA580C]" />
        <span className="bg-[#D97706]" />
        <span className="bg-[#15803D]" />
        <span className="bg-[#0284C7]" />
        <span className="bg-[#86198F]" />
      </div>
    </section>
  );
}
