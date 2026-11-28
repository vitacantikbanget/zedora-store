import { Suspense } from "react";
import type { Metadata } from "next";
import { OrderConfigurator } from "@/components/order/order-configurator";
import { STORE_SETTINGS } from "@/lib/data/store-settings";

export const metadata: Metadata = {
  title: "Configure & Place Manual Order",
  description:
    "Configure ZEDORA motion graphics packages or custom character skin briefs, generate a structured order message, and send directly via WhatsApp, Instagram, or Discord.",
};

function OrderFallback() {
  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
      <div className="h-[520px] animate-pulse rounded-2xl border border-border bg-bg-secondary lg:col-span-7" />
      <div className="h-[420px] animate-pulse rounded-2xl border border-border bg-bg-secondary lg:col-span-5" />
    </div>
  );
}

export default function OrderPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <header className="animate-zedora-enter max-w-3xl pb-8">
        <h1 className="font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl lg:text-5xl">
          Manual Order Configurator
        </h1>
        <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
          Configure your digital product or commission details below, generate a
          formatted request message, and send it directly to ZEDORA.{" "}
          <span className="font-medium text-ink">
            {STORE_SETTINGS.operatingHours}
          </span>
          .
        </p>
      </header>

      <Suspense fallback={<OrderFallback />}>
        <OrderConfigurator />
      </Suspense>
    </div>
  );
}
