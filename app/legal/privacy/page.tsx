import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How ZEDORA handles client-side browser convenience preferences and direct manual contact inquiries.",
};

export default function PrivacyPage() {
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
        Privacy Policy
      </h1>
      <p className="mt-3 text-sm text-muted">
        Phase 1 Static Storefront — No Server-Side User Accounts or Database
      </p>

      <div className="mt-8 space-y-6 text-sm leading-relaxed text-muted sm:text-base">
        <section className="space-y-2">
          <h2 className="font-display text-lg font-semibold text-ink">
            1. Local Browser Storage Only
          </h2>
          <p>
            This storefront does not collect or store customer information on a
            backend database. Your shopping cart contents and light/dark theme
            preference are stored solely in your own browser&apos;s{" "}
            <code className="rounded bg-bg-secondary px-1.5 py-0.5 font-mono text-xs text-ink">
              localStorage
            </code>{" "}
            for convenience and can be cleared anytime.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-lg font-semibold text-ink">
            2. Order Configurator &amp; Reference Files
          </h2>
          <p>
            Details you enter on the Order page (such as your name, custom text,
            or a local character reference file preview) remain strictly inside
            your browser session until you manually copy and send your order
            message through WhatsApp, Instagram, or Discord.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-lg font-semibold text-ink">
            3. Direct Channel Conversations
          </h2>
          <p>
            Once you message ZEDORA directly on a third-party messaging platform,
            your communication is handled according to that platform&apos;s
            privacy terms and strictly for order confirmation and delivery.
          </p>
        </section>
      </div>
    </article>
  );
}
