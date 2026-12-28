"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { postsData, type PostCategory } from "@/lib/mock-data";
import { PageHeader } from "@/components/PageHeader";

const categories: Array<"All" | PostCategory> = [
  "All",
  "Home Life",
  "Education",
  "Outreach",
  "Health",
];

export default function UpdatesPage() {
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | PostCategory
  >("All");

  const publishedPosts = postsData.filter((p) => p.status === "published");
  const filtered =
    selectedCategory === "All"
      ? publishedPosts
      : publishedPosts.filter((p) => p.category === selectedCategory);

  return (
    <div className="bg-[#F8F1FA]/60">
      <PageHeader
        eyebrow="Updates & Stories"
        title="Field notes from Bengaluru and Kudligi."
        description="Stories of daily learning, health milestones, and seasonal community outreach across Karnataka."
        tint="lavender"
      >
        <div
          role="tablist"
          aria-label="Updates category filter"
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
                  active
                    ? "text-[#FAF9F6]"
                    : "text-zinc-600 hover:text-zinc-900"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="updates-category-pill"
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
            className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3"
          >
            {filtered.map((post) => (
              <Link
                key={post.id}
                href={`/updates/${post.slug}`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-stone-300"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-stone-100 bg-stone-100">
                  <Image
                    src={post.coverImage}
                    alt={post.coverAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center justify-between text-xs text-zinc-500">
                      <span className="font-semibold text-[#143D2B]">
                        {post.category}
                      </span>
                      <span>{post.readTime}</span>
                    </div>
                    <h2 className="mt-3 font-serif text-xl font-semibold leading-snug text-zinc-900 group-hover:text-[#143D2B] transition-colors">
                      {post.title}
                    </h2>
                    <p className="mt-2.5 text-sm leading-relaxed text-zinc-600">
                      {post.excerpt}
                    </p>
                  </div>
                  <div className="mt-5 flex items-center justify-between border-t border-stone-100 pt-4 text-xs text-zinc-500">
                    <span>{post.author}</span>
                    <span className="inline-flex items-center gap-1 font-semibold text-[#143D2B]">
                      Read story <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </motion.div>
        </AnimatePresence>
      </section>
    </div>
  );
}
