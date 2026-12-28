"use client";

import React, { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  Building2,
  Check,
  CheckCircle2,
  Copy,
  CreditCard,
  HeartHandshake,
  Minus,
  Plus,
  QrCode,
  ShieldCheck,
  Smartphone,
} from "lucide-react";
import { supportOptionsData, type SupportOption } from "@/lib/mock-data";
import { siteConfig } from "@/lib/site-config";
import { PageHeader } from "@/components/PageHeader";
import { FaqAccordion } from "@/components/FaqAccordion";

type CheckoutMethod = "phonepe" | "bank_upi";

function formatINR(amount: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

function DonateContent() {
  const searchParams = useSearchParams();
  const tierParam = searchParams.get("tier");
  const initialOption =
    supportOptionsData.find((o) => o.id === tierParam) ?? supportOptionsData[0];

  const [selectedOption, setSelectedOption] =
    useState<SupportOption>(initialOption);
  const [quantity, setQuantity] = useState<number>(1);
  const [customAmount, setCustomAmount] = useState<number>(1500);
  const [method, setMethod] = useState<CheckoutMethod>("phonepe");

  const [donor, setDonor] = useState({
    name: "",
    email: "",
    mobile: "",
    address: "",
    pan: "",
  });

  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [submittedReceipt, setSubmittedReceipt] = useState<{
    receiptNo: string;
    total: number;
    method: CheckoutMethod;
  } | null>(null);

  const unitAmount = selectedOption.isCustom
    ? Math.max(100, customAmount || 0)
    : selectedOption.amount;
  const totalAmount = selectedOption.isCustom
    ? unitAmount
    : unitAmount * quantity;

  const handleCopy = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmittedReceipt({
      receiptNo: `MB-PREVIEW-${Math.floor(1000 + Math.random() * 9000)}`,
      total: totalAmount,
      method,
    });
  };

  return (
    <div className="bg-[#FEF7EA]/55">
      <PageHeader
        eyebrow="Sponsor & Donate"
        title="Direct support for shelter, meals, and classrooms."
        description="Choose a sponsorship tier below, adjust the number of children you wish to support, and review our online PhonePe or direct bank options."
        tint="amber"
      />

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left Column: Support Options + Quantity Stepper */}
          <div className="lg:col-span-7 space-y-8">
            <div>
              <div className="flex items-center justify-between">
                <h2 className="font-serif text-2xl font-semibold text-zinc-900">
                  1. Select a Support Option
                </h2>
                <span className="text-xs font-medium text-zinc-500">
                  12A &amp; 80G Eligible
                </span>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                {supportOptionsData.map((option, idx) => {
                  const isSelected = selectedOption.id === option.id;
                  const tierBorders = [
                    "border-t-[#0284C7]",
                    "border-t-[#15803D]",
                    "border-t-[#EA580C]",
                    "border-t-[#86198F]",
                    "border-t-[#D97706]",
                    "border-t-[#143D2B]",
                    "border-t-zinc-500",
                  ];
                  return (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => {
                        setSelectedOption(option);
                        setSubmittedReceipt(null);
                      }}
                      className={`relative flex flex-col justify-between rounded-2xl border border-t-4 ${
                        tierBorders[idx % tierBorders.length]
                      } p-5 text-left transition-all duration-150 ${
                        isSelected
                          ? "border-[#143D2B] bg-[#F7FBF8] ring-1 ring-[#143D2B] -translate-y-0.5 shadow-sm"
                          : "border-stone-200 bg-white hover:border-stone-300 hover:-translate-y-0.5"
                      }`}
                    >
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <span className="font-serif text-lg font-semibold text-zinc-900">
                            {option.title}
                          </span>
                          {option.badge && (
                            <span className="shrink-0 rounded-full bg-[#FAF9F6] border border-stone-200 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-[#D97706]">
                              {option.badge}
                            </span>
                          )}
                        </div>
                        <p className="mt-1.5 text-xs leading-relaxed text-zinc-600">
                          {option.subtitle}
                        </p>
                      </div>

                      <div className="mt-4 flex items-baseline justify-between border-t border-stone-100 pt-3">
                        <span className="font-serif text-xl font-semibold text-[#143D2B]">
                          {option.isCustom
                            ? "Any ₹ Amount"
                            : formatINR(option.amount)}
                        </span>
                        <span className="text-[11px] text-zinc-500">
                          {option.unitLabel}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Custom Amount Input */}
              <AnimatePresence>
                {selectedOption.isCustom && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="mt-4 rounded-2xl border border-stone-200 bg-white p-5">
                      <label
                        htmlFor="custom-amount-input"
                        className="block text-sm font-semibold text-zinc-900"
                      >
                        Enter Custom Contribution (₹ INR)
                      </label>
                      <div className="mt-2.5 flex flex-wrap items-center gap-3">
                        <div className="relative flex-1 min-w-[180px]">
                          <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-sm font-semibold text-zinc-500">
                            ₹
                          </span>
                          <input
                            id="custom-amount-input"
                            type="number"
                            min={100}
                            step={100}
                            value={customAmount}
                            onChange={(e) =>
                              setCustomAmount(Number(e.target.value))
                            }
                            className="w-full rounded-xl border border-stone-300 bg-[#FAF9F6] py-2.5 pl-8 pr-4 text-base font-semibold text-zinc-900 focus:border-[#143D2B] focus:outline-none"
                          />
                        </div>
                        {[1000, 2500, 5000, 10000].map((preset) => (
                          <button
                            key={preset}
                            type="button"
                            onClick={() => setCustomAmount(preset)}
                            className={`rounded-xl border px-3 py-2 text-xs font-semibold transition-colors ${
                              customAmount === preset
                                ? "border-[#143D2B] bg-[#143D2B] text-white"
                                : "border-stone-200 bg-[#FAF9F6] text-zinc-700 hover:border-stone-300"
                            }`}
                          >
                            {formatINR(preset)}
                          </button>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Live Number of Children Stepper + Impact Summary */}
            <div className="rounded-2xl border border-stone-200 bg-[#F3F1EC] p-6">
              <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
                <div className="space-y-1">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#143D2B]">
                    {selectedOption.title}
                  </p>
                  <p className="text-sm text-zinc-700 max-w-md">
                    {selectedOption.impactDetail}
                  </p>
                </div>

                {!selectedOption.isCustom && (
                  <div className="flex items-center gap-4 self-start sm:self-center">
                    <span className="text-xs font-semibold text-zinc-700">
                      Number of Children
                    </span>
                    <div className="inline-flex items-center rounded-xl border border-stone-300 bg-white p-1">
                      <button
                        type="button"
                        aria-label="Decrease number of children"
                        onClick={() =>
                          setQuantity((q) => Math.max(1, q - 1))
                        }
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-zinc-700 transition-colors hover:bg-stone-100 disabled:opacity-40"
                        disabled={quantity <= 1}
                      >
                        <Minus className="h-4 w-4" />
                      </button>
                      <span className="w-10 text-center font-serif text-lg font-semibold text-zinc-900">
                        {quantity}
                      </span>
                      <button
                        type="button"
                        aria-label="Increase number of children"
                        onClick={() =>
                          setQuantity((q) => Math.min(25, q + 1))
                        }
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-zinc-700 transition-colors hover:bg-stone-100"
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                )}
              </div>

              <div className="mt-5 flex items-baseline justify-between border-t border-stone-300/70 pt-4">
                <span className="text-sm font-medium text-zinc-600">
                  Total Contribution
                  {!selectedOption.isCustom &&
                    ` (${quantity} × ${formatINR(unitAmount)})`}
                </span>
                <motion.span
                  key={totalAmount}
                  initial={{ scale: 0.96, opacity: 0.7 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.2 }}
                  className="font-serif text-3xl font-semibold text-[#143D2B]"
                >
                  {formatINR(totalAmount)}
                </motion.span>
              </div>
            </div>
          </div>

          {/* Right Column: Donor Details + Checkout Method Toggle */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-stone-200 bg-white p-6 sm:p-7 lg:sticky lg:top-24">
              <h2 className="font-serif text-2xl font-semibold text-zinc-900">
                2. Donor Details &amp; Checkout
              </h2>

              {/* Payment Method Pill Toggle */}
              <div
                role="tablist"
                aria-label="Payment method"
                className="mt-5 grid grid-cols-2 gap-1.5 rounded-xl border border-stone-200 bg-[#FAF9F6] p-1"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={method === "phonepe"}
                  onClick={() => {
                    setMethod("phonepe");
                    setSubmittedReceipt(null);
                  }}
                  className={`relative flex items-center justify-center gap-2 rounded-lg py-2.5 text-xs font-semibold transition-colors ${
                    method === "phonepe"
                      ? "text-white"
                      : "text-zinc-600 hover:text-zinc-900"
                  }`}
                >
                  {method === "phonepe" && (
                    <motion.span
                      layoutId="donate-method-pill"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 32,
                      }}
                      className="absolute inset-0 rounded-lg bg-[#143D2B]"
                    />
                  )}
                  <Smartphone className="relative z-10 h-3.5 w-3.5" />
                  <span className="relative z-10">Pay Online (PhonePe)</span>
                </button>

                <button
                  type="button"
                  role="tab"
                  aria-selected={method === "bank_upi"}
                  onClick={() => {
                    setMethod("bank_upi");
                    setSubmittedReceipt(null);
                  }}
                  className={`relative flex items-center justify-center gap-2 rounded-lg py-2.5 text-xs font-semibold transition-colors ${
                    method === "bank_upi"
                      ? "text-white"
                      : "text-zinc-600 hover:text-zinc-900"
                  }`}
                >
                  {method === "bank_upi" && (
                    <motion.span
                      layoutId="donate-method-pill"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 32,
                      }}
                      className="absolute inset-0 rounded-lg bg-[#143D2B]"
                    />
                  )}
                  <Building2 className="relative z-10 h-3.5 w-3.5" />
                  <span className="relative z-10">Direct Bank / UPI QR</span>
                </button>
              </div>

              <AnimatePresence mode="wait">
                {submittedReceipt ? (
                  <motion.div
                    key="receipt-preview"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-6 rounded-2xl border border-[#143D2B]/25 bg-[#FAF9F6] p-5 space-y-3"
                  >
                    <div className="flex items-center gap-2.5 text-[#143D2B]">
                      <CheckCircle2 className="h-5 w-5 shrink-0" />
                      <h3 className="font-serif text-lg font-semibold">
                        {submittedReceipt.method === "phonepe"
                          ? "PhonePe Checkout Preview Ready"
                          : "Direct Transfer Pledge Recorded"}
                      </h3>
                    </div>
                    <p className="text-xs leading-relaxed text-zinc-600">
                      Thank you{donor.name ? `, ${donor.name}` : ""}! This is
                      a Phase 1 UI preview. No real charge was processed. In
                      Phase 2, submitting redirects to live PhonePe PG and logs
                      this pledge into Supabase for 80G receipt generation.
                    </p>
                    <div className="rounded-xl border border-stone-200 bg-white p-3.5 text-xs space-y-1.5">
                      <div className="flex justify-between">
                        <span className="text-zinc-500">Preview Ref</span>
                        <span className="font-semibold text-zinc-900">
                          {submittedReceipt.receiptNo}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-zinc-500">Contribution</span>
                        <span className="font-semibold text-[#143D2B]">
                          {formatINR(submittedReceipt.total)}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-zinc-500">Category</span>
                        <span className="font-medium text-zinc-800">
                          {selectedOption.title}
                        </span>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSubmittedReceipt(null)}
                      className="w-full rounded-full border border-stone-300 bg-white py-2.5 text-xs font-semibold text-zinc-800 hover:bg-stone-100"
                    >
                      Modify Contribution
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="donor-form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    onSubmit={handleSubmit}
                    className="mt-5 space-y-4"
                  >
                    <div>
                      <label
                        htmlFor="donor-name"
                        className="block text-xs font-semibold text-zinc-700"
                      >
                        Full Name *
                      </label>
                      <input
                        id="donor-name"
                        type="text"
                        required
                        placeholder="e.g. Ananya Deshpande"
                        value={donor.name}
                        onChange={(e) =>
                          setDonor({ ...donor, name: e.target.value })
                        }
                        className="mt-1 w-full rounded-xl border border-stone-300 bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-zinc-900 focus:border-[#143D2B] focus:outline-none"
                      />
                    </div>

                    <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="donor-email"
                          className="block text-xs font-semibold text-zinc-700"
                        >
                          Email Address *
                        </label>
                        <input
                          id="donor-email"
                          type="email"
                          required
                          placeholder="you@example.org"
                          value={donor.email}
                          onChange={(e) =>
                            setDonor({ ...donor, email: e.target.value })
                          }
                          className="mt-1 w-full rounded-xl border border-stone-300 bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-zinc-900 focus:border-[#143D2B] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="donor-mobile"
                          className="block text-xs font-semibold text-zinc-700"
                        >
                          Mobile Number *
                        </label>
                        <input
                          id="donor-mobile"
                          type="tel"
                          required
                          placeholder="+91 98XXX XXXXX"
                          value={donor.mobile}
                          onChange={(e) =>
                            setDonor({ ...donor, mobile: e.target.value })
                          }
                          className="mt-1 w-full rounded-xl border border-stone-300 bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-zinc-900 focus:border-[#143D2B] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="donor-address"
                        className="block text-xs font-semibold text-zinc-700"
                      >
                        City / Postal Address *
                      </label>
                      <input
                        id="donor-address"
                        type="text"
                        required
                        placeholder="Bengaluru, Karnataka"
                        value={donor.address}
                        onChange={(e) =>
                          setDonor({ ...donor, address: e.target.value })
                        }
                        className="mt-1 w-full rounded-xl border border-stone-300 bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-zinc-900 focus:border-[#143D2B] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="donor-pan"
                        className="block text-xs font-semibold text-zinc-700"
                      >
                        PAN Number{" "}
                        <span className="font-normal text-zinc-500">
                          (Optional — required for 80G tax receipt)
                        </span>
                      </label>
                      <input
                        id="donor-pan"
                        type="text"
                        maxLength={10}
                        placeholder="ABCDE1234F"
                        value={donor.pan}
                        onChange={(e) =>
                          setDonor({
                            ...donor,
                            pan: e.target.value.toUpperCase(),
                          })
                        }
                        className="mt-1 w-full rounded-xl border border-stone-300 bg-[#FAF9F6] px-3.5 py-2.5 text-sm uppercase tracking-wider text-zinc-900 focus:border-[#143D2B] focus:outline-none"
                      />
                    </div>

                    {method === "phonepe" ? (
                      <div className="rounded-xl border border-stone-200 bg-[#F3F1EC] p-4 space-y-2">
                        <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#143D2B]">
                          <CreditCard className="h-3.5 w-3.5" />
                          PhonePe Payment Gateway (Phase 2 Integration)
                        </p>
                        <p className="text-xs leading-relaxed text-zinc-600">
                          Supports UPI apps, Debit/Credit Cards, and NetBanking.{" "}
                          {siteConfig.bankDetails.gatewayNotice}
                        </p>
                      </div>
                    ) : (
                      <div className="rounded-xl border border-stone-200 bg-[#FAF9F6] p-4 space-y-3">
                        <div className="flex items-center gap-3">
                          <div className="flex h-16 w-16 shrink-0 flex-col items-center justify-center rounded-xl border border-dashed border-stone-300 bg-white text-zinc-500">
                            <QrCode className="h-7 w-7 text-[#143D2B]" />
                            <span className="mt-0.5 text-[9px] font-medium">
                              UPI QR Slot
                            </span>
                          </div>
                          <div className="text-xs space-y-1">
                            <p className="font-semibold text-zinc-900">
                              Direct Bank / UPI Transfer
                            </p>
                            <p className="text-zinc-600">
                              UPI ID:{" "}
                              <span className="font-mono font-medium text-zinc-900">
                                {siteConfig.bankDetails.upiId}
                              </span>
                            </p>
                          </div>
                        </div>

                        <div className="space-y-1.5 border-t border-stone-200 pt-2.5 text-xs">
                          {[
                            {
                              key: "acct",
                              label: "A/C No",
                              value: siteConfig.bankDetails.accountNumber,
                            },
                            {
                              key: "ifsc",
                              label: "IFSC",
                              value: siteConfig.bankDetails.ifscCode,
                            },
                            {
                              key: "bank",
                              label: "Bank",
                              value: siteConfig.bankDetails.bankName,
                            },
                          ].map((row) => (
                            <div
                              key={row.key}
                              className="flex items-center justify-between gap-2"
                            >
                              <span className="text-zinc-500">
                                {row.label}:{" "}
                                <span className="font-medium text-zinc-800">
                                  {row.value}
                                </span>
                              </span>
                              <button
                                type="button"
                                onClick={() => handleCopy(row.key, row.value)}
                                className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#143D2B] hover:underline"
                              >
                                {copiedKey === row.key ? (
                                  <>
                                    <Check className="h-3 w-3" /> Copied
                                  </>
                                ) : (
                                  <>
                                    <Copy className="h-3 w-3" /> Copy
                                  </>
                                )}
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    <button
                      type="submit"
                      className="flex w-full items-center justify-center gap-2 rounded-full bg-[#D97706] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#B45309]"
                    >
                      <HeartHandshake className="h-4 w-4" />
                      <span>
                        {method === "phonepe"
                          ? `Proceed to Pay ${formatINR(totalAmount)}`
                          : `Record Pledge of ${formatINR(totalAmount)}`}
                      </span>
                    </button>

                    <p className="flex items-center justify-center gap-1.5 text-[11px] text-zinc-500">
                      <ShieldCheck className="h-3.5 w-3.5 text-[#143D2B]" />
                      Reg. No. {siteConfig.organization.registrationNumber} ·
                      12A &amp; 80G Exempt
                    </p>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* Donor FAQ Accordion */}
      <section className="border-t border-stone-200 bg-[#F3F1EC]/70 py-14 lg:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#143D2B]">
              Donor Support
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-zinc-900">
              Frequently asked questions
            </h2>
          </div>
          <FaqAccordion items={siteConfig.donateFaqs} />
        </div>
      </section>
    </div>
  );
}

export default function DonatePage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-20 text-sm text-zinc-500">
          Loading sponsorship options...
        </div>
      }
    >
      <DonateContent />
    </Suspense>
  );
}
