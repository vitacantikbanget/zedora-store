import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Refund Policy",
  description:
    "Refund and revision policy for ZEDORA digital downloads and custom creative commissions.",
};

export default function RefundPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:px-8">
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.08em] text-brand-ink hover:underline underline-offset-4"
      >
        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
        Back to Home
      </Link>

      <h1 className="mt-6 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
        Refund Policy
      </h1>
      <p className="mt-3 text-sm text-muted">
        Digital Deliverables &amp; Custom Creative Commissions
      </p>

      <div className="mt-8 space-y-6 text-sm leading-relaxed text-muted sm:text-base">
        <section className="space-y-2">
          <h2 className="font-display text-lg font-semibold text-ink">
            1. Before Payment
          </h2>
          <p>
            Do not send any payment before receiving direct confirmation from
            ZEDORA. Any unauthorized or unconfirmed transfer outside our
            confirmed order workflow cannot be automatically processed.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-lg font-semibold text-ink">
            2. Ready-Made Digital Packs
          </h2>
          <p>
            Because digital motion graphics packs, skins, and source templates
            cannot be returned once final files are delivered, completed digital
            deliveries are generally non-refundable unless files are corrupted
            or materially defective and cannot be resolved via re-delivery.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-lg font-semibold text-ink">
            3. Custom Commissions
          </h2>
          <p>
            Custom motion graphics and custom character skins include agreed
            revision stages prior to final export. Once production begins after
            confirmation, partial refunds depend on work completed. Contact
            ZEDORA directly if any technical compatibility issue arises.
          </p>
        </section>
      </div>
    </article>
  );
}
