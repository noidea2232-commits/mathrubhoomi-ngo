"use client";

import React, { useEffect, useState, useCallback } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  FolderOpen,
  Images,
  Maximize2,
  X,
} from "lucide-react";
import {
  albumsData,
  galleryImagesData,
  type Album,
  type GalleryImage,
} from "@/lib/mock-data";
import { PageHeader } from "@/components/PageHeader";

const yearFilters = ["All", "2025-26", "2024-25", "2023-24"];

export default function GalleryPage() {
  const [selectedYear, setSelectedYear] = useState<string>("All");
  const [activeAlbum, setActiveAlbum] = useState<Album | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visibleAlbums =
    selectedYear === "All"
      ? albumsData
      : albumsData.filter((a) => a.year === selectedYear);

  const albumPhotos: GalleryImage[] = activeAlbum
    ? galleryImagesData.filter((img) => img.albumId === activeAlbum.id)
    : [];

  const handleNext = useCallback(() => {
    if (lightboxIndex === null || albumPhotos.length === 0) return;
    setLightboxIndex((prev) =>
      prev === null ? 0 : (prev + 1) % albumPhotos.length
    );
  }, [lightboxIndex, albumPhotos.length]);

  const handlePrev = useCallback(() => {
    if (lightboxIndex === null || albumPhotos.length === 0) return;
    setLightboxIndex((prev) =>
      prev === null
        ? 0
        : (prev - 1 + albumPhotos.length) % albumPhotos.length
    );
  }, [lightboxIndex, albumPhotos.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowRight") handleNext();
      if (e.key === "ArrowLeft") handlePrev();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [lightboxIndex, handleNext, handlePrev]);

  return (
    <div className="bg-[#FDF4EE]/60">
      <PageHeader
        eyebrow="Photo Gallery"
        title="Moments from our homes and outreach drives."
        description="Browse year-wise and event-wise albums from Singasandra Boys' Home and North Karnataka school kit distributions."
        tint="terracotta"
      >
        {!activeAlbum && (
          <div
            role="tablist"
            aria-label="Gallery academic year filter"
            className="inline-flex flex-wrap gap-2 rounded-2xl border border-stone-200 bg-white p-1.5"
          >
            {yearFilters.map((year) => {
              const active = selectedYear === year;
              return (
                <button
                  key={year}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedYear(year)}
                  className={`relative rounded-xl px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                    active
                      ? "text-[#FAF9F6]"
                      : "text-zinc-600 hover:text-zinc-900"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="gallery-year-pill"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 32,
                      }}
                      className="absolute inset-0 rounded-xl bg-[#143D2B]"
                    />
                  )}
                  <span className="relative z-10">
                    {year === "All" ? "All Years" : `FY ${year}`}
                  </span>
                </button>
              );
            })}
          </div>
        )}
      </PageHeader>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        {!activeAlbum ? (
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedYear}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.25 }}
              className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
            >
              {visibleAlbums.map((album, idx) => {
                const count = galleryImagesData.filter(
                  (img) => img.albumId === album.id
                ).length;
                const albumBorders = [
                  "border-t-[#EA580C]",
                  "border-t-[#0284C7]",
                  "border-t-[#15803D]",
                  "border-t-[#86198F]",
                  "border-t-[#D97706]",
                ];
                return (
                  <button
                    key={album.id}
                    type="button"
                    onClick={() => {
                      setActiveAlbum(album);
                      setLightboxIndex(null);
                    }}
                    className={`group text-left flex flex-col overflow-hidden rounded-2xl border border-stone-200 border-t-4 ${
                      albumBorders[idx % albumBorders.length]
                    } bg-white transition-all duration-200 hover:-translate-y-1 hover:border-stone-300`}
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-stone-100 bg-stone-100">
                      <Image
                        src={album.coverImage}
                        alt={album.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                      <span className="absolute top-3 left-3 rounded-full bg-[#FAF9F6]/95 px-3 py-1 text-xs font-semibold text-[#143D2B] border border-stone-200">
                        FY {album.year}
                      </span>
                      <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-zinc-900/80 px-2.5 py-1 text-xs font-medium text-white">
                        <Images className="h-3.5 w-3.5" />
                        {count} photos
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-6">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-[#D97706]">
                          {album.eventType}
                        </p>
                        <h2 className="mt-1.5 font-serif text-xl font-semibold text-zinc-900 group-hover:text-[#143D2B] transition-colors">
                          {album.title}
                        </h2>
                        <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                          {album.description}
                        </p>
                      </div>
                      <div className="mt-5 inline-flex items-center gap-1.5 border-t border-stone-100 pt-4 text-xs font-semibold text-[#143D2B]">
                        <FolderOpen className="h-4 w-4" />
                        <span>Open album</span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </motion.div>
          </AnimatePresence>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
          >
            {/* Album Header & Back Button */}
            <div className="flex flex-col justify-between gap-4 border-b border-stone-200 pb-6 sm:flex-row sm:items-center">
              <div>
                <button
                  type="button"
                  onClick={() => {
                    setActiveAlbum(null);
                    setLightboxIndex(null);
                  }}
                  className="inline-flex items-center gap-2 rounded-full border border-stone-300 bg-white px-4 py-1.5 text-xs font-semibold text-zinc-800 transition-colors hover:border-[#143D2B] hover:text-[#143D2B]"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  <span>All Albums</span>
                </button>
                <h2 className="mt-4 font-serif text-2xl font-semibold text-zinc-900 sm:text-3xl">
                  {activeAlbum.title}
                </h2>
                <p className="mt-1 text-sm text-zinc-600">
                  {activeAlbum.description} · Click any photo to expand.
                </p>
              </div>
              <span className="self-start rounded-full border border-stone-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#143D2B]">
                FY {activeAlbum.year} · {albumPhotos.length} Photos
              </span>
            </div>

            {/* Responsive Photo Grid */}
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {albumPhotos.map((photo, idx) => (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  className="group overflow-hidden rounded-2xl border border-stone-200 bg-white text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-stone-300"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-stone-100">
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                    <span className="absolute right-3 bottom-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-zinc-900/75 text-white opacity-0 transition-opacity group-hover:opacity-100">
                      <Maximize2 className="h-4 w-4" />
                    </span>
                  </div>
                  <div className="p-4">
                    <p className="text-sm font-medium text-zinc-800">
                      {photo.caption}
                    </p>
                    <p className="mt-1 text-xs text-zinc-500">{photo.date}</p>
                  </div>
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </section>

      {/* Full-Screen Keyboard Lightbox */}
      <AnimatePresence>
        {lightboxIndex !== null && albumPhotos[lightboxIndex] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-modal="true"
            aria-label="Photo lightbox"
            className="fixed inset-0 z-50 flex flex-col justify-between bg-zinc-950/95 p-4 text-white sm:p-8"
          >
            {/* Lightbox Top Bar */}
            <div className="flex items-center justify-between">
              <div className="text-xs sm:text-sm text-stone-300">
                <span className="font-semibold text-white">
                  {activeAlbum?.title}
                </span>{" "}
                · {lightboxIndex + 1} of {albumPhotos.length}
              </div>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close lightbox"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition-colors hover:bg-white/20"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Lightbox Stage */}
            <div className="relative mx-auto my-4 flex w-full max-w-5xl flex-1 items-center justify-center">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous photo"
                className="absolute left-0 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-zinc-900/80 text-white transition-colors hover:bg-zinc-800 sm:-left-4"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <motion.div
                key={albumPhotos[lightboxIndex].id}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.2 }}
                className="relative h-[60vh] w-full max-w-4xl overflow-hidden rounded-2xl border border-white/10 bg-zinc-900"
              >
                <Image
                  src={albumPhotos[lightboxIndex].src}
                  alt={albumPhotos[lightboxIndex].alt}
                  fill
                  sizes="90vw"
                  className="object-contain"
                />
              </motion.div>

              <button
                type="button"
                onClick={handleNext}
                aria-label="Next photo"
                className="absolute right-0 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-zinc-900/80 text-white transition-colors hover:bg-zinc-800 sm:-right-4"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            {/* Caption */}
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-sm font-medium text-stone-100 sm:text-base">
                {albumPhotos[lightboxIndex].caption}
              </p>
              <p className="mt-1 text-xs text-stone-400">
                {albumPhotos[lightboxIndex].date} · Use ← / → arrow keys or Esc
                to close
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
