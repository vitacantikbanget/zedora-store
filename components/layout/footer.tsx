import Link from "next/link";
import { ZdLogo } from "@/components/brand/zd-logo";
import { STORE_SETTINGS } from "@/lib/data/store-settings";

export function Footer() {
  return (
    <footer className="border-t border-border bg-bg-secondary text-ink">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link href="/" className="inline-block">
              <ZdLogo size="md" />
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
              Independent digital creative store crafting motion graphics,
              original character skins, and structured templates for creators,
              editors, and gamers.
            </p>
            <p className="mt-4 text-xs font-medium text-ink">
              {STORE_SETTINGS.operatingHours}
            </p>
            <p className="mt-1 text-xs text-muted">
              {STORE_SETTINGS.estimatedResponseTime}
            </p>
          </div>

          <div className="lg:col-span-2">
            <h2 className="text-xs font-semibold uppercase tracking-[0.12em] text-ink">
              Explore
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-muted">
              <li>
                <Link href="/" className="transition-colors hover:text-ink">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/shop" className="transition-colors hover:text-ink">
                  Explore / Shop
                </Link>
              </li>
              <li>
                <Link href="/about" className="transition-colors hover:text-ink">
                  About ZEDORA
                </Link>
              </li>
              <li>
                <Link href="/order" className="transition-colors hover:text-ink">
                  Order Configurator
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="text-xs font-semibold uppercase tracking-[0.12em] text-ink">
              Categories
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-muted">
              <li>
                <Link
                  href="/shop?category=motion-graphics"
                  className="transition-colors hover:text-ink"
                >
                  Motion Graphics
                </Link>
              </li>
              <li>
                <Link
                  href="/shop?category=skins"
                  className="transition-colors hover:text-ink"
                >
                  Character Skins
                </Link>
              </li>
              <li>
                <Link
                  href="/shop?category=templates"
                  className="transition-colors hover:text-ink"
                >
                  Pixel Templates
                </Link>
              </li>
              <li>
                <Link
                  href="/shop?category=skins-and-templates"
                  className="transition-colors hover:text-ink"
                >
                  Skins &amp; Templates
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="text-xs font-semibold uppercase tracking-[0.12em] text-ink">
              Customer Support
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-muted">
              <li>
                <Link href="/order" className="transition-colors hover:text-ink">
                  Manual Order &amp; Contact Channels
                </Link>
              </li>
              <li>
                <a
                  href={STORE_SETTINGS.channels.whatsapp.baseUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-ink"
                >
                  WhatsApp ({STORE_SETTINGS.channels.whatsapp.isConfigured ? "Active" : "Placeholder"})
                </a>
              </li>
              <li>
                <a
                  href={STORE_SETTINGS.channels.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-ink"
                >
                  Instagram ({STORE_SETTINGS.channels.instagram.isConfigured ? STORE_SETTINGS.channels.instagram.handleDisplay : "Placeholder"})
                </a>
              </li>
              <li>
                <a
                  href={STORE_SETTINGS.channels.discord.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-ink"
                >
                  Discord ({STORE_SETTINGS.channels.discord.isConfigured ? "Active" : "Placeholder"})
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-border pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; 2026 {STORE_SETTINGS.brandName}. All
            rights reserved. &ldquo;{STORE_SETTINGS.tagline}&rdquo;
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <Link
              href="/legal/terms"
              className="transition-colors hover:text-ink"
            >
              Terms of Service
            </Link>
            <Link
              href="/legal/privacy"
              className="transition-colors hover:text-ink"
            >
              Privacy Policy
            </Link>
            <Link
              href="/legal/refund"
              className="transition-colors hover:text-ink"
            >
              Refund Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
