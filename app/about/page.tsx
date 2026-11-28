import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ShieldCheck } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { STORE_SETTINGS } from "@/lib/data/store-settings";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "About ZEDORA",
  description:
    "Creativity Deserves Better Tools. Learn how ZEDORA designs digital assets, motion graphics, and original character skins with personal creator support.",
};

const STUDIO_PILLARS = [
  {
    title: "Built for Working Creators",
    body: "Video editors and Minecraft creators shouldn't have to fight bloated overlays or muddy graphics. ZEDORA assets prioritize clean hierarchy, readable pacing, and practical software delivery.",
  },
  {
    title: "Direct Human Collaboration",
    body: "Every custom motion graphics order and character skin commission goes through a direct conversation before payment so resolution, aspect ratio, color direction, and scope are agreed upfront.",
  },
  {
    title: "Original IP & Licensing Care",
    body: "Custom skins and templates emphasize original character design and structured usage terms. ZEDORA avoids unlicensed asset redistribution and respects intellectual property boundaries.",
  },
];

export default function AboutPage() {
  return (
    <div>
      <section className="border-b border-border bg-bg py-14 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="animate-zedora-enter lg:col-span-6">
              <h1 className="font-display text-4xl font-bold leading-[1.06] tracking-[-0.03em] text-ink sm:text-5xl">
                Creativity Deserves Better Tools.
              </h1>
              <p className="mt-6 text-base leading-relaxed text-muted sm:text-lg">
                ZEDORA is an independent digital creative store dedicated to
                craft-driven creative resources for gamers, Minecraft content
                creators, video editors, and digital designers.
              </p>
              <p className="mt-4 text-base leading-relaxed text-muted">
                Instead of flooding creators with noisy, generic templates, we
                focus on refined motion graphics, original character skins, and
                modular pixel-art templates that elevate storytelling without
                overpowering your voice.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/shop"
                  className={cn(buttonVariants({ variant: "primary", size: "lg" }))}
                >
                  Explore the Store
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/order"
                  className={cn(buttonVariants({ variant: "outline", size: "lg" }))}
                >
                  Configure an Order
                </Link>
              </div>
            </div>

            <div className="animate-zedora-enter lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-border bg-surface shadow-[var(--shadow-card)]">
                <div className="relative aspect-[16/10] w-full">
                  <Image
                    src="/images/prod-creator-bundle.jpg"
                    alt="ZEDORA creative studio presentation combining motion timeline graphics and original pixel character artwork"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-bg-secondary py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
            How ZEDORA Works
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {STUDIO_PILLARS.map((pillar) => (
              <div
                key={pillar.title}
                className="rounded-2xl border border-border bg-surface p-6 sm:p-7"
              >
                <CheckCircle2
                  className="h-5 w-5 text-brand-ink"
                  aria-hidden="true"
                />
                <h3 className="mt-4 font-display text-lg font-semibold text-ink">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted">
                  {pillar.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-bg py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-border bg-surface p-7 sm:p-10">
            <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.08em] text-brand-ink">
                  <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                  <span>Transparent Manual Order Flow</span>
                </div>
                <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
                  Confirmed with ZEDORA Before Any Payment
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                  Configure your motion graphics package, character skin brief,
                  or ready digital selection on the Order page, generate a
                  structured request message, and send it via WhatsApp,
                  Instagram, or Discord. We verify availability and confirm exact
                  pricing directly before sharing official merchant QRIS
                  instructions.
                </p>
                <p className="mt-4 text-xs font-medium text-ink">
                  Operating Hours: {STORE_SETTINGS.operatingHours} ·{" "}
                  {STORE_SETTINGS.estimatedResponseTime}
                </p>
              </div>

              <div className="shrink-0">
                <Link
                  href="/order"
                  className={cn(
                    buttonVariants({ variant: "primary", size: "lg" })
                  )}
                >
                  Open Order Configurator
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
