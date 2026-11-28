import type { ProductCategorySlug } from "./product";

export interface MotionGraphicsCustomization {
  packageId: string;
  packageName: string;
  animationStyle: string;
  resolution: "1920x1080" | "3840x2160" | "1080x1920";
  aspectRatio: "16:9" | "9:16" | "1:1";
  editingSoftware:
    | "CapCut"
    | "Adobe Premiere Pro"
    | "Adobe After Effects"
    | "DaVinci Resolve";
  mainColor: string;
  customText: string;
}

export interface CustomSkinCustomization {
  packageId: string;
  packageName: string;
  characterName: string;
  referenceNote: string;
  referenceFileName?: string;
  preferredStyle: "Classic 64x64 (Wide)" | "Slim 64x64 (Alex)" | "HD 128x128 (Bedrock/Modded)";
  colorPalette: string;
  outfitDescription: string;
}

export interface ReadyDigitalCustomization {
  packageId: string;
  packageName: string;
  quantity: number;
}

export interface OrderCartItemInput {
  productId: string;
  productTitle: string;
  productSlug: string;
  category: ProductCategorySlug;
  packageId: string;
  packageName: string;
  unitPrice: number;
  quantity: number;
  pricingType: "fixed" | "custom";
}

export interface CartItem {
  id: string;
  productId: string;
  slug: string;
  title: string;
  category: ProductCategorySlug;
  categoryLabel: string;
  thumbnail: string;
  packageId: string;
  packageName: string;
  unitPrice: number;
  pricingType: "fixed" | "custom";
  quantity: number;
}

export interface GeneratedOrderResult {
  orderReference: string;
  message: string;
  generatedAtIso: string;
  estimatedTotal: number;
  requiresSellerConfirmation: boolean;
}
