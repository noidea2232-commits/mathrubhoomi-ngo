import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: `Terms of use for ${siteConfig.organization.name}.`,
};

export default function TermsPage() {
  return (
    <div className="bg-[#FAF9F6]">
      <PageHeader
        eyebrow="Legal & Governance"
        title="Terms & Conditions"
        description={`Terms governing use of the digital platform operated by ${siteConfig.organization.name} (Reg. No. ${siteConfig.organization.registrationNumber}).`}
      />

      <section className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:px-8 space-y-8 text-sm leading-7 text-zinc-700 sm:text-base">
        <div className="space-y-2">
          <h2 className="font-serif text-xl font-semibold text-zinc-900">
            1. Acceptance of Terms
          </h2>
          <p>
            By accessing or using this website, you agree to comply with these
            Terms and Conditions and all applicable laws of India. This
            website provides information about the charitable activities,
            residential programs, and donation options of{" "}
            {siteConfig.organization.name}.
          </p>
        </div>

        <div className="space-y-2">
          <h2 className="font-serif text-xl font-semibold text-zinc-900">
            2. Charitable Contributions &amp; Utilization
          </h2>
          <p>
            All voluntary contributions received via online payment gateways or
            direct bank transfer are utilized strictly for child welfare,
            shelter, nutrition, education, healthcare, and community outreach
            programs aligned with our registered charitable objectives. Where a
            specific sponsorship category reaches capacity, funds may be
            allocated to the closest priority child-care need.
          </p>
        </div>

        <div className="space-y-2">
          <h2 className="font-serif text-xl font-semibold text-zinc-900">
            3. Intellectual Property &amp; Child Privacy
          </h2>
          <p>
            Photographs, program reports, and editorial stories published on
            this site belong to {siteConfig.organization.shortName}. Images of
            children in our care are shared respectfully and may not be copied,
            republished, or used commercially without written permission.
          </p>
        </div>

        <div className="space-y-2">
          <h2 className="font-serif text-xl font-semibold text-zinc-900">
            4. Governing Law
          </h2>
          <p>
            These terms are governed by the laws of India, with jurisdiction in
            the courts of Karnataka. For clarifications, contact{" "}
            <span className="font-medium text-zinc-900">
              {siteConfig.contact.primaryEmail}
            </span>
            .
          </p>
        </div>
      </section>
    </div>
  );
}
