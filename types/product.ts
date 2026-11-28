export type ProductCategorySlug = "motion-graphics" | "skins" | "templates";

export type ProductConfiguratorKind =
  | "motion-graphics"
  | "custom-skin"
  | "ready-digital";

export type ProductAvailability =
  | "available"
  | "limited-slots"
  | "unavailable";

export type ProductDataStatus = "ready" | "sample";

export interface ProductPackage {
  id: string;
  name: string;
  description: string;
  price: number;
  deliveryEstimate: string;
  isCustomQuote?: boolean;
}

export interface ProductPreviewMedia {
  id: string;
  type: "image" | "motion-demo" | "skin-sheet";
  src: string;
  alt: string;
  label: string;
  aspectRatio: "16:10" | "4:3" | "4:5";
}

export interface Product {
  id: string;
  title: string;
  slug: string;
  short_description: string;
  description: string;
  price: number;
  original_price?: number;
  is_starting_price?: boolean;
  pricing_type: "fixed" | "custom";
  category: ProductCategorySlug;
  category_label: string;
  thumbnail: string;
  thumbnail_alt: string;
  preview_media: ProductPreviewMedia[];
  file_formats: string[];
  compatibility: string[];
  license: string;
  availability: ProductAvailability;
  availability_label: string;
  featured: boolean;
  created_at: string;
  whats_included: string[];
  requirements: string[];
  data_status: ProductDataStatus;
  configurator_kind: ProductConfiguratorKind;
  packages?: ProductPackage[];
  motion_preset?: {
    accentColor: string;
    sampleTitle: string;
    sampleSubtitle: string;
    fpsLabel: string;
    durationLabel: string;
  };
  skin_preset?: {
    gridFormat: string;
    paletteHexes: string[];
    layersLabel: string;
  };
}

export interface CategoryDefinition {
  slug: ProductCategorySlug | "all" | "skins-and-templates";
  title: string;
  description: string;
  highlights: string[];
  href: string;
}
