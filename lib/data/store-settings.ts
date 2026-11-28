export interface ContactChannelConfig {
  id: "whatsapp" | "instagram" | "discord";
  label: string;
  ctaLabel: string;
  handleDisplay: string;
  url: string;
  instructions: string;
  /**
   * Flip to true once the store owner replaces the placeholder destination with a live contact link.
   */
  isConfigured: boolean;
}

export const STORE_SETTINGS = {
  brandName: "ZEDORA",
  monogram: "ZD",
  tagline: "Create Beyond Limits.",
  descriptor: "Digital Creative Store",
  siteUrl: "https://zedora.example",
  supportEmailPlaceholder: "orders@zedora.example",
  operatingHours: "Monday – Saturday, 09:00 – 21:00 WIB (GMT+7)",
  estimatedResponseTime: "Usually responds within 1–4 hours during operating hours",
  currency: "IDR",
  notices: {
    orderNotConfirmed:
      "Your order request has not been confirmed yet. Please wait for a response from ZEDORA before making any payment.",
    manualPaymentNotice:
      "Payment is processed directly with ZEDORA. Please wait for order confirmation before making a payment.",
    customPricingNotice:
      "Final pricing will be confirmed by the ZEDORA team before payment.",
    temporaryRefNotice:
      "Temporary client-side reference only — not a database-backed order ID.",
  },
  channels: {
    whatsapp: {
      id: "whatsapp",
      label: "WhatsApp",
      ctaLabel: "Continue via WhatsApp",
      /** Placeholder digits until the store owner adds their official business WhatsApp number */
      number: "6200000000000",
      handleDisplay: "+62 000-0000-0000 (Placeholder)",
      baseUrl: "https://wa.me/6200000000000",
      instructions:
        "Opens WhatsApp with your generated order summary prefilled. Review the text and send it directly to start seller confirmation.",
      isConfigured: false,
    },
    instagram: {
      id: "instagram",
      label: "Instagram",
      ctaLabel: "Continue via Instagram",
      handleDisplay: "@zedora.store (Placeholder)",
      url: "https://www.instagram.com/zedora.store/",
      instructions:
        "Instagram profile URLs cannot prefill DM text automatically. Copy your order message first, then open Instagram and paste it directly into a Direct Message.",
      isConfigured: false,
    },
    discord: {
      id: "discord",
      label: "Discord",
      ctaLabel: "Continue via Discord",
      handleDisplay: "ZEDORA Studio Server (Placeholder)",
      url: "https://discord.com/",
      instructions:
        "Join the configured Discord workspace, open the #order-requests channel (or designated ticket channel), and paste your copied order message.",
      isConfigured: false,
    },
  },
} as const;

export function buildWhatsAppOrderUrl(orderMessage: string): string {
  const encoded = encodeURIComponent(orderMessage);
  return `${STORE_SETTINGS.channels.whatsapp.baseUrl}?text=${encoded}`;
}
