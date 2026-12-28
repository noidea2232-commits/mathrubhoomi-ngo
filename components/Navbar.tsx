"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
} from "framer-motion";
import {
  ArrowUpRight,
  HeartHandshake,
  Mail,
  MapPin,
  Menu,
  Phone,
  X,
} from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { InstagramIcon, socialIconMap } from "@/components/SocialIcons";

const socialHoverColors: Record<string, string> = {
  instagram: "hover:bg-[#EA580C] hover:text-white hover:border-[#EA580C]",
  facebook: "hover:bg-[#0284C7] hover:text-white hover:border-[#0284C7]",
  youtube: "hover:bg-[#DC2626] hover:text-white hover:border-[#DC2626]",
  linkedin: "hover:bg-[#6D28D9] hover:text-white hover:border-[#6D28D9]",
};

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDrawerOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [drawerOpen]);

  if (pathname?.startsWith("/admin")) {
    return null;
  }

  return (
    <>
      {/* Top Utility Bar: Gmail ID, Contact & Social Media CTAs (smoothly collapses on scroll) */}
      <div
        className={`relative z-40 overflow-hidden bg-[#143D2B] text-[#FAF9F6] transition-all duration-300 ${
          scrolled ? "max-h-0 opacity-0" : "max-h-24 opacity-100"
        }`}
      >
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2 text-xs sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <a
              href={`mailto:${siteConfig.contact.primaryEmail}`}
              className="inline-flex items-center gap-1.5 text-stone-100 transition-colors hover:text-amber-300"
            >
              <Mail className="h-3.5 w-3.5 text-amber-300" />
              <span>{siteConfig.contact.primaryEmail}</span>
            </a>
            <a
              href={`tel:${siteConfig.contact.primaryPhone.replace(/[^+\d]/g, "")}`}
              className="inline-flex items-center gap-1.5 text-stone-100 transition-colors hover:text-amber-300"
            >
              <Phone className="h-3.5 w-3.5 text-emerald-300" />
              <span>{siteConfig.contact.primaryPhone}</span>
            </a>
            <span className="hidden md:inline-flex items-center gap-1.5 text-stone-300">
              <MapPin className="h-3.5 w-3.5 text-sky-300" />
              <span>Singasandra, Bengaluru · Kudligi, Bellary</span>
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span className="hidden sm:inline text-[11px] font-medium text-stone-300 mr-1">
              Follow us:
            </span>
            {siteConfig.contact.socials.map((social) => {
              const Icon = socialIconMap[social.id] ?? InstagramIcon;
              return (
                <a
                  key={social.id}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${social.label} (placeholder)`}
                  title={`${social.label} (placeholder link)`}
                  className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-white/20 bg-white/10 text-stone-100 transition-all duration-200 hover:scale-110 hover:bg-amber-500 hover:border-amber-400 hover:text-zinc-950"
                >
                  <Icon className="h-3 w-3" />
                </a>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Sticky Header with Smooth Scroll Morph & 5-Color Logo Scroll Progress */}
      <header
        className={`sticky top-0 z-40 w-full transition-all duration-300 ${
          scrolled
            ? "bg-white/95 backdrop-blur-md border-b border-stone-200 shadow-[0_6px_24px_-12px_rgba(20,61,43,0.18)]"
            : "bg-[#FAF9F6]/90 backdrop-blur-md border-b border-stone-200/70"
        }`}
      >
        <div
          className={`mx-auto flex max-w-7xl items-center justify-between px-4 transition-all duration-300 sm:px-6 lg:px-8 ${
            scrolled ? "h-16" : "h-20"
          }`}
        >
          {/* Logo Left */}
          <Link
            href="/"
            className="flex items-center gap-3 group focus:outline-none"
          >
            <div
              className={`relative overflow-hidden rounded-xl border border-stone-200 bg-white p-0.5 transition-all duration-300 group-hover:scale-[1.03] ${
                scrolled ? "h-10 w-10" : "h-12 w-12"
              }`}
            >
              <Image
                src={siteConfig.organization.logoPath}
                alt={`${siteConfig.organization.shortName} Logo`}
                fill
                sizes="48px"
                className="object-contain"
                priority
              />
            </div>
            <div className="flex flex-col">
              <span
                className={`font-serif font-semibold tracking-tight text-zinc-900 leading-tight transition-all duration-300 ${
                  scrolled ? "text-base sm:text-lg" : "text-lg sm:text-xl"
                }`}
              >
                {siteConfig.organization.shortName}
              </span>
              <span className="text-[11px] font-medium tracking-wide text-[#143D2B]">
                Reg. No. {siteConfig.organization.registrationNumber}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-1.5"
          >
            {siteConfig.navigation.map((item) => {
              const isActive =
                pathname === item.href ||
                (item.href !== "/" && pathname?.startsWith(item.href));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? "text-[#143D2B]"
                      : "text-zinc-600 hover:bg-stone-100/80 hover:text-zinc-900"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                      className="absolute inset-0 rounded-full bg-[#143D2B]/10 border border-[#143D2B]/20"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Right Actions: Social Pills (on scroll) + Donate CTA */}
          <div className="flex items-center gap-2.5">
            {scrolled && (
              <div className="hidden xl:flex items-center gap-1.5 mr-1">
                {siteConfig.contact.socials.slice(0, 3).map((social) => {
                  const Icon = socialIconMap[social.id] ?? InstagramIcon;
                  return (
                    <a
                      key={social.id}
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={social.label}
                      className={`inline-flex h-8 w-8 items-center justify-center rounded-full border border-stone-200 bg-[#FAF9F6] text-zinc-600 transition-colors ${
                        socialHoverColors[social.id] ?? ""
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5" />
                    </a>
                  );
                })}
              </div>
            )}

            <Link
              href="/donate"
              className="hidden sm:inline-flex items-center gap-2 rounded-full bg-[#D97706] px-5 py-2.5 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#B45309] shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D97706]"
            >
              <HeartHandshake className="h-4 w-4" aria-hidden="true" />
              <span>Donate</span>
            </Link>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={drawerOpen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-stone-200 bg-white text-zinc-800 transition-colors hover:bg-stone-100 lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* 5-Color Logo Spectrum Scroll Progress Line */}
        <motion.div
          style={{ scaleX: smoothProgress, transformOrigin: "0% 50%" }}
          aria-hidden="true"
          className="h-[3px] w-full bg-gradient-to-r from-[#EA580C] via-[#D97706] via-40% via-[#15803D] via-60% via-[#0284C7] to-[#86198F]"
        />
      </header>

      {/* Mobile Slide-Over Navigation Drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setDrawerOpen(false)}
              className="fixed inset-0 bg-zinc-900/40 backdrop-blur-[2px]"
            />
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 340, damping: 34 }}
              aria-label="Mobile navigation"
              className="fixed inset-y-0 right-0 flex w-full max-w-xs flex-col border-l border-stone-200 bg-[#FAF9F6] p-6"
            >
              <div className="flex items-center justify-between border-b border-stone-200 pb-4">
                <div className="flex items-center gap-2.5">
                  <div className="relative h-9 w-9 overflow-hidden rounded-lg border border-stone-200 bg-white">
                    <Image
                      src={siteConfig.organization.logoPath}
                      alt={siteConfig.organization.shortName}
                      fill
                      sizes="36px"
                      className="object-contain"
                    />
                  </div>
                  <span className="font-serif text-base font-semibold text-zinc-900">
                    {siteConfig.organization.shortName}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Close navigation menu"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-stone-200 bg-white text-zinc-700 hover:bg-stone-100"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <nav className="mt-5 flex flex-1 flex-col gap-1.5 overflow-y-auto">
                {siteConfig.navigation.map((item) => {
                  const isActive =
                    pathname === item.href ||
                    (item.href !== "/" && pathname?.startsWith(item.href));
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setDrawerOpen(false)}
                      className={`flex items-center justify-between rounded-xl px-4 py-3 text-base font-medium transition-colors ${
                        isActive
                          ? "bg-[#143D2B] text-[#FAF9F6]"
                          : "text-zinc-700 hover:bg-stone-200/60 hover:text-zinc-900"
                      }`}
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight className="h-4 w-4 opacity-60" />
                    </Link>
                  );
                })}
              </nav>

              <div className="border-t border-stone-200 pt-4 space-y-4">
                <div className="space-y-1.5 text-xs text-zinc-600">
                  <a
                    href={`mailto:${siteConfig.contact.primaryEmail}`}
                    className="flex items-center gap-2 hover:text-[#143D2B]"
                  >
                    <Mail className="h-3.5 w-3.5 text-[#EA580C]" />
                    <span>{siteConfig.contact.primaryEmail}</span>
                  </a>
                  <a
                    href={`tel:${siteConfig.contact.primaryPhone.replace(/[^+\d]/g, "")}`}
                    className="flex items-center gap-2 hover:text-[#143D2B]"
                  >
                    <Phone className="h-3.5 w-3.5 text-[#15803D]" />
                    <span>{siteConfig.contact.primaryPhone}</span>
                  </a>
                </div>

                <div className="flex items-center gap-2">
                  {siteConfig.contact.socials.map((social) => {
                    const Icon = socialIconMap[social.id] ?? InstagramIcon;
                    return (
                      <a
                        key={social.id}
                        href={social.href}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={social.label}
                        className={`inline-flex h-8 w-8 items-center justify-center rounded-full border border-stone-300 bg-white text-zinc-700 transition-colors ${
                          socialHoverColors[social.id] ?? ""
                        }`}
                      >
                        <Icon className="h-3.5 w-3.5" />
                      </a>
                    );
                  })}
                </div>

                <Link
                  href="/donate"
                  onClick={() => setDrawerOpen(false)}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-[#D97706] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#B45309]"
                >
                  <HeartHandshake className="h-4 w-4" />
                  <span>Sponsor a Child</span>
                </Link>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
