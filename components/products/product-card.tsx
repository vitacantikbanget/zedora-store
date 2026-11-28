"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ShoppingBag } from "lucide-react";
import { useStore } from "@/components/providers/store-provider";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn, formatIDR } from "@/lib/utils";
import type { Product } from "@/types/product";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useStore();

  const hasDiscount =
    typeof product.original_price === "number" &&
    product.original_price > product.price;

  const discountPct = hasDiscount
    ? Math.round(
        ((product.original_price! - product.price) / product.original_price!) *
          100
      )
    : 0;

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-surface transition-all duration-200 hover:-translate-y-0.5 hover:border-border-strong hover:shadow-[var(--shadow-card)]">
      <Link
        href={`/shop/${product.slug}`}
        className="relative block aspect-[16/10] w-full overflow-hidden border-b border-border bg-bg-secondary"
      >
        <Image
          src={product.thumbnail}
          alt={product.thumbnail_alt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-[11px] font-semibold uppercase tracking-[0.09em] text-brand-ink">
            {product.category_label}
          </span>
          <div className="flex items-center gap-1.5">
            {hasDiscount ? (
              <Badge variant="brand">-{discountPct}%</Badge>
            ) : null}
            <Badge variant={product.data_status === "ready" ? "soft" : "outline"}>
              {product.data_status === "ready" ? "Commission" : "Sample"}
            </Badge>
          </div>
        </div>

        <h3 className="mt-3 font-display text-lg font-semibold leading-snug tracking-tight text-ink">
          <Link
            href={`/shop/${product.slug}`}
            className="transition-colors hover:text-brand-ink"
          >
            {product.title}
          </Link>
        </h3>

        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">
          {product.short_description}
        </p>

        <div className="mt-auto pt-5">
          <div className="flex items-baseline justify-between border-t border-border pt-4">
            <div className="flex items-baseline gap-2">
              {product.is_starting_price ? (
                <span className="text-xs font-medium text-muted">From</span>
              ) : null}
              <span className="tabular-nums font-display text-lg font-semibold text-ink">
                {formatIDR(product.price)}
              </span>
              {hasDiscount ? (
                <span className="tabular-nums text-xs text-muted line-through">
                  {formatIDR(product.original_price!)}
                </span>
              ) : null}
            </div>
            <span className="text-xs text-muted">
              {product.availability === "limited-slots"
                ? "Limited slots"
                : "Available"}
            </span>
          </div>

          <div className="mt-4 flex items-center gap-2">
            <Link
              href={`/order?product=${product.slug}`}
              className={cn(
                buttonVariants({ variant: "primary", size: "sm" }),
                "h-10 flex-1"
              )}
            >
              Order
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
            <Link
              href={`/shop/${product.slug}`}
              className={cn(
                buttonVariants({ variant: "outline", size: "sm" }),
                "h-10 px-3.5"
              )}
            >
              Details
            </Link>
            <Button
              variant="secondary"
              size="icon"
              onClick={() => addToCart(product)}
              aria-label={`Add ${product.title} to cart`}
              title="Add to cart"
              className="h-10 w-10 shrink-0"
            >
              <ShoppingBag className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </article>
  );
}
