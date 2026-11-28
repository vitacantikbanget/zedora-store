"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, ShoppingBag } from "lucide-react";
import { useStore } from "@/components/providers/store-provider";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn, formatIDR } from "@/lib/utils";
import type { Product } from "@/types/product";

interface ProductDetailActionsProps {
  product: Product;
}

export function ProductDetailActions({ product }: ProductDetailActionsProps) {
  const { addToCart, setIsCartOpen } = useStore();
  const [selectedPackageId, setSelectedPackageId] = useState(
    product.packages?.[0]?.id ?? "default"
  );

  const activePackage =
    product.packages?.find((pkg) => pkg.id === selectedPackageId) ??
    product.packages?.[0];

  const activePrice = activePackage?.price ?? product.price;
  const activePackageName = activePackage?.name ?? "Standard Edition";

  return (
    <div className="space-y-6">
      {product.packages && product.packages.length > 0 ? (
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.09em] text-muted">
            Select Package / Edition
          </p>
          <div className="mt-3 grid grid-cols-1 gap-2.5">
            {product.packages.map((pkg) => {
              const selected = pkg.id === activePackage?.id;
              return (
                <button
                  key={pkg.id}
                  type="button"
                  onClick={() => setSelectedPackageId(pkg.id)}
                  className={cn(
                    "flex items-start justify-between gap-4 rounded-xl border p-4 text-left transition-all cursor-pointer",
                    selected
                      ? "border-brand bg-brand-soft/45"
                      : "border-border bg-surface hover:border-border-strong"
                  )}
                >
                  <div>
                    <p className="text-sm font-semibold text-ink">{pkg.name}</p>
                    <p className="mt-1 text-xs leading-relaxed text-muted">
                      {pkg.description}
                    </p>
                    <p className="mt-1.5 text-[11px] font-medium text-muted">
                      {pkg.deliveryEstimate}
                    </p>
                  </div>
                  <span className="tabular-nums shrink-0 font-display text-sm font-semibold text-ink">
                    {formatIDR(pkg.price)}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      ) : null}

      <div className="flex flex-col gap-3 sm:flex-row">
        <Link
          href={`/order?product=${product.slug}${
            activePackage ? `&package=${encodeURIComponent(activePackage.id)}` : ""
          }`}
          className={cn(
            buttonVariants({ variant: "primary", size: "lg" }),
            "flex-1"
          )}
        >
          {product.configurator_kind === "ready-digital"
            ? "Order This Product"
            : "Customize & Order"}
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>

        <Button
          variant="outline"
          size="lg"
          onClick={() => {
            addToCart(product, {
              packageId: activePackage?.id ?? "default",
              packageName: activePackageName,
              unitPrice: activePrice,
              quantity: 1,
            });
            setIsCartOpen(true);
          }}
          className="sm:w-auto"
        >
          <ShoppingBag className="h-4 w-4" aria-hidden="true" />
          Add to Cart
        </Button>
      </div>
    </div>
  );
}
