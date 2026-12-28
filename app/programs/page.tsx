"use client";

import React, { Suspense, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Clock, Users, HeartHandshake } from "lucide-react";
import { programsData, type ProgramCategory } from "@/lib/mock-data";
import { PageHeader } from "@/components/PageHeader";

const categories: Array<"All" | ProgramCategory> = [
  "All",
  "Education",
  "Health & Hygiene",
  "Extracurricular",
  "Outreach Drives",
];

const categoryTheme: Record<
  ProgramCategory,
  { borderTop: string; pill: string; check: string }
> = {
  Education: {
    borderTop: "border-t-[#0284C7]",
    pill: "bg-sky-50 text-[#0369A1] border-sky-200",
    check: "text-[#0284C7]",
  },
  "Health & Hygiene": {
    borderTop: "border-t-[#15803D]",
    pill: "bg-emerald-50 text-[#15803D] border-emerald-200",
    check: "text-[#15803D]",
  },
  Extracurricular: {
    borderTop: "border-t-[#86198F]",
    pill: "bg-fuchsia-50 text-[#86198F] border-fuchsia-200",
    check: "text-[#86198F]",
  },
  "Outreach Drives": {
    borderTop: "border-t-[#EA580C]",
    pill: "bg-orange-50 text-[#C2410C] border-orange-200",
    check: "text-[#EA580C]",
  },
};

function ProgramsContent() {
  const searchParams = useSearchParams();
  const initialCategoryParam = searchParams.get("category");
  const initialCategory: "All" | ProgramCategory =
    initialCategoryParam &&
    categories.includes(initialCategoryParam as "All" | ProgramCategory)
      ? (initialCategoryParam as "All" | ProgramCategory)
      : "All";
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | ProgramCategory
  >(initialCategory);

  const filtered =
    selectedCategory === "All"
      ? programsData
      : programsData.filter((p) => p.category === selectedCategory);

  return (
    <div className="bg-[#EEF6FA]/55">
      <PageHeader
        eyebrow="Our Programs"
        title="Steady daily structure, holistic child development."
        description="Every initiative is designed to bridge academic gaps, safeguard health, and nurture curiosity—inside our Singasandra Home and across North Karnataka."
        tint="sky"
      >
        {/* Category Pill Toggle */}
        <div
          role="tablist"
          aria-label="Program category filter"
          className="inline-flex flex-wrap gap-2 rounded-2xl border border-stone-200 bg-white p-1.5"
        >
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(cat)}
                className={`relative rounded-xl px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                  active ? "text-[#FAF9F6]" : "text-zinc-600 hover:text-zinc-900"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="programs-category-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-xl bg-[#143D2B]"
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </button>
            );
          })}
        </div>
      </PageHeader>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedCategory}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.25 }}
            className="space-y-10"
          >
            {filtered.map((program, idx) => {
              const isReversed = idx % 2 === 1;
              const theme = categoryTheme[program.category];
              return (
                <article
                  key={program.id}
                  className={`grid grid-cols-1 items-center gap-8 rounded-2xl border border-stone-200 border-t-4 ${theme.borderTop} bg-white p-5 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-sm sm:p-8 lg:grid-cols-12 lg:gap-10`}
                >
                  <div
                    className={`lg:col-span-5 ${
                      isReversed ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-stone-200 bg-stone-100">
                      <Image
                        src={program.image}
                        alt={program.imageAlt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 42vw"
                        className="object-cover"
                      />
                    </div>
                  </div>

                  <div
                    className={`lg:col-span-7 space-y-4 ${
                      isReversed ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span
                        className={`rounded-full border px-3 py-1 text-xs font-semibold ${theme.pill}`}
                      >
                        {program.category}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs text-zinc-500">
                        <Clock className="h-3.5 w-3.5" />
                        {program.schedule}
                      </span>
                    </div>

                    <h2 className="font-serif text-2xl font-semibold text-zinc-900 sm:text-3xl">
                      {program.title}
                    </h2>

                    <p className="text-sm leading-relaxed text-zinc-600 sm:text-base">
                      {program.fullDescription}
                    </p>

                    <ul className="space-y-2 pt-1">
                      {program.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-zinc-700"
                        >
                          <Check
                            className={`mt-0.5 h-4 w-4 shrink-0 ${theme.check}`}
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap items-center justify-between gap-4 border-t border-stone-100 pt-4">
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-600">
                        <Users className="h-4 w-4 text-[#143D2B]" />
                        {program.beneficiaries}
                      </span>
                      <Link
                        href="/donate"
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#D97706] hover:text-[#B45309]"
                      >
                        <HeartHandshake className="h-4 w-4" />
                        <span>Support this program</span>
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </motion.div>
        </AnimatePresence>
      </section>

      {/* Daily Habits & Field Moments Strip */}
      <section className="border-t border-amber-200/70 bg-[#FEF7EA] py-14 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#C2410C]">
              Every Day Inside Mathrubhoomi
            </p>
            <h2 className="mt-1.5 font-serif text-2xl font-semibold text-zinc-900 sm:text-3xl">
              Daily hygiene, brotherhood &amp; family outreach in action
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: "Soap Handwash Habits",
                tag: "Health & Hygiene",
                desc: "Supervised handwashing before meals and after play.",
                image: "/images/real-handwash-hygiene.jpg",
                border: "border-t-[#15803D]",
              },
              {
                title: "Personal Grooming Circle",
                tag: "Weekly Care",
                desc: "Older boys helping younger brothers keep tidy & healthy.",
                image: "/images/real-nail-hygiene.jpg",
                border: "border-t-[#0284C7]",
              },
              {
                title: "Raksha Bandhan Unity",
                tag: "Home Life",
                desc: "Growing together with emotional warmth and brotherhood.",
                image: "/images/real-rakhi-unity.jpg",
                border: "border-t-[#86198F]",
              },
              {
                title: "Bengaluru Field Visits",
                tag: "Community Outreach",
                desc: "Direct home visits assessing and supporting vulnerable families.",
                image: "/images/real-home-visit.jpg",
                border: "border-t-[#EA580C]",
              },
            ].map((item) => (
              <div
                key={item.title}
                className={`overflow-hidden rounded-2xl border border-stone-200 border-t-4 ${item.border} bg-white`}
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 25vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-4">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#143D2B]">
                    {item.tag}
                  </span>
                  <h3 className="mt-1 font-serif text-lg font-semibold text-zinc-900">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-zinc-600">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default function ProgramsPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-20 text-sm text-zinc-500">
          Loading programs...
        </div>
      }
    >
      <ProgramsContent />
    </Suspense>
  );
}
