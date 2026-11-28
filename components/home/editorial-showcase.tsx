"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Film, Grid3X3 } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type ShowcaseTab = "motion" | "skins";

const SHOWCASE_CONTENT: Record<
  ShowcaseTab,
  {
    tabLabel: string;
    title: string;
    summary: string;
    imageSrc: string;
    imageAlt: string;
    specs: { label: string; value: string }[];
    ctaLabel: string;
    ctaHref: string;
  }
> = {
  motion: {
    tabLabel: "Motion Graphics Workflow",
    title: "Built for crisp video timelines, not visual clutter.",
    summary:
      "Every ZEDORA motion overlay and transition is delivered with clean frame markers, transparent alpha channels, and balanced pacing across CapCut, Premiere Pro, After Effects, and DaVinci Resolve.",
    imageSrc: "/images/prod-creator-bundle.jpg",
    imageAlt:
      "ZEDORA editorial motion graphics showcase pairing a crimson title card, pixel emblem, and keyframed timeline",
    specs: [
      { label: "Frame Delivery", value: "1080p / 4K · 60 FPS" },
      { label: "Transparency", value: "ProRes 4444 Alpha + Luma Matte" },
      { label: "Customization", value: "Text, Aspect Ratio & Color Accent" },
    ],
    ctaLabel: "Explore Motion Graphics",
    ctaHref: "/shop?category=motion-graphics",
  },
  skins: {
    tabLabel: "Skins & Pixel Templates",
    title: "Original character silhouettes with structured pixel shading.",
    summary:
      "From bespoke character commissions to modular 64x64 template files, every character asset emphasizes silhouette clarity, clean outer-layer depth, and original design licensing.",
    imageSrc: "/images/prod-custom-skin.jpg",
    imageAlt:
      "Original stylized blocky character skin turnaround in slate armor with crimson scarf beside UV texture sheet",
    specs: [
      { label: "Canvas Formats", value: "Classic 64x64 & Slim 64x64" },
      { label: "Source Packs", value: "PNG, Aseprite & Layered PSD" },
      { label: "IP Policy", value: "Original Concepts & Clean Licensing" },
    ],
    ctaLabel: "Explore Skins & Templates",
    ctaHref: "/shop?category=skins-and-templates",
  },
};

export function EditorialShowcase() {
  const [activeTab, setActiveTab] = useState<ShowcaseTab>("motion");
  const current = SHOWCASE_CONTENT[activeTab];

  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-surface shadow-[var(--shadow-subtle)]">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-5 py-4 sm:px-7">
        <div
          role="tablist"
          aria-label="Showcase focus"
          className="inline-flex flex-wrap gap-2"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "motion"}
            onClick={() => setActiveTab("motion")}
            className={cn(
              "inline-flex h-10 items-center gap-2 rounded-lg px-4 text-xs font-semibold uppercase tracking-[0.07em] transition-colors cursor-pointer",
              activeTab === "motion"
                ? "bg-brand text-white"
                : "bg-bg-secondary text-muted hover:text-ink"
            )}
          >
            <Film className="h-3.5 w-3.5" aria-hidden="true" />
            Motion Graphics
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "skins"}
            onClick={() => setActiveTab("skins")}
            className={cn(
              "inline-flex h-10 items-center gap-2 rounded-lg px-4 text-xs font-semibold uppercase tracking-[0.07em] transition-colors cursor-pointer",
              activeTab === "skins"
                ? "bg-brand text-white"
                : "bg-bg-secondary text-muted hover:text-ink"
            )}
          >
            <Grid3X3 className="h-3.5 w-3.5" aria-hidden="true" />
            Skins &amp; Templates
          </button>
        </div>

        <Link
          href="/order"
          className="text-xs font-semibold uppercase tracking-[0.08em] text-brand-ink transition-colors hover:underline underline-offset-4"
        >
          Configure Custom Request
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-border bg-bg-secondary lg:col-span-7 lg:aspect-auto lg:min-h-[420px] lg:border-b-0 lg:border-r">
          <Image
            src={current.imageSrc}
            alt={current.imageAlt}
            fill
            sizes="(max-width: 1024px) 100vw, 58vw"
            className="object-cover"
          />
        </div>

        <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5 lg:p-10">
          <div>
            <h3 className="font-display text-2xl font-semibold leading-tight tracking-tight text-ink sm:text-3xl">
              {current.title}
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
              {current.summary}
            </p>

            <dl className="mt-8 divide-y divide-border border-y border-border">
              {current.specs.map((spec) => (
                <div
                  key={spec.label}
                  className="flex items-center justify-between gap-4 py-3 text-sm"
                >
                  <dt className="text-muted">{spec.label}</dt>
                  <dd className="tabular-nums text-right font-medium text-ink">
                    {spec.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="mt-8">
            <Link
              href={current.ctaHref}
              className={cn(
                buttonVariants({ variant: "primary", size: "lg" }),
                "w-full sm:w-auto"
              )}
            >
              {current.ctaLabel}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
