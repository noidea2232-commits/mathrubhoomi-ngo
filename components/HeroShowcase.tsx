"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  HeartHandshake,
  Images,
  Sparkles,
} from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { EmotionalAppealBar } from "@/components/EmotionalAppealBar";

export function HeroShowcase() {
  const slides = siteConfig.heroSlides;
  const glimpses = siteConfig.glimpsesStrip;
  const [activeSlide, setActiveSlide] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [paused, slides.length]);

  const current = slides[activeSlide];

  const handlePrev = () => {
    setActiveSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const handleNext = () => {
    setActiveSlide((prev) => (prev + 1) % slides.length);
  };

  return (
    <section
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="bg-[#FAF9F6] pb-6 pt-3 sm:pt-4"
    >
      {/* Emotional Blinking Donation Ribbon */}
      <div className="mx-auto max-w-7xl px-4 pb-3 sm:px-6 lg:px-8">
        <EmotionalAppealBar />
      </div>

      {/* Main Full-Background Story Stage */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-stone-200 bg-zinc-900 min-h-[480px] sm:min-h-[540px] lg:min-h-[580px] flex flex-col justify-between">
          {/* Background Photo Crossfade */}
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0.3, scale: 1.04 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0.25 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0"
            >
              <Image
                src={current.image}
                alt={current.imageAlt}
                fill
                priority
                sizes="(max-width: 1280px) 100vw, 1280px"
                className="object-cover object-center"
              />
              {/* Directional Scrim for Crisp Typography Over Real Photography */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-r from-zinc-950/90 via-zinc-950/65 to-zinc-950/30 sm:via-zinc-950/55"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-zinc-950/85 via-transparent to-zinc-950/25"
              />
            </motion.div>
          </AnimatePresence>

          {/* Top Bar Inside Hero Frame */}
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 px-5 pt-5 sm:px-10 sm:pt-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-zinc-950/55 px-3.5 py-1.5 text-xs font-semibold text-white backdrop-blur-md">
              <span className="flex items-center gap-1">
                <span className="h-2 w-2 rounded-full bg-[#EA580C]" />
                <span className="h-2 w-2 rounded-full bg-[#D97706]" />
                <span className="h-2 w-2 rounded-full bg-[#15803D]" />
                <span className="h-2 w-2 rounded-full bg-[#0284C7]" />
                <span className="h-2 w-2 rounded-full bg-[#86198F]" />
              </span>
              <span>{siteConfig.hero.eyebrow}</span>
            </div>

            {/* Slide Prev / Next Arrows */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous highlight"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-zinc-950/50 text-white backdrop-blur-sm transition-colors hover:bg-white hover:text-zinc-900"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next highlight"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-zinc-950/50 text-white backdrop-blur-sm transition-colors hover:bg-white hover:text-zinc-900"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Flowing Per-Photo Story Text & Dual CTAs */}
          <div className="relative z-10 px-5 py-8 sm:px-10 sm:py-10 lg:py-12">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="max-w-2xl space-y-4 sm:space-y-5"
              >
                <span
                  style={{ backgroundColor: current.accentColor }}
                  className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-white shadow-sm"
                >
                  <Sparkles className="h-3 w-3" />
                  {current.tag}
                </span>

                <h1 className="font-serif text-3xl font-semibold tracking-tight text-white sm:text-5xl lg:text-[3.35rem] lg:leading-[1.08]">
                  {current.headline}
                </h1>

                <p className="max-w-xl text-sm leading-relaxed text-stone-100/95 sm:text-lg">
                  {current.subtext}
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <Link
                    href={current.ctaHref}
                    className="inline-flex items-center gap-2 rounded-full bg-[#D97706] px-6 py-3 text-sm font-semibold text-white shadow-md transition-all hover:-translate-y-0.5 hover:bg-[#B45309]"
                  >
                    <HeartHandshake className="h-4 w-4" />
                    <span>{current.ctaLabel}</span>
                  </Link>
                  <Link
                    href="/about"
                    className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/15 px-5 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white hover:text-zinc-900"
                  >
                    <span>See Our Impact</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Slide Indicator Dots + Quick Donation Tags */}
            <div className="mt-7 flex flex-col gap-3 border-t border-white/15 pt-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-2">
                {slides.map((slide, idx) => {
                  const isActive = idx === activeSlide;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      onClick={() => setActiveSlide(idx)}
                      aria-label={`View ${slide.glimpseTitle}`}
                      className={`h-2 rounded-full transition-all duration-300 ${
                        isActive
                          ? "w-8 bg-[#D97706]"
                          : "w-2.5 bg-white/45 hover:bg-white/75"
                      }`}
                    />
                  );
                })}
                <span className="ml-2 text-xs font-medium text-stone-200">
                  {activeSlide + 1} / {slides.length} · {current.glimpseTitle}
                </span>
              </div>

              <div className="flex flex-wrap gap-2">
                <Link
                  href="/donate?tier=stationery-craft"
                  className="rounded-full border border-white/25 bg-zinc-950/50 px-3 py-1 text-[11px] font-semibold text-amber-200 backdrop-blur-sm transition-colors hover:bg-[#D97706] hover:text-white"
                >
                  ₹2,000 · Books/Yr
                </Link>
                <Link
                  href="/donate?tier=school-year"
                  className="rounded-full border border-white/25 bg-zinc-950/50 px-3 py-1 text-[11px] font-semibold text-emerald-200 backdrop-blur-sm transition-colors hover:bg-[#15803D] hover:text-white"
                >
                  ₹8,000 · School/Yr
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive "Glimpses of Home Life" Thumbnail Strip */}
        <div className="mt-4 rounded-2xl border border-stone-200 bg-white p-3.5 sm:p-4">
          <div className="mb-3 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-[#FEF7EA] text-[#D97706]">
                <Images className="h-4 w-4" />
              </span>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-zinc-900">
                  Glimpses of Mathrubhoomi
                </p>
                <p className="text-[11px] text-zinc-500">
                  Tap any moment to preview the story or explore our homes
                </p>
              </div>
            </div>
            <Link
              href="/gallery"
              className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-[#143D2B] hover:underline"
            >
              <span>Full Gallery</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="flex gap-3 overflow-x-auto pb-1 snap-x snap-mandatory [scrollbar-width:thin]">
            {glimpses.map((item) => {
              const hasSlide = typeof item.slideIndex === "number";
              const isSelectedSlide =
                hasSlide && item.slideIndex === activeSlide;

              const cardContent = (
                <div
                  style={{
                    borderColor: isSelectedSlide ? item.badgeColor : undefined,
                  }}
                  className={`group flex w-[178px] shrink-0 snap-start items-center gap-2.5 rounded-xl border p-2 text-left transition-all duration-200 sm:w-[196px] ${
                    isSelectedSlide
                      ? "bg-[#FEF7EA] shadow-xs ring-1 ring-[#D97706]/40"
                      : "border-stone-200 bg-[#FAF9F6] hover:border-stone-300 hover:bg-white"
                  }`}
                >
                  <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg border border-stone-200">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="48px"
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-xs font-semibold text-zinc-900">
                      {item.title}
                    </p>
                    <p className="truncate text-[11px] text-zinc-500">
                      {item.subtitle}
                    </p>
                  </div>
                </div>
              );

              if (hasSlide) {
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveSlide(item.slideIndex!)}
                    className="focus:outline-none"
                  >
                    {cardContent}
                  </button>
                );
              }

              return (
                <Link key={item.id} href={item.href ?? "/gallery"}>
                  {cardContent}
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
