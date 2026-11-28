"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, ShoppingBag, Trash2, ArrowRight } from "lucide-react";
import { useStore } from "@/components/providers/store-provider";
import { Button, buttonVariants } from "@/components/ui/button";
import { Sheet } from "@/components/ui/sheet";
import { cn, formatIDR } from "@/lib/utils";

export function CartDrawer() {
  const {
    cart,
    cartCount,
    cartSubtotal,
    isCartOpen,
    setIsCartOpen,
    removeFromCart,
    updateCartQuantity,
    clearCart,
  } = useStore();

  const hasCustomItems = cart.some((item) => item.pricingType === "custom");

  return (
    <Sheet
      open={isCartOpen}
      onOpenChange={setIsCartOpen}
      title={`Your Cart (${cartCount})`}
      description="Stored locally in your browser for manual order preparation."
      side="right"
    >
      {cart.length === 0 ? (
        <div className="flex h-full flex-col items-center justify-center py-14 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-full border border-border bg-bg-secondary text-muted">
            <ShoppingBag className="h-5 w-5" />
          </div>
          <h3 className="mt-4 font-display text-base font-semibold text-ink">
            Your cart is empty
          </h3>
          <p className="mt-1.5 max-w-xs text-sm leading-relaxed text-muted">
            Explore Motion Graphics packs or Skins &amp; Templates to assemble your
            manual order request.
          </p>
          <Link
            href="/shop"
            onClick={() => setIsCartOpen(false)}
            className={cn(buttonVariants({ variant: "primary" }), "mt-6")}
          >
            Browse Catalog
          </Link>
        </div>
      ) : (
        <div className="flex min-h-full flex-col justify-between gap-6">
          <ul className="divide-y divide-border">
            {cart.map((item) => (
              <li key={item.id} className="flex gap-3.5 py-4 first:pt-0">
                <div className="relative h-18 w-24 shrink-0 overflow-hidden rounded-lg border border-border bg-bg-secondary">
                  <Image
                    src={item.thumbnail}
                    alt={item.title}
                    fill
                    sizes="96px"
                    className="object-cover"
                  />
                </div>
                <div className="flex min-w-0 flex-1 flex-col justify-between">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <Link
                        href={`/shop/${item.slug}`}
                        onClick={() => setIsCartOpen(false)}
                        className="block truncate text-sm font-semibold text-ink hover:text-brand-ink"
                      >
                        {item.title}
                      </Link>
                      <p className="mt-0.5 text-xs text-muted">
                        {item.packageName}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeFromCart(item.id)}
                      aria-label={`Remove ${item.title} from cart`}
                      className="rounded-md p-1.5 text-muted transition-colors hover:bg-bg-secondary hover:text-brand-ink"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <div className="mt-3 flex items-center justify-between gap-2">
                    <div className="inline-flex items-center rounded-lg border border-border bg-bg-secondary">
                      <button
                        type="button"
                        onClick={() =>
                          updateCartQuantity(item.id, item.quantity - 1)
                        }
                        aria-label={`Decrease quantity of ${item.title}`}
                        className="flex h-8 w-8 items-center justify-center text-ink transition-colors hover:text-brand-ink"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="tabular-nums min-w-7 text-center text-xs font-medium text-ink">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          updateCartQuantity(item.id, item.quantity + 1)
                        }
                        aria-label={`Increase quantity of ${item.title}`}
                        className="flex h-8 w-8 items-center justify-center text-ink transition-colors hover:text-brand-ink"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <span className="tabular-nums text-sm font-semibold text-ink">
                      {formatIDR(item.unitPrice * item.quantity)}
                    </span>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          <div className="border-t border-border pt-5">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted">Estimated Subtotal</span>
              <span className="tabular-nums font-display text-lg font-semibold text-ink">
                {formatIDR(cartSubtotal)}
              </span>
            </div>

            {hasCustomItems ? (
              <p className="mt-2 text-xs leading-relaxed text-muted">
                Includes customizable items. Final pricing will be confirmed by
                the ZEDORA team before payment.
              </p>
            ) : (
              <p className="mt-2 text-xs leading-relaxed text-muted">
                Manual verification &amp; direct seller confirmation take place on
                the Order page.
              </p>
            )}

            <div className="mt-5 flex flex-col gap-2.5">
              <Link
                href="/order?from=cart"
                onClick={() => setIsCartOpen(false)}
                className={cn(
                  buttonVariants({ variant: "primary", size: "lg" }),
                  "w-full"
                )}
              >
                Prepare Order Request
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Button
                variant="outline"
                size="md"
                onClick={clearCart}
                className="w-full"
              >
                Clear Cart
              </Button>
            </div>
          </div>
        </div>
      )}
    </Sheet>
  );
}
