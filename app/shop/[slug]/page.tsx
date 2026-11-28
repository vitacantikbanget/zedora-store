import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  Check,
  ChevronRight,
  FileCode2,
  Info,
  MonitorCheck,
  Shield,
} from "lucide-react";
import { ProductCard } from "@/components/products/product-card";
import { ProductDetailActions } from "@/components/products/product-detail-actions";
import { ProductPreviewGallery } from "@/components/products/product-preview-gallery";
import { Badge } from "@/components/ui/badge";
import {
  getProductBySlug,
  getRelatedProducts,
  PRODUCTS,
} from "@/lib/data/products";
import { STORE_SETTINGS } from "@/lib/data/store-settings";
import { formatIDR } from "@/lib/utils";

export function generateStaticParams() {
  return PRODUCTS.map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) {
    return {
      title: "Product Not Found",
    };
  }

  return {
    title: product.title,
    description: product.short_description,
    openGraph: {
      title: `${product.title} — ZEDORA`,
      description: product.short_description,
      images: [
        {
          url: product.thumbnail,
          alt: product.thumbnail_alt,
        },
      ],
    },
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const related = getRelatedProducts(product, 3);
  const hasDiscount =
    typeof product.original_price === "number" &&
    product.original_price > product.price;

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="mb-8 flex flex-wrap items-center gap-1.5 text-xs text-muted"
      >
        <Link href="/" className="transition-colors hover:text-ink">
          Home
        </Link>
        <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
        <Link href="/shop" className="transition-colors hover:text-ink">
          Shop
        </Link>
        <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
        <Link
          href={`/shop?category=${product.category}`}
          className="transition-colors hover:text-ink"
        >
          {product.category_label}
        </Link>
        <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
        <span className="font-medium text-ink">{product.title}</span>
      </nav>

      {/* Main Split */}
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-7">
          <ProductPreviewGallery product={product} />
        </div>

        <div className="lg:col-span-5">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="brand">{product.category_label}</Badge>
            <Badge variant={product.data_status === "ready" ? "soft" : "outline"}>
              {product.data_status === "ready"
                ? "Ready for Commission"
                : "Development Sample Pack"}
            </Badge>
            <Badge variant="outline">{product.availability_label}</Badge>
          </div>

          <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            {product.title}
          </h1>

          <div className="mt-5 flex flex-wrap items-baseline gap-3 border-y border-border py-4">
            {product.is_starting_price ? (
              <span className="text-sm font-medium text-muted">
                Starting at
              </span>
            ) : null}
            <span className="tabular-nums font-display text-3xl font-bold text-ink">
              {formatIDR(product.price)}
            </span>
            {hasDiscount ? (
              <span className="tabular-nums text-base text-muted line-through">
                {formatIDR(product.original_price!)}
              </span>
            ) : null}
          </div>

          <p className="mt-5 text-base leading-relaxed text-muted">
            {product.description}
          </p>

          <div className="mt-7">
            <ProductDetailActions product={product} />
          </div>

          {/* Transparent Manual Ordering Notice */}
          <div className="mt-6 rounded-xl border border-border bg-bg-secondary p-4 text-xs leading-relaxed text-muted">
            <div className="flex items-start gap-2.5">
              <Info
                className="mt-0.5 h-4 w-4 shrink-0 text-brand-ink"
                aria-hidden="true"
              />
              <div className="space-y-1.5">
                <p className="font-semibold text-ink">
                  Manual Confirmation &amp; Direct Payment Workflow
                </p>
                <p>{STORE_SETTINGS.notices.manualPaymentNotice}</p>
                {product.pricing_type === "custom" ? (
                  <p>{STORE_SETTINGS.notices.customPricingNotice}</p>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Detailed Specifications */}
      <section className="mt-16 border-t border-border pt-14">
        <h2 className="font-display text-2xl font-bold tracking-tight text-ink">
          Asset Specifications &amp; Licensing
        </h2>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-border bg-surface p-6">
            <div className="flex items-center gap-2.5">
              <Check className="h-4 w-4 text-brand-ink" aria-hidden="true" />
              <h3 className="font-display text-base font-semibold text-ink">
                What&apos;s Included
              </h3>
            </div>
            <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-muted">
              {product.whats_included.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-border bg-surface p-6">
            <div className="flex items-center gap-2.5">
              <FileCode2
                className="h-4 w-4 text-brand-ink"
                aria-hidden="true"
              />
              <h3 className="font-display text-base font-semibold text-ink">
                Supported Formats &amp; Compatibility
              </h3>
            </div>
            <div className="mt-4 space-y-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.08em] text-muted">
                  Deliverable Formats
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {product.file_formats.map((format) => (
                    <Badge key={format} variant="default">
                      {format}
                    </Badge>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.08em] text-muted">
                  Verified Software / Platform Targets
                </p>
                <ul className="mt-2 space-y-1.5 text-sm text-ink">
                  {product.compatibility.map((compat) => (
                    <li key={compat} className="flex items-center gap-2">
                      <MonitorCheck
                        className="h-3.5 w-3.5 text-brand-ink"
                        aria-hidden="true"
                      />
                      <span>{compat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-surface p-6">
            <div className="flex items-center gap-2.5">
              <Shield className="h-4 w-4 text-brand-ink" aria-hidden="true" />
              <h3 className="font-display text-base font-semibold text-ink">
                License Information
              </h3>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              {product.license}
            </p>
          </div>

          <div className="rounded-2xl border border-border bg-surface p-6">
            <div className="flex items-center gap-2.5">
              <Info className="h-4 w-4 text-brand-ink" aria-hidden="true" />
              <h3 className="font-display text-base font-semibold text-ink">
                Requirements
              </h3>
            </div>
            <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-muted">
              {product.requirements.map((req) => (
                <li key={req} className="flex items-start gap-2.5">
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-border-strong"
                    aria-hidden="true"
                  />
                  <span>{req}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Related Products */}
      <section className="mt-16 border-t border-border pt-14">
        <div className="flex items-end justify-between gap-4">
          <h2 className="font-display text-2xl font-bold tracking-tight text-ink">
            Related Digital Products
          </h2>
          <Link
            href="/shop"
            className="text-sm font-semibold text-brand-ink hover:underline underline-offset-4"
          >
            View All
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {related.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      </section>
    </div>
  );
}
