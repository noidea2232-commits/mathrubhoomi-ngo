import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${siteConfig.organization.shortName} protects donor and visitor information.`,
};

export default function PrivacyPage() {
  return (
    <div className="bg-[#FAF9F6]">
      <PageHeader
        eyebrow="Legal & Governance"
        title="Privacy Policy"
        description="How Mathrubhoomi collects, uses, and safeguards donor, volunteer, and visitor information."
      />

      <section className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:px-8 space-y-8 text-sm leading-7 text-zinc-700 sm:text-base">
        <div className="space-y-2">
          <h2 className="font-serif text-xl font-semibold text-zinc-900">
            1. Information We Collect
          </h2>
          <p>
            When you make a donation, sponsor a child, or submit a contact
            inquiry, we collect only the details needed to process your request
            and comply with statutory nonprofit reporting: your name, email
            address, phone number, postal address, and optional PAN (required
            for issuing 80G tax exemption receipts).
          </p>
        </div>

        <div className="space-y-2">
          <h2 className="font-serif text-xl font-semibold text-zinc-900">
            2. Payment Security
          </h2>
          <p>
            Online donations (connected in Phase 2 via PhonePe Payment Gateway)
            are processed on encrypted, PCI-compliant payment infrastructure.{" "}
            {siteConfig.organization.shortName} never stores card numbers, CVV
            codes, or UPI PINs on its servers.
          </p>
        </div>

        <div className="space-y-2">
          <h2 className="font-serif text-xl font-semibold text-zinc-900">
            3. Zero Commercial Sharing
          </h2>
          <p>
            We never sell, rent, or trade donor lists or personal contact
            information with any third party. Data is disclosed only if
            mandated by Indian statutory or tax authorities.
          </p>
        </div>

        <div className="space-y-2">
          <h2 className="font-serif text-xl font-semibold text-zinc-900">
            4. Access &amp; Deletion Requests
          </h2>
          <p>
            You may request an update or deletion of your non-statutory contact
            preferences at any time by emailing{" "}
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
