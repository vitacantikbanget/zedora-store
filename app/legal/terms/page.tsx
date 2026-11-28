import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Licensing terms, custom commission guidelines, and manual ordering conditions for ZEDORA digital assets.",
};

export default function TermsPage() {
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
        Terms of Service
      </h1>
      <p className="mt-3 text-sm text-muted">
        Last updated for Phase 1 Static Storefront Release
      </p>

      <div className="mt-8 space-y-6 text-sm leading-relaxed text-muted sm:text-base">
        <section className="space-y-2">
          <h2 className="font-display text-lg font-semibold text-ink">
            1. Manual Order &amp; Confirmation Process
          </h2>
          <p>
            Generating an order summary or opening a WhatsApp, Instagram, or
            Discord link from this website does not automatically confirm,
            submit, or pay for an order. All orders and custom pricing are
            subject to direct review and confirmation by ZEDORA.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-lg font-semibold text-ink">
            2. Digital Asset Licensing
          </h2>
          <p>
            Unless agreed otherwise in writing, ZEDORA motion graphics packs,
            character skins, and pixel templates grant a non-exclusive creator
            license for your channels, broadcasts, and projects. Reselling,
            repackaging, or redistributing raw source files or templates as your
            own asset pack is prohibited.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-lg font-semibold text-ink">
            3. Intellectual Property in Custom Commissions
          </h2>
          <p>
            Custom character skins and motion graphics briefs must respect
            applicable intellectual property rights. ZEDORA focuses on original
            character concepts and creative direction and reserves the right to
            decline commissions that infringe third-party trademarks or
            copyrighted properties.
          </p>
        </section>
      </div>
    </article>
  );
}
