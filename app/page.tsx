import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  Layers,
  MessageSquare,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { EditorialShowcase } from "@/components/home/editorial-showcase";
import { ProductCard } from "@/components/products/product-card";
import { buttonVariants } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { HOMEPAGE_FEATURED_CATEGORIES } from "@/lib/data/categories";
import { PRODUCTS } from "@/lib/data/products";
import { STORE_SETTINGS } from "@/lib/data/store-settings";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "ZEDORA — Create Beyond Limits. | Digital Creative Store",
  description:
    "Discover creative digital assets designed for creators, editors, and gamers. Minecraft-inspired motion graphics, original character skins, and creator templates.",
};

const WHY_CHOOSE_ITEMS = [
  {
    icon: Sparkles,
    title: "Carefully Crafted",
    description:
      "Quality-focused creative resources engineered with clean geometry, disciplined typography, and crisp frame timing.",
  },
  {
    icon: Layers,
    title: "Creator Friendly",
    description:
      "Designed for practical creative workflows across CapCut, Premiere Pro, After Effects, DaVinci Resolve, and pixel editors.",
  },
  {
    icon: MessageSquare,
    title: "Personal Support",
    description:
      "Direct communication with the seller for custom briefs, revisions, format guidance, and confirmed delivery.",
  },
  {
    icon: ShieldCheck,
    title: "Original Creativity",
    description:
      "A commitment to original concepts, transparent licensing terms, and properly cleared digital deliverables.",
  },
];

export default function HomePage() {
  const featuredProducts = PRODUCTS.filter((product) => product.featured).slice(
    0,
    6
  );

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-border bg-bg">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="animate-zedora-enter lg:col-span-6">
              <h1 className="font-display text-4xl font-bold leading-[1.03] tracking-[-0.03em] text-ink sm:text-5xl lg:text-[3.85rem]">
                Create Beyond Limits.
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
                Discover creative digital assets designed for creators, editors,
                and gamers. Bring your ideas to life with resources made to
                inspire.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Link
                  id="hero-primary-cta"
                  href="/shop"
                  className={cn(
                    buttonVariants({ variant: "primary", size: "lg" }),
                    "w-full sm:w-auto"
                  )}
                >
                  Explore Collection
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/about"
                  className={cn(
                    buttonVariants({ variant: "outline", size: "lg" }),
                    "w-full sm:w-auto"
                  )}
                >
                  Discover ZEDORA
                </Link>
              </div>
            </div>

            {/* Clean Streamlined 2-Frame Showcase */}
            <div className="animate-zedora-enter-delay-1 lg:col-span-6">
              <div className="grid grid-cols-12 gap-3 sm:gap-4">
                <div className="col-span-12 overflow-hidden rounded-2xl border border-border bg-[#222222] shadow-[var(--shadow-card)]">
                  <div className="relative aspect-[16/9] w-full">
                    <Image
                      src="/images/hero-motion-frame.jpg"
                      alt="ZEDORA modular motion graphics lower-third overlay preview"
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 48vw"
                      className="object-cover"
                    />
                  </div>
                </div>

                <div className="col-span-5 overflow-hidden rounded-2xl border border-border bg-surface shadow-[var(--shadow-subtle)]">
                  <div className="relative aspect-[4/5] w-full">
                    <Image
                      src="/images/hero-skin-sheet.jpg"
                      alt="Original blocky character skin design turnaround and color guide"
                      fill
                      priority
                      sizes="(max-width: 1024px) 42vw, 20vw"
                      className="object-cover"
                    />
                  </div>
                </div>

                <div className="col-span-7 overflow-hidden rounded-2xl border border-border bg-surface shadow-[var(--shadow-subtle)]">
                  <div className="relative h-full min-h-[160px] w-full">
                    <Image
                      src="/images/prod-creator-bundle.jpg"
                      alt="ZEDORA creator toolkit showing title overlay, pixel emblem, and timeline"
                      fill
                      sizes="(max-width: 1024px) 58vw, 28vw"
                      className="object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Categories */}
      <section className="border-b border-border bg-bg-secondary py-16 sm:py-20 lg:py-24">
        <Reveal className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                Two Core Creative Disciplines
              </h2>
              <p className="mt-3 text-base leading-relaxed text-muted">
                Focused digital resources shaped specifically for video timelines
                and original character identity.
              </p>
            </div>
            <Link
              href="/shop"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-ink hover:underline underline-offset-4"
            >
              View Full Catalog
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {HOMEPAGE_FEATURED_CATEGORIES.map((cat, idx) => {
              const isMotion = idx === 0;
              return (
                <article
                  key={cat.slug}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-surface transition-all duration-200 hover:border-border-strong hover:shadow-[var(--shadow-card)]"
                >
                  <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-border bg-bg">
                    <Image
                      src={
                        isMotion
                          ? "/images/prod-voxel-transitions.jpg"
                          : "/images/prod-custom-skin.jpg"
                      }
                      alt={
                        isMotion
                          ? "Motion Graphics geometric voxel wipe frames"
                          : "Original pixel-art character skin turnaround and UV layout"
                      }
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                    <div>
                      <h3 className="font-display text-2xl font-semibold tracking-tight text-ink">
                        {cat.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                        {cat.description}
                      </p>

                      <ul className="mt-6 grid grid-cols-1 gap-2 sm:grid-cols-2">
                        {cat.highlights.map((highlight) => (
                          <li
                            key={highlight}
                            className="flex items-center gap-2 text-sm font-medium text-ink"
                          >
                            <Check
                              className="h-4 w-4 shrink-0 text-brand-ink"
                              aria-hidden="true"
                            />
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-8 border-t border-border pt-4">
                      <Link
                        href={cat.href}
                        className={cn(
                          buttonVariants({ variant: "outline", size: "md" }),
                          "w-full sm:w-auto"
                        )}
                      >
                        Browse {cat.title}
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </Reveal>
      </section>

      {/* Featured Products */}
      <section className="border-b border-border bg-bg py-16 sm:py-20 lg:py-24">
        <Reveal className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                Featured Digital Assets
              </h2>
              <p className="mt-3 text-base leading-relaxed text-muted">
                Ready-to-configure commissions and catalog packs built for
                immediate manual ordering. Sample packs are clearly labeled.
              </p>
            </div>
            <Link
              href="/shop"
              className={cn(
                buttonVariants({ variant: "secondary", size: "md" }),
                "w-full sm:w-auto"
              )}
            >
              Explore All ({PRODUCTS.length})
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </Reveal>
      </section>

      {/* Editorial Visual Showcase */}
      <section className="border-b border-border bg-bg-secondary py-16 sm:py-20 lg:py-24">
        <Reveal className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 max-w-2xl">
            <h2 className="font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              Crafted in Every Frame &amp; Pixel
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted">
              Inspect how ZEDORA pairs disciplined editorial layout with
              gaming-ready deliverables.
            </p>
          </div>

          <EditorialShowcase />
        </Reveal>
      </section>

      {/* Why Choose ZEDORA */}
      <section className="border-b border-border bg-bg py-16 sm:py-20 lg:py-24">
        <Reveal className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              Why Creators Choose ZEDORA
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted">
              Built as an independent creative store where every asset is
              reviewed directly with the person crafting it.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 divide-y divide-border overflow-hidden rounded-2xl border border-border bg-surface sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
            {WHY_CHOOSE_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="flex flex-col justify-between p-6 sm:border-b sm:border-border sm:p-7 odd:sm:border-r lg:border-b-0 lg:odd:border-r-0"
                >
                  <div>
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-bg-secondary text-brand-ink">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <h3 className="mt-5 font-display text-lg font-semibold tracking-tight text-ink">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-muted">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>
      </section>

      {/* Community Section */}
      <section className="bg-bg py-16 sm:py-20 lg:py-24">
        <Reveal className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-8 rounded-2xl border border-border bg-bg-secondary p-8 sm:p-10 lg:flex-row lg:items-center lg:p-14">
            <div className="max-w-xl">
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                Stay Inspired. Create More.
              </h2>
              <p className="mt-3 text-base leading-relaxed text-muted">
                Follow ZEDORA for new releases, creative resources, and
                exclusive collections.
              </p>
              <p className="mt-3 text-xs text-muted">
                Direct contact channels use placeholder links until store owner
                details are finalized in store settings.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a
                href={STORE_SETTINGS.channels.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  buttonVariants({ variant: "primary", size: "lg" })
                )}
              >
                Instagram
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={STORE_SETTINGS.channels.discord.url}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" })
                )}
              >
                Discord Community
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <Link
                href="/order"
                className={cn(
                  buttonVariants({ variant: "secondary", size: "lg" })
                )}
              >
                Start Order Request
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
