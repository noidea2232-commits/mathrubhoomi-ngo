"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  ArrowUpRight,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { InstagramIcon, socialIconMap } from "@/components/SocialIcons";

export function Footer() {
  const pathname = usePathname();

  if (pathname?.startsWith("/admin")) {
    return null;
  }

  return (
    <footer className="bg-[#143D2B] text-stone-200">
      {/* 5-Color Logo Spectrum Accent Strip */}
      <div className="grid h-1.5 w-full grid-cols-5">
        <span className="bg-[#EA580C]" />
        <span className="bg-[#D97706]" />
        <span className="bg-[#15803D]" />
        <span className="bg-[#0284C7]" />
        <span className="bg-[#86198F]" />
      </div>

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand & Registration Column */}
          <div className="lg:col-span-4 space-y-4">
            <Link href="/" className="inline-flex items-center gap-3">
              <div className="relative h-12 w-12 overflow-hidden rounded-xl border border-white/20 bg-white p-0.5">
                <Image
                  src={siteConfig.organization.logoPath}
                  alt={siteConfig.organization.shortName}
                  fill
                  sizes="48px"
                  className="object-contain"
                />
              </div>
              <div>
                <p className="font-serif text-lg font-semibold text-white leading-snug">
                  {siteConfig.organization.shortName}
                </p>
                <p className="text-xs text-stone-300">
                  {siteConfig.organization.name}
                </p>
              </div>
            </Link>

            <p className="text-sm leading-relaxed text-stone-300 max-w-sm">
              {siteConfig.hero.subheadline}
            </p>

            {/* Registration & 12A / 80G Badges */}
            <div className="flex flex-wrap gap-2 pt-1">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-white/10 px-3 py-1 text-xs font-medium text-emerald-200">
                <ShieldCheck className="h-3.5 w-3.5" />
                Reg. No. {siteConfig.organization.registrationNumber}
              </span>
              <span className="inline-flex items-center rounded-full border border-amber-400/30 bg-amber-400/10 px-3 py-1 text-xs font-medium text-amber-200">
                12A &amp; 80G Eligible
              </span>
            </div>

            {/* Social Media CTA Icons */}
            <div className="flex items-center gap-2.5 pt-2">
              {siteConfig.contact.socials.map((social) => {
                const Icon = socialIconMap[social.id] ?? InstagramIcon;
                return (
                  <a
                    key={social.id}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={social.label}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/10 text-stone-100 transition-all hover:-translate-y-0.5 hover:bg-[#D97706] hover:border-[#D97706] hover:text-white"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-amber-300">
              Explore
            </h4>
            <ul className="space-y-2.5 text-sm">
              {siteConfig.navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-stone-300 transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/donate"
                  className="font-semibold text-amber-300 transition-colors hover:text-amber-200"
                >
                  Sponsor a Child
                </Link>
              </li>
            </ul>
          </div>

          {/* Singasandra & Kudligi Offices */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-amber-300">
              Homes &amp; Offices
            </h4>
            <div className="space-y-3 text-sm">
              {siteConfig.locations.map((loc) => (
                <div
                  key={loc.id}
                  className="rounded-xl border border-white/15 bg-white/5 p-3.5 space-y-1.5"
                >
                  <p className="font-medium text-white flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-amber-300 shrink-0" />
                    {loc.title}
                  </p>
                  <p className="text-xs leading-relaxed text-stone-300 pl-5">
                    {loc.addressLines.join(", ")}
                  </p>
                </div>
              ))}
              <div className="flex flex-wrap gap-x-5 gap-y-1.5 pt-1 text-xs text-stone-300">
                <a
                  href={`tel:${siteConfig.contact.primaryPhone.replace(/[^+\d]/g, "")}`}
                  className="inline-flex items-center gap-1.5 hover:text-white"
                >
                  <Phone className="h-3.5 w-3.5 text-emerald-300" />
                  {siteConfig.contact.primaryPhone}
                </a>
                <a
                  href={`mailto:${siteConfig.contact.primaryEmail}`}
                  className="inline-flex items-center gap-1.5 hover:text-white"
                >
                  <Mail className="h-3.5 w-3.5 text-sky-300" />
                  {siteConfig.contact.primaryEmail}
                </a>
              </div>
            </div>
          </div>

          {/* Legal & Governance */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-amber-300">
              Trust &amp; Legal
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  href="/reports"
                  className="text-stone-300 transition-colors hover:text-white"
                >
                  Annual Reports &amp; Audits
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="text-stone-300 transition-colors hover:text-white"
                >
                  Terms &amp; Conditions
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy"
                  className="text-stone-300 transition-colors hover:text-white"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/refund-policy"
                  className="text-stone-300 transition-colors hover:text-white"
                >
                  Donation Refund Policy
                </Link>
              </li>
              <li className="pt-2 border-t border-white/15">
                <Link
                  href="/admin"
                  className="inline-flex items-center gap-1 text-xs font-medium text-stone-300 transition-colors hover:text-amber-300"
                >
                  <span>Admin UI Preview</span>
                  <ArrowUpRight className="h-3 w-3" />
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-12 flex flex-col gap-3 border-t border-white/15 pt-6 text-xs text-stone-400 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © 2026 {siteConfig.organization.name}. All rights reserved.
          </p>
          <p>
            Registered under the {siteConfig.organization.registrationAct} ·
            Singasandra &amp; Kudligi
          </p>
        </div>
      </div>
    </footer>
  );
}
