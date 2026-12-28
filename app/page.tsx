import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  HeartHandshake,
  Laptop,
  MessageSquareText,
  Newspaper,
  ShieldAlert,
  Stethoscope,
} from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import {
  postsData,
  programsData,
  type ProgramCategory,
} from "@/lib/mock-data";
import { FadeIn, StaggerItem } from "@/components/MotionPrimitives";
import { ScrollJourneySection } from "@/components/ScrollJourneySection";
import { HeroShowcase } from "@/components/HeroShowcase";

const programIconMap: Record<
  string,
  React.ComponentType<{ className?: string }>
> = {
  "computer-class": Laptop,
  "spoken-english": MessageSquareText,
  "remedial-coaching": BookOpen,
  "daily-newspaper-reading": Newspaper,
  "monthly-assessments": ClipboardCheck,
  "quarterly-health-checks": Stethoscope,
  "safety-and-outreach-drives": ShieldAlert,
};

const categoryAccentStyles: Record<
  ProgramCategory,
  { bgTint: string; badgeText: string; topBar: string }
> = {
  Education: {
    bgTint: "bg-sky-50",
    badgeText: "text-[#0369A1]",
    topBar: "bg-[#0284C7]",
  },
  "Health & Hygiene": {
    bgTint: "bg-emerald-50",
    badgeText: "text-[#15803D]",
    topBar: "bg-[#15803D]",
  },
  Extracurricular: {
    bgTint: "bg-fuchsia-50",
    badgeText: "text-[#86198F]",
    topBar: "bg-[#86198F]",
  },
  "Outreach Drives": {
    bgTint: "bg-orange-50",
    badgeText: "text-[#C2410C]",
    topBar: "bg-[#EA580C]",
  },
};

const impactAccentColors = [
  { border: "border-t-[#EA580C]", text: "text-[#EA580C]", bg: "bg-orange-50" },
  { border: "border-t-[#D97706]", text: "text-[#D97706]", bg: "bg-amber-50" },
  { border: "border-t-[#0284C7]", text: "text-[#0284C7]", bg: "bg-sky-50" },
  { border: "border-t-[#86198F]", text: "text-[#86198F]", bg: "bg-fuchsia-50" },
];

const postCategoryColors: Record<string, string> = {
  Education: "bg-sky-50 text-[#0369A1] border-sky-200",
  Outreach: "bg-orange-50 text-[#C2410C] border-orange-200",
  Health: "bg-emerald-50 text-[#15803D] border-emerald-200",
  "Home Life": "bg-fuchsia-50 text-[#86198F] border-fuchsia-200",
};

export default function HomePage() {
  const corePrograms = programsData.filter((p) => p.featuredOnHome);
  const latestUpdates = postsData
    .filter((p) => p.status === "published")
    .slice(0, 3);

  return (
    <div className="bg-[#FAF9F6]">
      {/* 1. Opening Background-Photo Hero Slider + Flowing Text + Glimpses */}
      <HeroShowcase />

      {/* 2. 4-Column Colorful Impact Strip on Light Mint Sage (#EFFAF3) */}
      <section className="border-y border-emerald-200/70 bg-[#EFFAF3] py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#15803D]">
                Our Foundation &amp; Reach
              </p>
              <h2 className="mt-1 font-serif text-2xl font-semibold text-zinc-900 sm:text-3xl">
                Serving children steadily since 2017
              </h2>
            </div>
            <p className="text-xs text-zinc-600">
              Reg. No. {siteConfig.organization.registrationNumber} ·
              Bengaluru &amp; Kudligi
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {siteConfig.impactMetrics.map((metric, idx) => {
              const color = impactAccentColors[idx % impactAccentColors.length];
              return (
                <StaggerItem key={metric.label} index={idx}>
                  <div
                    className={`group h-full rounded-2xl border border-stone-200 border-t-4 ${color.border} bg-white p-6 transition-all duration-200 hover:-translate-y-1 shadow-[0_6px_22px_-16px_rgba(20,61,43,0.2)]`}
                  >
                    <span
                      className={`inline-block rounded-lg px-2.5 py-1 font-serif text-3xl font-semibold tracking-tight ${color.bg} ${color.text}`}
                    >
                      {metric.value}
                    </span>
                    <p className="mt-3 text-base font-semibold text-zinc-900">
                      {metric.label}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-zinc-600">
                      {metric.detail}
                    </p>
                  </div>
                </StaggerItem>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Vision & Mission Split Section on Warm Saffron Cream (#FEF7EA) */}
      <section className="bg-[#FEF7EA] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <FadeIn className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-amber-200/80 bg-white p-2.5 shadow-xs">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl">
                  <Image
                    src="/images/real-committee-session.jpg"
                    alt="Mentors and trustees speaking with boys inside Mathrubhoomi Home"
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover"
                  />
                </div>
                <p className="px-2 pt-2.5 pb-1 text-xs text-zinc-500">
                  Interactive mentoring session with trustees and caretakers at
                  Singasandra Boys&apos; Home.
                </p>
              </div>
            </FadeIn>

            <div className="lg:col-span-7 space-y-8">
              <FadeIn>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#C2410C]">
                  {siteConfig.visionMission.eyebrow}
                </p>
                <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-zinc-900 sm:text-4xl">
                  {siteConfig.visionMission.heading}
                </h2>
                <p className="mt-4 text-base leading-relaxed text-zinc-700 sm:text-lg">
                  {siteConfig.visionMission.lead}
                </p>
              </FadeIn>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <FadeIn delay={0.08}>
                  <div className="group h-full rounded-2xl border border-emerald-200 border-t-4 border-t-[#15803D] bg-white p-6 transition-all duration-200 hover:-translate-y-0.5">
                    <span className="inline-block rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-[#15803D]">
                      Long-Term Horizon
                    </span>
                    <h3 className="mt-2.5 font-serif text-xl font-semibold text-zinc-900">
                      {siteConfig.visionMission.vision.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                      {siteConfig.visionMission.vision.description}
                    </p>
                  </div>
                </FadeIn>

                <FadeIn delay={0.14}>
                  <div className="group h-full rounded-2xl border border-fuchsia-200 border-t-4 border-t-[#86198F] bg-white p-6 transition-all duration-200 hover:-translate-y-0.5">
                    <span className="inline-block rounded-full bg-fuchsia-50 px-2.5 py-0.5 text-[11px] font-semibold text-[#86198F]">
                      Daily Commitment
                    </span>
                    <h3 className="mt-2.5 font-serif text-xl font-semibold text-zinc-900">
                      {siteConfig.visionMission.mission.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                      {siteConfig.visionMission.mission.description}
                    </p>
                  </div>
                </FadeIn>
              </div>

              <FadeIn delay={0.2}>
                <div className="grid grid-cols-1 gap-4 rounded-2xl border border-amber-200/80 bg-white/90 p-5 sm:grid-cols-3">
                  {siteConfig.visionMission.pillars.map((pillar, i) => {
                    const iconColors = [
                      "text-[#EA580C]",
                      "text-[#0284C7]",
                      "text-[#15803D]",
                    ];
                    return (
                      <div key={pillar.title} className="space-y-1">
                        <p className="inline-flex items-center gap-1.5 text-sm font-semibold text-zinc-900">
                          <CheckCircle2
                            className={`h-4 w-4 ${iconColors[i % iconColors.length]}`}
                          />
                          {pillar.title}
                        </p>
                        <p className="text-xs leading-relaxed text-zinc-600">
                          {pillar.text}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Scroll-Connected 5-Point Journey Pathway */}
      <ScrollJourneySection />

      {/* 5. Core Programs Showcase Grid on Cool Sky-Mist (#EEF6FA) */}
      <section className="bg-[#EEF6FA] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <FadeIn className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0369A1]">
                Holistic Daily Care &amp; Learning
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-zinc-900 sm:text-4xl">
                From first words in English to their first line of code.
              </h2>
            </FadeIn>
            <FadeIn delay={0.1}>
              <Link
                href="/programs"
                className="inline-flex items-center gap-2 rounded-full border border-sky-200 bg-white px-5 py-2.5 text-sm font-semibold text-[#0369A1] transition-colors hover:bg-[#0284C7] hover:text-white"
              >
                <span>Explore all programs</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </FadeIn>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {corePrograms.map((program, idx) => {
              const Icon = programIconMap[program.slug] ?? BookOpen;
              const style = categoryAccentStyles[program.category];
              return (
                <StaggerItem key={program.id} index={idx}>
                  <Link
                    href={`/programs?category=${encodeURIComponent(
                      program.category
                    )}`}
                    className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-stone-200 bg-white p-6 transition-all duration-200 hover:-translate-y-1 hover:border-stone-300 hover:shadow-[0_10px_28px_-14px_rgba(2,132,199,0.22)]"
                  >
                    <span
                      className={`absolute inset-x-0 top-0 h-1 ${style.topBar}`}
                    />
                    <div>
                      <div className="flex items-center justify-between pt-1">
                        <span
                          className={`inline-flex h-11 w-11 items-center justify-center rounded-xl ${style.bgTint} ${style.badgeText} transition-transform duration-200 group-hover:scale-105`}
                        >
                          <Icon className="h-5 w-5" />
                        </span>
                        <span
                          className={`rounded-full px-3 py-0.5 text-[11px] font-semibold ${style.bgTint} ${style.badgeText}`}
                        >
                          {program.category}
                        </span>
                      </div>
                      <h3 className="mt-5 font-serif text-xl font-semibold text-zinc-900 group-hover:text-[#143D2B] transition-colors">
                        {program.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                        {program.shortDescription}
                      </p>
                    </div>
                    <div className="mt-5 flex items-center justify-between border-t border-stone-100 pt-4 text-xs text-zinc-500">
                      <span>{program.schedule}</span>
                      <span
                        className={`inline-flex items-center gap-1 font-semibold ${style.badgeText}`}
                      >
                        Details
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                      </span>
                    </div>
                  </Link>
                </StaggerItem>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. Mid-page Conversion Banner on Soft Lavender Blush (#F8F1FA) */}
      <section className="border-t border-fuchsia-100 bg-[#F8F1FA] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="relative overflow-hidden rounded-2xl bg-[#581C4F] px-6 py-12 text-[#FAF9F6] sm:px-12 lg:py-14">
              <div className="grid h-1.5 w-full grid-cols-5 absolute inset-x-0 top-0">
                <span className="bg-[#EA580C]" />
                <span className="bg-[#D97706]" />
                <span className="bg-[#15803D]" />
                <span className="bg-[#0284C7]" />
                <span className="bg-[#86198F]" />
              </div>

              <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
                <div className="lg:col-span-8 space-y-3">
                  <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-amber-300">
                    <span className="relative flex h-2 w-2">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-300 opacity-75" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-amber-400" />
                    </span>
                    <span>{siteConfig.conversionBanner.eyebrow}</span>
                  </div>
                  <h2 className="font-serif text-2xl font-semibold tracking-tight sm:text-4xl">
                    {siteConfig.conversionBanner.headline}
                  </h2>
                  <p className="max-w-2xl text-sm leading-relaxed text-fuchsia-100/90 sm:text-base">
                    {siteConfig.conversionBanner.subtext}
                  </p>
                </div>
                <div className="lg:col-span-4 flex flex-wrap gap-3 lg:justify-end">
                  <Link
                    href={siteConfig.conversionBanner.ctaHref}
                    className="inline-flex items-center gap-2 rounded-full bg-[#D97706] px-6 py-3.5 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-[#B45309]"
                  >
                    <HeartHandshake className="h-4 w-4" />
                    <span>{siteConfig.conversionBanner.ctaLabel}</span>
                  </Link>
                  <Link
                    href={siteConfig.conversionBanner.secondaryHref}
                    className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-5 py-3.5 text-sm font-medium text-white transition-colors hover:bg-white/20"
                  >
                    <span>{siteConfig.conversionBanner.secondaryLabel}</span>
                  </Link>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* 7. Latest 3 Updates / Stories on Warm Terracotta-Blush (#FDF5F0) */}
      <section className="border-t border-orange-100 bg-[#FDF5F0] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <FadeIn>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#C2410C]">
                Field Notes &amp; Stories
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-zinc-900 sm:text-4xl">
                Latest updates from our homes
              </h2>
            </FadeIn>
            <FadeIn delay={0.08}>
              <Link
                href="/updates"
                className="inline-flex items-center gap-2 rounded-full border border-orange-200 bg-white px-5 py-2.5 text-sm font-semibold text-[#C2410C] transition-colors hover:bg-[#EA580C] hover:text-white"
              >
                <span>Read all updates</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </FadeIn>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {latestUpdates.map((post, idx) => {
              const badgeStyle =
                postCategoryColors[post.category] ??
                "bg-emerald-50 text-[#143D2B] border-emerald-200";
              return (
                <StaggerItem key={post.id} index={idx}>
                  <Link
                    href={`/updates/${post.slug}`}
                    className="group flex h-full flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white transition-all duration-200 hover:-translate-y-1 hover:border-stone-300 hover:shadow-[0_10px_28px_-14px_rgba(234,88,12,0.2)]"
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-stone-100 bg-stone-100">
                      <Image
                        src={post.coverImage}
                        alt={post.coverAlt}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.04]"
                      />
                    </div>
                    <div className="flex flex-1 flex-col justify-between p-6">
                      <div>
                        <div className="flex items-center justify-between text-xs text-zinc-500">
                          <span
                            className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${badgeStyle}`}
                          >
                            {post.category}
                          </span>
                          <span>{post.readTime}</span>
                        </div>
                        <h3 className="mt-3 font-serif text-xl font-semibold leading-snug text-zinc-900 group-hover:text-[#143D2B] transition-colors">
                          {post.title}
                        </h3>
                        <p className="mt-2.5 text-sm leading-relaxed text-zinc-600 line-clamp-3">
                          {post.excerpt}
                        </p>
                      </div>
                      <div className="mt-5 flex items-center justify-between border-t border-stone-100 pt-4 text-xs text-zinc-500">
                        <span>
                          {new Date(post.publishedAt).toLocaleDateString(
                            "en-IN",
                            {
                              day: "numeric",
                              month: "short",
                              year: "numeric",
                            }
                          )}
                        </span>
                        <span className="inline-flex items-center gap-1 font-semibold text-[#C2410C]">
                          Read story{" "}
                          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                        </span>
                      </div>
                    </div>
                  </Link>
                </StaggerItem>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. Our Supporters & Community Partners on Light Buttercream (#FFFDF5) */}
      <section className="border-t border-amber-100 bg-[#FFFDF5] py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#143D2B]">
                Our Supporters
              </p>
              <h2 className="mt-1 font-serif text-2xl font-semibold text-zinc-900 sm:text-3xl">
                Community partners standing with our children
              </h2>
            </div>
            <Link
              href="/contact"
              className="text-xs font-semibold text-[#D97706] hover:underline"
            >
              Partner with Mathrubhoomi →
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
            {siteConfig.supporters.map((supporter, idx) => {
              const borderColors = [
                "border-t-[#0284C7]",
                "border-t-[#15803D]",
                "border-t-[#EA580C]",
              ];
              return (
                <div
                  key={supporter.name}
                  className={`rounded-2xl border border-stone-200 border-t-4 ${
                    borderColors[idx % borderColors.length]
                  } bg-white p-5`}
                >
                  <div className="flex items-center gap-2.5">
                    <Award className="h-5 w-5 text-[#D97706]" />
                    <h3 className="font-serif text-lg font-semibold text-zinc-900">
                      {supporter.name}
                    </h3>
                  </div>
                  <p className="mt-1 text-xs font-semibold text-[#143D2B]">
                    {supporter.role}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-zinc-600">
                    {supporter.note}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
