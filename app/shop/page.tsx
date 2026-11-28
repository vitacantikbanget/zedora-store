import { Suspense } from "react";
import type { Metadata } from "next";
import { ShopCatalog } from "@/components/products/shop-catalog";
import { PRODUCTS } from "@/lib/data/products";

export const metadata: Metadata = {
  title: "Explore Digital Products",
  description:
    "Browse ZEDORA motion graphics packs, original character skins, and pixel-art creator templates with instant client-side filtering.",
};

function ShopFallback() {
  return (
    <div className="space-y-6">
      <div className="h-20 animate-pulse rounded-2xl border border-border bg-bg-secondary" />
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3].map((item) => (
          <div
            key={item}
            className="h-96 animate-pulse rounded-2xl border border-border bg-bg-secondary"
          />
        ))}
      </div>
    </div>
  );
}

export default function ShopPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <header className="animate-zedora-enter max-w-3xl pb-8">
        <h1 className="font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl lg:text-5xl">
          Creative Asset Catalog
        </h1>
        <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
          Filter by category, search formats, or sort by price. Ready-to-order
          commissions and sample development packs are clearly marked before
          you generate an order request.
        </p>
      </header>

      <Suspense fallback={<ShopFallback />}>
        <ShopCatalog products={PRODUCTS} />
      </Suspense>
    </div>
  );
}
