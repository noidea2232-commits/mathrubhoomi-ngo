import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Calendar, MapPin, ShieldCheck, ArrowRight } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { PageHeader } from "@/components/PageHeader";
import { FadeIn, StaggerItem } from "@/components/MotionPrimitives";
import { FaqAccordion } from "@/components/FaqAccordion";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Founded in August 2017 in Kudligi and operating our Boys' Residential Home in Singasandra, Bengaluru since August 20, 2021.",
};

export default function AboutPage() {
  return (
    <div className="bg-[#FAF9F6]">
      <PageHeader
        eyebrow="Our Story & Governance"
        title="Grounded in community care since August 2017."
        description="Mathrubhoomi Samagra Samajhabhivruddhi Samsthe (R) bridges rural North Karnataka and Bengaluru—combining residential shelter for boys with community-wide education and health outreach."
        tint="mint"
      />

      {/* Origin & Dual-Location Story */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          <FadeIn className="lg:col-span-6 space-y-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-stone-200 bg-white px-3.5 py-1 text-xs font-semibold text-[#143D2B]">
              <ShieldCheck className="h-3.5 w-3.5" />
              Reg. No. {siteConfig.organization.registrationNumber} ·{" "}
              {siteConfig.organization.registrationAct}
            </div>

            <h2 className="font-serif text-3xl font-semibold tracking-tight text-zinc-900">
              From Kudligi outreach roots to a steady home in Singasandra.
            </h2>

            <p className="text-base leading-relaxed text-zinc-600">
              Established in <strong>{siteConfig.organization.foundedDate}</strong>{" "}
              with our registered office in{" "}
              <strong>Kudligi, Bellary (Vijayanagara) district</strong>,
              Mathrubhoomi began by helping underserved families keep children in
              school through notebooks, nutrition support, and safety drives.
            </p>

            <p className="text-base leading-relaxed text-zinc-600">
              As migrant families arrived in Bengaluru looking for daily-wage
              work, we saw young boys falling out of classrooms due to unstable
              housing. On{" "}
              <strong>{siteConfig.organization.boysHomeInaugurated}</strong>, we
              inaugurated the{" "}
              <strong>Singasandra Boys&apos; Residential Home</strong>—today home to
              20 boys aged 6–14 receiving full-time shelter, warm meals, school
              enrollment, computer classes, and patient mentorship.
            </p>

            <div className="grid grid-cols-1 gap-4 pt-2 sm:grid-cols-2">
              <div className="rounded-2xl border border-stone-200 bg-white p-4">
                <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#143D2B]">
                  <MapPin className="h-3.5 w-3.5" />
                  Bengaluru Home
                </p>
                <p className="mt-1.5 text-sm font-semibold text-zinc-900">
                  Singasandra Boys&apos; Home
                </p>
                <p className="mt-1 text-xs text-zinc-600">
                  Inaugurated Aug 20, 2021 · Sheltering 20 boys (Ages 6–14)
                </p>
              </div>
              <div className="rounded-2xl border border-stone-200 bg-white p-4">
                <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#143D2B]">
                  <Calendar className="h-3.5 w-3.5" />
                  Registered Office
                </p>
                <p className="mt-1.5 text-sm font-semibold text-zinc-900">
                  Kudligi, Bellary District
                </p>
                <p className="mt-1 text-xs text-zinc-600">
                  Est. Aug 2017 · Rural outreach &amp; school-kit base
                </p>
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.1} className="lg:col-span-6 space-y-3">
            <div className="overflow-hidden rounded-2xl border border-stone-200 bg-white p-2">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl">
                <Image
                  src="/images/real-committee-session.jpg"
                  alt="Committee members mentoring boys seated on striped mat inside Singasandra Home"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <p className="px-2 pt-2 pb-1 text-xs text-zinc-500">
                Mentors &amp; trustees addressing the boys during an interactive session at Singasandra Home.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="overflow-hidden rounded-2xl border border-stone-200 bg-white p-1.5">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl">
                  <Image
                    src="/images/real-rakhi-unity.jpg"
                    alt="Boys uniting wrists decorated with colorful rakhis"
                    fill
                    sizes="(max-width: 1024px) 50vw, 25vw"
                    className="object-cover"
                  />
                </div>
              </div>
              <div className="overflow-hidden rounded-2xl border border-stone-200 bg-white p-1.5">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl">
                  <Image
                    src="/images/real-diwali-celebration.jpg"
                    alt="Boys celebrating Deepawali in traditional kurtas"
                    fill
                    sizes="(max-width: 1024px) 50vw, 25vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="border-y border-amber-200/70 bg-[#FEF7EA] py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <FadeIn>
              <div className="h-full rounded-2xl border border-emerald-200 border-t-4 border-t-[#15803D] bg-white p-8">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#15803D]">
                  Long-Term Horizon
                </p>
                <h2 className="mt-2 font-serif text-2xl font-semibold text-zinc-900">
                  {siteConfig.visionMission.vision.title}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-zinc-600">
                  {siteConfig.visionMission.vision.description}
                </p>
              </div>
            </FadeIn>
            <FadeIn delay={0.08}>
              <div className="h-full rounded-2xl border border-fuchsia-200 border-t-4 border-t-[#86198F] bg-white p-8">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#86198F]">
                  Everyday Commitment
                </p>
                <h2 className="mt-2 font-serif text-2xl font-semibold text-zinc-900">
                  {siteConfig.visionMission.mission.title}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-zinc-600">
                  {siteConfig.visionMission.mission.description}
                </p>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Key Past Milestones Timeline */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <FadeIn className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0284C7]">
            Milestones
          </p>
          <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-zinc-900">
            How our work has grown since 2017
          </h2>
        </FadeIn>

        <div className="mt-10 relative pl-6 sm:pl-8 space-y-8">
          <div
            aria-hidden="true"
            className="absolute left-0 top-2 bottom-2 w-1 rounded-full bg-gradient-to-b from-[#EA580C] via-[#15803D] via-[#0284C7] to-[#86198F]"
          />
          {siteConfig.milestones.map((item, idx) => {
            const nodeColors = [
              "bg-[#EA580C]",
              "bg-[#D97706]",
              "bg-[#15803D]",
              "bg-[#0284C7]",
              "bg-[#86198F]",
            ];
            const badgeColors = [
              "bg-orange-50 text-[#C2410C] border-orange-200",
              "bg-amber-50 text-[#B45309] border-amber-200",
              "bg-emerald-50 text-[#15803D] border-emerald-200",
              "bg-sky-50 text-[#0369A1] border-sky-200",
              "bg-fuchsia-50 text-[#86198F] border-fuchsia-200",
            ];
            return (
              <StaggerItem key={item.year} index={idx} className="relative">
                <span
                  className={`absolute -left-[30px] sm:-left-[38px] top-6 flex h-4 w-4 items-center justify-center rounded-full border-2 border-[#FAF9F6] ${
                    nodeColors[idx % nodeColors.length]
                  }`}
                />
                <div className="rounded-2xl border border-stone-200 bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-stone-300">
                  <span
                    className={`inline-block rounded-full border px-3 py-0.5 text-xs font-semibold ${
                      badgeColors[idx % badgeColors.length]
                    }`}
                  >
                    {item.year}
                  </span>
                  <h3 className="mt-2.5 font-serif text-xl font-semibold text-zinc-900">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-zinc-600">
                    {item.description}
                  </p>
                </div>
              </StaggerItem>
            );
          })}
        </div>
      </section>

      {/* Team Grid */}
      <section className="border-t border-sky-100 bg-[#EEF6FA] py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0369A1]">
              Stewardship &amp; Committee
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-zinc-900">
              People guiding Mathrubhoomi
            </h2>
            <p className="mt-3 text-base text-zinc-600">
              Dedicated office-bearers and committee members overseeing daily
              care in Singasandra and grassroots drives in Kudligi.
            </p>
          </FadeIn>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {siteConfig.team.map((member, idx) => {
              const avatarColors = [
                "bg-[#143D2B]",
                "bg-[#EA580C]",
                "bg-[#0284C7]",
                "bg-[#86198F]",
                "bg-[#D97706]",
                "bg-[#15803D]",
              ];
              return (
                <StaggerItem key={member.name} index={idx}>
                  <div className="flex h-full flex-col justify-between rounded-2xl border border-stone-200 bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-stone-300">
                    <div>
                      <div className="flex items-center gap-3.5">
                        <div
                          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full font-serif text-base font-semibold text-white ${
                            avatarColors[idx % avatarColors.length]
                          }`}
                        >
                          {member.initials}
                        </div>
                        <div>
                          <h3 className="font-serif text-lg font-semibold text-zinc-900">
                            {member.name}
                          </h3>
                          <p className="text-xs font-semibold text-[#D97706]">
                            {member.role}
                          </p>
                        </div>
                      </div>
                      <p className="mt-4 text-sm leading-relaxed text-zinc-600">
                        {member.bio}
                      </p>
                    </div>
                  </div>
                </StaggerItem>
              );
            })}
          </div>
        </div>
      </section>

      {/* Transparency & Governance FAQ */}
      <section className="border-t border-emerald-100 bg-[#EFFAF3]">
        <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <FadeIn className="text-center mb-8">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#15803D]">
            Transparency &amp; Safeguarding
          </p>
          <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-zinc-900">
            Questions about our care &amp; governance
          </h2>
        </FadeIn>

        <FaqAccordion items={siteConfig.aboutFaqs} />

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/reports"
            className="inline-flex items-center gap-2 rounded-full border border-stone-300 bg-white px-5 py-2.5 text-sm font-semibold text-zinc-900 hover:border-[#143D2B] hover:text-[#143D2B]"
          >
            <span>View Reports &amp; Audits</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/donate"
            className="inline-flex items-center gap-2 rounded-full bg-[#D97706] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#B45309]"
          >
            <span>Support a Child</span>
          </Link>
        </div>
        </div>
      </section>
    </div>
  );
}
