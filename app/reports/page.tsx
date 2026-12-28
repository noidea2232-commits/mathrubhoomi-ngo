"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, FileText, Download, ShieldCheck } from "lucide-react";
import { reportsData, type ReportItem } from "@/lib/mock-data";
import { siteConfig } from "@/lib/site-config";
import { PageHeader } from "@/components/PageHeader";

const reportCategories: Array<"All" | ReportItem["category"]> = [
  "All",
  "Annual Report",
  "Audit Summary",
  "Compliance & 12A/80G",
];

export default function ReportsPage() {
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | ReportItem["category"]
  >("All");
  const [noticeReport, setNoticeReport] = useState<ReportItem | null>(null);

  const visibleReports =
    selectedCategory === "All"
      ? reportsData
      : reportsData.filter((r) => r.category === selectedCategory);

  return (
    <div className="bg-[#EFFAF3]/55">
      <PageHeader
        eyebrow="Transparency & Compliance"
        title="Annual reports, audit summaries & 12A/80G documents."
        description="Public financial stewardship and statutory registration records for Mathrubhoomi Samagra Samajhabhivruddhi Samsthe (R)."
        tint="mint"
      >
        <div
          role="tablist"
          aria-label="Report category filter"
          className="inline-flex flex-wrap gap-2 rounded-2xl border border-stone-200 bg-white p-1.5"
        >
          {reportCategories.map((cat) => {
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
                    layoutId="reports-category-pill"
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
        {/* Compliance Summary Bar */}
        <div className="mb-10 grid grid-cols-1 gap-4 rounded-2xl border border-stone-200 bg-[#F3F1EC] p-6 sm:grid-cols-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
              Society Registration
            </p>
            <p className="mt-1 font-serif text-lg font-semibold text-zinc-900">
              Reg. No. {siteConfig.organization.registrationNumber}
            </p>
            <p className="text-xs text-zinc-600">
              {siteConfig.organization.registrationAct}
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
              Income Tax 12A Status
            </p>
            <p className="mt-1 inline-flex items-center gap-1.5 font-serif text-lg font-semibold text-[#143D2B]">
              <ShieldCheck className="h-4 w-4" />
              12A Registered
            </p>
            <p className="text-xs text-zinc-600">
              Certificate number slot ready for launch asset
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
              Donor Deduction 80G
            </p>
            <p className="mt-1 inline-flex items-center gap-1.5 font-serif text-lg font-semibold text-[#143D2B]">
              <ShieldCheck className="h-4 w-4" />
              80G Eligible
            </p>
            <p className="text-xs text-zinc-600">
              Eligible for Indian income-tax exemption receipts
            </p>
          </div>
        </div>

        {/* Interactive Placeholder Notice Banner when clicked */}
        {noticeReport && (
          <div className="mb-8 flex flex-col justify-between gap-3 rounded-2xl border border-[#143D2B]/25 bg-white p-5 sm:flex-row sm:items-center">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#143D2B]" />
              <div>
                <p className="text-sm font-semibold text-zinc-900">
                  Document slot ready: {noticeReport.title}
                </p>
                <p className="text-xs text-zinc-600">
                  Phase 1 UI preview — signed PDF files will be linked from
                  Supabase Storage in Phase 2 once client audit PDFs are
                  uploaded.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setNoticeReport(null)}
              className="self-start rounded-lg border border-stone-200 px-3 py-1.5 text-xs font-medium text-zinc-700 hover:bg-stone-100 sm:self-center"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* Reports Download Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleReports.map((report) => (
            <div
              key={report.id}
              className="flex flex-col justify-between rounded-2xl border border-stone-200 bg-white p-6 transition-colors hover:border-stone-300"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-stone-200 bg-[#FAF9F6] text-[#143D2B]">
                    <FileText className="h-5 w-5" />
                  </span>
                  <span className="rounded-full border border-stone-200 bg-[#FAF9F6] px-2.5 py-0.5 text-[11px] font-medium text-zinc-600">
                    {report.category}
                  </span>
                </div>

                <h2 className="mt-5 font-serif text-xl font-semibold text-zinc-900">
                  {report.title}
                </h2>
                <p className="mt-1 text-xs font-medium text-[#D97706]">
                  {report.period}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-zinc-600">
                  {report.summary}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-stone-100 pt-4">
                <span className="text-xs text-zinc-500">{report.fileSize}</span>
                <button
                  type="button"
                  onClick={() => setNoticeReport(report)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-stone-300 bg-[#FAF9F6] px-4 py-1.5 text-xs font-semibold text-[#143D2B] transition-colors hover:border-[#143D2B] hover:bg-[#143D2B] hover:text-white"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Preview PDF Slot</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
