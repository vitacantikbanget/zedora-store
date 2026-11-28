import type { CategoryDefinition } from "@/types/product";

export const SHOP_CATEGORIES: CategoryDefinition[] = [
  {
    slug: "all",
    title: "All Products",
    description:
      "Complete catalog of motion graphics packs, character skins, and creator templates.",
    highlights: ["Motion Graphics", "Character Skins", "Pixel Templates"],
    href: "/shop",
  },
  {
    slug: "motion-graphics",
    title: "Motion Graphics",
    description:
      "Minecraft-inspired kinetic title animations, rhythmic transitions, and modular stream overlays engineered for video editors.",
    highlights: [
      "Animated Overlays",
      "Video Transitions",
      "Title Animations",
      "Editing Resources",
    ],
    href: "/shop?category=motion-graphics",
  },
  {
    slug: "skins",
    title: "Skins",
    description:
      "Original character skins and custom design commissions crafted with clean pixel shading and IP-safe originality.",
    highlights: [
      "Custom Character Commissions",
      "Classic & Slim Variants",
      "Original Palette Design",
    ],
    href: "/shop?category=skins",
  },
  {
    slug: "templates",
    title: "Templates",
    description:
      "Layered pixel-art character templates, shading guides, and bundled creator workflows built to accelerate original design.",
    highlights: [
      "Layered Pixel Templates",
      "Outfit & Shading Guides",
      "Creator Starter Suites",
    ],
    href: "/shop?category=templates",
  },
];

export const HOMEPAGE_FEATURED_CATEGORIES: CategoryDefinition[] = [
  {
    slug: "motion-graphics",
    title: "Motion Graphics",
    description:
      "Precision animated overlays, geometric transitions, and editorial title animations built for gaming edits, storytelling timelines, and streams.",
    highlights: [
      "Animated overlays",
      "Video transitions",
      "Title animations",
      "Editing resources",
    ],
    href: "/shop?category=motion-graphics",
  },
  {
    slug: "skins-and-templates",
    title: "Skins & Templates",
    description:
      "Original character skins, structured pixel-art templates, and tailored character commissions produced under clear licensing guidelines.",
    highlights: [
      "Character skins",
      "Pixel art templates",
      "Custom character designs",
    ],
    href: "/shop?category=skins-and-templates",
  },
];
