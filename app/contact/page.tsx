"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { PageHeader } from "@/components/PageHeader";

export default function ContactPage() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    phone: "",
    topic: "General Inquiry",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="bg-[#EEF6FA]/55">
      <PageHeader
        eyebrow="Contact & Visits"
        title="Reach our Bengaluru Home or Kudligi Office."
        description="Whether you wish to volunteer, schedule a visit to the Singasandra Boys' Home, donate in-kind supplies, or ask about CSR partnerships, we'd love to hear from you."
        tint="sky"
      />

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Locations + Map Slot */}
          <div className="lg:col-span-5 space-y-6">
            {siteConfig.locations.map((loc, idx) => (
              <div
                key={loc.id}
                className={`rounded-2xl border border-stone-200 border-t-4 ${
                  idx === 0 ? "border-t-[#15803D]" : "border-t-[#EA580C]"
                } bg-white p-6 space-y-3`}
              >
                <span
                  className={`inline-block rounded-full border px-3 py-0.5 text-[11px] font-semibold ${
                    idx === 0
                      ? "border-emerald-200 bg-emerald-50 text-[#15803D]"
                      : "border-orange-200 bg-orange-50 text-[#C2410C]"
                  }`}
                >
                  {loc.badge}
                </span>
                <h2 className="font-serif text-xl font-semibold text-zinc-900">
                  {loc.title}
                </h2>
                <div className="space-y-2 text-sm text-zinc-600">
                  <p className="flex items-start gap-2.5">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#143D2B]" />
                    <span>{loc.addressLines.join(", ")}</span>
                  </p>
                  <p className="flex items-center gap-2.5">
                    <Phone className="h-4 w-4 shrink-0 text-[#143D2B]" />
                    <span>{loc.phone}</span>
                  </p>
                  <p className="flex items-center gap-2.5">
                    <Mail className="h-4 w-4 shrink-0 text-[#143D2B]" />
                    <span>{loc.email}</span>
                  </p>
                  <p className="flex items-center gap-2.5 text-xs text-zinc-500">
                    <Clock className="h-4 w-4 shrink-0 text-[#143D2B]" />
                    <span>{loc.timings}</span>
                  </p>
                </div>
              </div>
            ))}

            {/* Social Links Card */}
            <div className="rounded-2xl border border-stone-200 bg-white p-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#86198F]">
                Connect Online
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {siteConfig.contact.socials.map((s) => (
                  <a
                    key={s.id}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center rounded-full border border-stone-200 bg-[#FAF9F6] px-3.5 py-1.5 text-xs font-semibold text-zinc-800 transition-colors hover:border-[#143D2B] hover:bg-[#143D2B] hover:text-white"
                  >
                    {s.label}
                  </a>
                ))}
              </div>
            </div>

            {/* Clean Map Embed Slot */}
            <div className="overflow-hidden rounded-2xl border border-stone-200 bg-[#F3F1EC] p-6">
              <div className="flex items-center justify-between">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#143D2B]">
                  Map Location Slot
                </p>
                <span className="text-[11px] text-zinc-500">
                  Google Maps Embed Ready
                </span>
              </div>
              <div className="mt-4 flex aspect-[16/9] flex-col items-center justify-center rounded-xl border border-dashed border-stone-300 bg-white p-6 text-center">
                <MapPin className="h-7 w-7 text-[#143D2B]" />
                <p className="mt-2 font-serif text-base font-semibold text-zinc-900">
                  Singasandra, Bengaluru (560068) &amp; Kudligi (583135)
                </p>
                <p className="mt-1 max-w-xs text-xs text-zinc-500">
                  Swap this slot with the verified Google Maps iframe embed URL
                  once exact street coordinates are confirmed by the client.
                </p>
              </div>
            </div>
          </div>

          {/* Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-stone-200 bg-white p-6 sm:p-8">
              <h2 className="font-serif text-2xl font-semibold text-zinc-900">
                Send us a message
              </h2>
              <p className="mt-1.5 text-sm text-zinc-600">
                Our coordinator replies within 1–2 working days.
              </p>

              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-8 rounded-2xl border border-[#143D2B]/25 bg-[#FAF9F6] p-6 space-y-3"
                >
                  <div className="flex items-center gap-2.5 text-[#143D2B]">
                    <CheckCircle2 className="h-6 w-6" />
                    <h3 className="font-serif text-xl font-semibold">
                      Thank you, {formState.name || "friend"}!
                    </h3>
                  </div>
                  <p className="text-sm leading-relaxed text-zinc-600">
                    Your inquiry regarding{" "}
                    <span className="font-semibold text-zinc-900">
                      {formState.topic}
                    </span>{" "}
                    has been captured in this Phase 1 UI preview. In Phase 2,
                    this form will send directly to Mathrubhoomi&apos;s inbox
                    and Supabase inquiry log.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setFormState({
                        name: "",
                        email: "",
                        phone: "",
                        topic: "General Inquiry",
                        message: "",
                      });
                    }}
                    className="inline-flex items-center rounded-full border border-stone-300 bg-white px-5 py-2 text-xs font-semibold text-zinc-800 hover:bg-stone-100"
                  >
                    Send another message
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-semibold text-zinc-700"
                      >
                        Your Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        placeholder="Full name"
                        value={formState.name}
                        onChange={(e) =>
                          setFormState({ ...formState, name: e.target.value })
                        }
                        className="mt-1.5 w-full rounded-xl border border-stone-300 bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-zinc-900 focus:border-[#143D2B] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-semibold text-zinc-700"
                      >
                        Email Address *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        placeholder="you@example.org"
                        value={formState.email}
                        onChange={(e) =>
                          setFormState({ ...formState, email: e.target.value })
                        }
                        className="mt-1.5 w-full rounded-xl border border-stone-300 bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-zinc-900 focus:border-[#143D2B] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-xs font-semibold text-zinc-700"
                      >
                        Phone / WhatsApp
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        placeholder="+91 98XXX XXXXX"
                        value={formState.phone}
                        onChange={(e) =>
                          setFormState({ ...formState, phone: e.target.value })
                        }
                        className="mt-1.5 w-full rounded-xl border border-stone-300 bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-zinc-900 focus:border-[#143D2B] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-topic"
                        className="block text-xs font-semibold text-zinc-700"
                      >
                        Inquiry Topic
                      </label>
                      <select
                        id="contact-topic"
                        value={formState.topic}
                        onChange={(e) =>
                          setFormState({ ...formState, topic: e.target.value })
                        }
                        className="mt-1.5 w-full rounded-xl border border-stone-300 bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-zinc-900 focus:border-[#143D2B] focus:outline-none"
                      >
                        <option>General Inquiry</option>
                        <option>Child Sponsorship / Donation</option>
                        <option>Volunteering / Teaching</option>
                        <option>Singasandra Home Visit</option>
                        <option>In-Kind Supplies Donation</option>
                        <option>CSR / Institutional Partnership</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-semibold text-zinc-700"
                    >
                      Message *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      required
                      placeholder="How would you like to connect with Mathrubhoomi?"
                      value={formState.message}
                      onChange={(e) =>
                        setFormState({ ...formState, message: e.target.value })
                      }
                      className="mt-1.5 w-full rounded-xl border border-stone-300 bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-zinc-900 focus:border-[#143D2B] focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-full bg-[#143D2B] px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0F2E20]"
                  >
                    <Send className="h-4 w-4" />
                    <span>Send Message</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
