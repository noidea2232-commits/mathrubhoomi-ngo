import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Donation Refund Policy",
  description: `Refund and cancellation policy for donations to ${siteConfig.organization.name}.`,
};

export default function RefundPolicyPage() {
  return (
    <div className="bg-[#FAF9F6]">
      <PageHeader
        eyebrow="Legal & Governance"
        title="Donation Refund & Cancellation Policy"
        description="Transparent guidelines for handling accidental or duplicate charitable donations."
      />

      <section className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:px-8 space-y-8 text-sm leading-7 text-zinc-700 sm:text-base">
        <div className="space-y-2">
          <h2 className="font-serif text-xl font-semibold text-zinc-900">
            1. General Policy
          </h2>
          <p>
            Charitable donations made to {siteConfig.organization.name} are
            immediately committed toward residential care, school tuition,
            meals, and outreach drives, and are therefore generally
            non-refundable.
          </p>
        </div>

        <div className="space-y-2">
          <h2 className="font-serif text-xl font-semibold text-zinc-900">
            2. Duplicate or Erroneous Transactions
          </h2>
          <p>
            If a transaction occurred in error—such as an accidental duplicate
            charge or an incorrect amount entered during online checkout—please
            write to us within <strong>7 calendar days</strong> of the
            transaction with your payment reference number, transaction date,
            and donor name.
          </p>
        </div>

        <div className="space-y-2">
          <h2 className="font-serif text-xl font-semibold text-zinc-900">
            3. Refund Timeline &amp; Tax Receipts
          </h2>
          <p>
            Verified refund requests are processed back to the original payment
            instrument within 7–10 working days (subject to banking/gateway
            settlement timelines). Any 80G tax receipt issued for a refunded
            contribution stands automatically cancelled.
          </p>
        </div>

        <div className="space-y-2">
          <h2 className="font-serif text-xl font-semibold text-zinc-900">
            4. Contact for Refund Requests
          </h2>
          <p>
            Email{" "}
            <span className="font-medium text-zinc-900">
              {siteConfig.contact.primaryEmail}
            </span>{" "}
            or call{" "}
            <span className="font-medium text-zinc-900">
              {siteConfig.contact.primaryPhone}
            </span>{" "}
            with the subject line{" "}
            <span className="italic">Donation Refund Request</span>.
          </p>
        </div>
      </section>
    </div>
  );
}
