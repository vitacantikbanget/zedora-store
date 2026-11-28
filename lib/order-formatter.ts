import { STORE_SETTINGS } from "@/lib/data/store-settings";
import { formatIDR } from "@/lib/utils";
import type {
  CartItem,
  CustomSkinCustomization,
  GeneratedOrderResult,
  MotionGraphicsCustomization,
  ReadyDigitalCustomization,
} from "@/types/order";
import type { Product } from "@/types/product";

/**
 * Generates a non-persistent, human-readable temporary reference ID on the client.
 */
export function generateTemporaryOrderReference(): string {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let code = "";
  for (let i = 0; i < 6; i += 1) {
    code += alphabet[Math.floor(Math.random() * alphabet.length)];
  }
  return `ZD-${code}`;
}

export interface BuildOrderMessageParams {
  orderReference: string;
  customerName: string;
  mode: "single" | "cart";
  product?: Product;
  motionOptions?: MotionGraphicsCustomization;
  skinOptions?: CustomSkinCustomization;
  readyOptions?: ReadyDigitalCustomization;
  cartItems?: CartItem[];
  additionalNotes: string;
}

/**
 * Formats a clean, structured human-readable order request suitable for WhatsApp, Instagram DM, or Discord.
 */
export function buildOrderMessage(
  params: BuildOrderMessageParams
): GeneratedOrderResult {
  const {
    orderReference,
    customerName,
    mode,
    product,
    motionOptions,
    skinOptions,
    readyOptions,
    cartItems = [],
    additionalNotes,
  } = params;

  const cleanName = customerName.trim() || "Customer";
  const cleanNotes = additionalNotes.trim() || "None";

  if (mode === "cart" && cartItems.length > 0) {
    const subtotal = cartItems.reduce(
      (sum, item) => sum + item.unitPrice * item.quantity,
      0
    );
    const hasCustomQuote = cartItems.some(
      (item) => item.pricingType === "custom"
    );

    const itemLines = cartItems.map(
      (item, idx) =>
        `${idx + 1}. ${item.title} (${item.packageName}) x${item.quantity} — ${formatIDR(
          item.unitPrice * item.quantity
        )}`
    );

    const lines = [
      "ZEDORA — ORDER REQUEST",
      "",
      `Order Reference: ${orderReference}`,
      `(${STORE_SETTINGS.notices.temporaryRefNotice})`,
      "",
      "Customer:",
      `Name: ${cleanName}`,
      "",
      "Selected Products (Cart):",
      ...itemLines,
      "",
      "Additional Notes:",
      cleanNotes,
      "",
      "Estimated Price:",
      hasCustomQuote
        ? `${formatIDR(subtotal)} (Subject to seller confirmation)`
        : formatIDR(subtotal),
      "",
      "Status:",
      "Waiting for Seller Confirmation",
    ];

    return {
      orderReference,
      message: lines.join("\n"),
      generatedAtIso: new Date().toISOString(),
      estimatedTotal: subtotal,
      requiresSellerConfirmation: hasCustomQuote,
    };
  }

  if (!product) {
    return {
      orderReference,
      message: "",
      generatedAtIso: new Date().toISOString(),
      estimatedTotal: 0,
      requiresSellerConfirmation: true,
    };
  }

  let selectedPackageName = "Standard";
  let unitPrice = product.price;
  let quantity = 1;
  let requiresConfirmation = product.pricing_type === "custom";
  const customizationLines: string[] = [];

  if (product.configurator_kind === "motion-graphics" && motionOptions) {
    const pkg = product.packages?.find((p) => p.id === motionOptions.packageId);
    selectedPackageName = pkg?.name ?? motionOptions.packageName;
    unitPrice = pkg?.price ?? product.price;
    if (pkg?.isCustomQuote) {
      requiresConfirmation = true;
    }

    customizationLines.push(
      `- Resolution: ${motionOptions.resolution}`,
      `- Aspect Ratio: ${motionOptions.aspectRatio}`,
      `- Editing Software: ${motionOptions.editingSoftware}`,
      `- Animation Style: ${motionOptions.animationStyle}`,
      `- Main Color: ${motionOptions.mainColor || "Brand Red"}`,
      `- Custom Text: ${motionOptions.customText.trim() || "None specified"}`
    );
  } else if (product.configurator_kind === "custom-skin" && skinOptions) {
    const pkg = product.packages?.find((p) => p.id === skinOptions.packageId);
    selectedPackageName = pkg?.name ?? skinOptions.packageName;
    unitPrice = pkg?.price ?? product.price;
    requiresConfirmation = true;

    customizationLines.push(
      `- Character Name: ${skinOptions.characterName.trim() || "Not specified"}`,
      `- Preferred Style: ${skinOptions.preferredStyle}`,
      `- Color Palette: ${skinOptions.colorPalette.trim() || "Not specified"}`,
      `- Outfit Description: ${skinOptions.outfitDescription.trim() || "Not specified"}`,
      `- Reference Info: ${
        skinOptions.referenceFileName
          ? `${skinOptions.referenceFileName} (will send directly in chat)`
          : skinOptions.referenceNote.trim() || "None attached"
      }`
    );
  } else if (readyOptions) {
    const pkg = product.packages?.find((p) => p.id === readyOptions.packageId);
    selectedPackageName = pkg?.name ?? readyOptions.packageName;
    unitPrice = pkg?.price ?? product.price;
    quantity = Math.max(1, readyOptions.quantity);
  }

  const estimatedTotal = unitPrice * quantity;

  const lines = [
    "ZEDORA — ORDER REQUEST",
    "",
    `Order Reference: ${orderReference}`,
    `(${STORE_SETTINGS.notices.temporaryRefNotice})`,
    "",
    "Customer:",
    `Name: ${cleanName}`,
    "",
    "Product:",
    product.title,
    "",
    "Package:",
    selectedPackageName,
    ...(quantity > 1 ? [`Quantity: ${quantity}`] : []),
    ...(customizationLines.length > 0
      ? ["", "Customization:", ...customizationLines]
      : []),
    "",
    "Additional Notes:",
    cleanNotes,
    "",
    "Estimated Price:",
    requiresConfirmation
      ? `${formatIDR(estimatedTotal)} (Final pricing will be confirmed by ZEDORA before payment)`
      : formatIDR(estimatedTotal),
    "",
    "Status:",
    "Waiting for Seller Confirmation",
  ];

  return {
    orderReference,
    message: lines.join("\n"),
    generatedAtIso: new Date().toISOString(),
    estimatedTotal,
    requiresSellerConfirmation: requiresConfirmation,
  };
}
