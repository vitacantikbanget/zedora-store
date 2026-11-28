import type { Product } from "@/types/product";

export const PRODUCTS: Product[] = [
  {
    id: "zd-mg-custom-01",
    title: "Custom Motion Graphics Package",
    slug: "custom-motion-graphics-package",
    short_description:
      "Bespoke Minecraft-inspired title sequences, lower-thirds, and custom animated overlays tailored to your channel identity.",
    description:
      "Commission custom-built motion graphics tailored to your exact video format, pacing, and brand color palette. Every package is exported cleanly with transparent alpha channels or ready-to-drop compositing layers so you can focus on editing instead of keyframing from scratch.",
    price: 39000,
    is_starting_price: true,
    pricing_type: "custom",
    category: "motion-graphics",
    category_label: "Motion Graphics",
    thumbnail: "/images/hero-motion-frame.jpg",
    thumbnail_alt:
      "Custom Motion Graphics Package showcase showing a minimalist dark obsidian lower-third title card with a crimson indicator bar",
    preview_media: [
      {
        id: "mg-custom-hero",
        type: "image",
        src: "/images/hero-motion-frame.jpg",
        alt: "Minimalist motion graphics lower-third overlay preview on dark canvas",
        label: "Title & Overlay Frame",
        aspectRatio: "16:10",
      },
      {
        id: "mg-custom-demo",
        type: "motion-demo",
        src: "/images/prod-crimson-titles.jpg",
        alt: "Interactive kinetic typography preview player",
        label: "Interactive Timing Preview",
        aspectRatio: "16:10",
      },
      {
        id: "mg-custom-bundle",
        type: "image",
        src: "/images/prod-creator-bundle.jpg",
        alt: "Combined motion overlay and timeline strip layout",
        label: "Compositing Context",
        aspectRatio: "16:10",
      },
    ],
    file_formats: ["MOV (ProRes 4444 Alpha)", "MP4 (H.264)", "PNG Sequence"],
    compatibility: [
      "CapCut (Desktop & Mobile)",
      "Adobe Premiere Pro",
      "Adobe After Effects",
      "DaVinci Resolve",
    ],
    license:
      "Single-creator commercial usage for YouTube, Twitch, TikTok, and personal project deliverables. Redistribution or resale of raw source files is prohibited.",
    availability: "available",
    availability_label: "Open for Commissions",
    featured: true,
    created_at: "2026-11-20",
    whats_included: [
      "Custom animated title card or lower-third rendered in your chosen resolution",
      "Transparent alpha channel export plus solid background fallback",
      "Matching color-accent configuration aligned with your brand palette",
      "Up to 2 revision passes prior to final export delivery",
    ],
    requirements: [
      "Provide exact custom text and preferred color accent during order setup",
      "Specify your primary editing software and target aspect ratio (16:9, 9:16, or 1:1)",
      "Seller confirmation required before production and payment",
    ],
    data_status: "ready",
    configurator_kind: "motion-graphics",
    packages: [
      {
        id: "starter-cut",
        name: "Starter Cut",
        description: "1 custom animated title or lower-third in 1080p.",
        price: 39000,
        deliveryEstimate: "2–3 business days after confirmation",
      },
      {
        id: "creator-pack",
        name: "Creator Pack",
        description:
          "3 coordinated animations (title card, lower-third, and transition wipe).",
        price: 69000,
        deliveryEstimate: "3–4 business days after confirmation",
      },
      {
        id: "studio-suite",
        name: "Studio Suite",
        description:
          "Full custom channel opener, HUD callouts, and 4K multi-aspect deliverables.",
        price: 119000,
        deliveryEstimate: "5–7 business days after confirmation",
        isCustomQuote: true,
      },
    ],
    motion_preset: {
      accentColor: "#AE3838",
      sampleTitle: "ZEDORA",
      sampleSubtitle: "CHAPTER 01 — EDITORIAL MOTION CUT",
      fpsLabel: "60 FPS",
      durationLabel: "3.2s Loop / Cut",
    },
  },
  {
    id: "zd-mg-titles-02",
    title: "Crimson Kinetic Title Pack",
    slug: "crimson-kinetic-title-pack",
    short_description:
      "14 modular kinetic titles and editorial lower-thirds designed for gaming documentaries and creator essays.",
    description:
      "A pre-rendered digital pack featuring fourteen crisp, high-contrast title animations with sharp geometric reveals. Built for editors who want clean Swiss-inspired pacing without visual noise or cluttered neon effects.",
    price: 49000,
    original_price: 65000,
    pricing_type: "fixed",
    category: "motion-graphics",
    category_label: "Motion Graphics",
    thumbnail: "/images/prod-crimson-titles.jpg",
    thumbnail_alt:
      "Crimson Kinetic Title Pack preview showing crisp white title bars and crimson accent blocks on matte charcoal",
    preview_media: [
      {
        id: "titles-01",
        type: "image",
        src: "/images/prod-crimson-titles.jpg",
        alt: "Crimson Kinetic Title Pack primary slate",
        label: "Slate Overview",
        aspectRatio: "16:10",
      },
      {
        id: "titles-02",
        type: "motion-demo",
        src: "/images/hero-motion-frame.jpg",
        alt: "Interactive title reveal motion tester",
        label: "Live Motion Preview",
        aspectRatio: "16:10",
      },
    ],
    file_formats: ["MOV (Alpha)", "MP4 Matte Pack", "WAV Subtle SFX Cue"],
    compatibility: [
      "CapCut",
      "Adobe Premiere Pro",
      "DaVinci Resolve",
      "Final Cut Pro (via MOV/MP4)",
    ],
    license:
      "Standard Creator License covering unlimited monetized videos for one channel or brand.",
    availability: "available",
    availability_label: "Catalog Sample (Available)",
    featured: true,
    created_at: "2026-11-18",
    whats_included: [
      "14 pre-rendered kinetic lower-thirds and chapter cards (1920x1080, 60fps)",
      "Luma matte versions for editors without ProRes alpha support",
      "Usage timing sheet with recommended frame markers",
    ],
    requirements: [
      "Video editor capable of blend modes or alpha channel overlays",
      "1.2 GB free storage after archive extraction",
    ],
    data_status: "sample",
    configurator_kind: "ready-digital",
    packages: [
      {
        id: "standard-pack",
        name: "Standard Pack (1080p)",
        description: "All 14 kinetic titles in Full HD 60fps.",
        price: 49000,
        deliveryEstimate: "Delivered after manual payment verification",
      },
      {
        id: "uhd-pack",
        name: "4K Master Pack",
        description: "All 14 kinetic titles exported at 3840x2160 60fps.",
        price: 79000,
        deliveryEstimate: "Delivered after manual payment verification",
      },
    ],
    motion_preset: {
      accentColor: "#AE3838",
      sampleTitle: "CRIMSON SLATE",
      sampleSubtitle: "EPISODE TITLE — 00:04:12",
      fpsLabel: "60 FPS",
      durationLabel: "2.8s Reveal",
    },
  },
  {
    id: "zd-mg-trans-03",
    title: "Voxel Geometric Transitions",
    slug: "voxel-geometric-transitions",
    short_description:
      "18 crisp block-wipe transitions with subtle Minecraft-inspired geometry and clean frame timing.",
    description:
      "Bridge gameplay highlights, cinematic builds, and talking-head segments with eighteen modular geometric wipes. Each transition snaps cleanly on beat without obscuring your footage under distracting particle clouds.",
    price: 45000,
    pricing_type: "fixed",
    category: "motion-graphics",
    category_label: "Motion Graphics",
    thumbnail: "/images/prod-voxel-transitions.jpg",
    thumbnail_alt:
      "Voxel Geometric Transitions sequential frame storyboard showing crimson, off-white, and charcoal block wipes",
    preview_media: [
      {
        id: "trans-01",
        type: "image",
        src: "/images/prod-voxel-transitions.jpg",
        alt: "Voxel Geometric Transitions three-frame sequence",
        label: "Transition Sequence",
        aspectRatio: "16:10",
      },
      {
        id: "trans-02",
        type: "motion-demo",
        src: "/images/prod-voxel-transitions.jpg",
        alt: "Interactive transition timing preview",
        label: "Timing Scrubber",
        aspectRatio: "16:10",
      },
    ],
    file_formats: ["MOV (ProRes 4444)", "MP4 (Green/Luma Matte)"],
    compatibility: [
      "CapCut",
      "Adobe Premiere Pro",
      "Adobe After Effects",
      "DaVinci Resolve",
    ],
    license:
      "Single-creator commercial license for personal and client video edits.",
    availability: "available",
    availability_label: "Catalog Sample (Available)",
    featured: true,
    created_at: "2026-11-15",
    whats_included: [
      "18 geometric block-wipe transitions across horizontal, vertical, and split directions",
      "3 neutral color variations (Brand Red, Warm Stone, Obsidian)",
      "Frame-by-frame cut-point guide for clean timeline snapping",
    ],
    requirements: [
      "Any NLE software supporting overlay video tracks",
    ],
    data_status: "sample",
    configurator_kind: "ready-digital",
    packages: [
      {
        id: "full-set",
        name: "Full 18-Transition Set",
        description: "Complete 1080p 60fps transition pack in 3 colorways.",
        price: 45000,
        deliveryEstimate: "Delivered after manual payment verification",
      },
    ],
    motion_preset: {
      accentColor: "#AE3838",
      sampleTitle: "SCENE WIPE 07",
      sampleSubtitle: "CUT MARKER AT FRAME 18",
      fpsLabel: "60 FPS",
      durationLabel: "0.9s Snap",
    },
  },
  {
    id: "zd-mg-hud-04",
    title: "Creator Stream HUD & Overlays",
    slug: "creator-stream-hud-overlays",
    short_description:
      "Modular webcam frames, status indicators, and alert stingers inspired by classic voxel interfaces.",
    description:
      "Designed for live broadcasters and Minecraft series creators who prefer clean hierarchy over noisy neon overlays. Includes modular status frames, goal bars, and minimalist alert banners that keep gameplay readable.",
    price: 65000,
    original_price: 85000,
    pricing_type: "fixed",
    category: "motion-graphics",
    category_label: "Motion Graphics",
    thumbnail: "/images/prod-stream-hud.jpg",
    thumbnail_alt:
      "Creator Stream HUD and Overlays preview displaying a webcam frame, status indicator bar, and crimson alert badge on charcoal",
    preview_media: [
      {
        id: "hud-01",
        type: "image",
        src: "/images/prod-stream-hud.jpg",
        alt: "Creator Stream HUD modular layout preview",
        label: "Full HUD Kit",
        aspectRatio: "16:10",
      },
      {
        id: "hud-02",
        type: "motion-demo",
        src: "/images/prod-stream-hud.jpg",
        alt: "Interactive alert banner and HUD animation check",
        label: "Alert Animation Preview",
        aspectRatio: "16:10",
      },
    ],
    file_formats: ["WebM (Alpha for OBS)", "MOV (Alpha)", "PNG Static Frames"],
    compatibility: [
      "OBS Studio",
      "Streamlabs Desktop",
      "CapCut",
      "Adobe Premiere Pro",
    ],
    license:
      "Single-channel broadcast license for Twitch, YouTube Live, and VOD highlights.",
    availability: "available",
    availability_label: "Catalog Sample (Available)",
    featured: true,
    created_at: "2026-11-12",
    whats_included: [
      "16:9 and 4:3 animated webcam frames in WebM alpha",
      "4 modular stream event banners (Subscriber, Member, Raid, Support)",
      "Starting Soon, Intermission, and Ending static/animated loop slates",
    ],
    requirements: [
      "OBS Studio 29+ or equivalent broadcast scene software",
    ],
    data_status: "sample",
    configurator_kind: "ready-digital",
    packages: [
      {
        id: "stream-core",
        name: "Broadcast Core Kit",
        description: "Webcam frames, 4 alert stingers, and scene slates.",
        price: 65000,
        deliveryEstimate: "Delivered after manual payment verification",
      },
    ],
    motion_preset: {
      accentColor: "#AE3838",
      sampleTitle: "LIVE BROADCAST",
      sampleSubtitle: "NEW SUPPORTER JOINED",
      fpsLabel: "60 FPS",
      durationLabel: "4.0s Stinger",
    },
  },
  {
    id: "zd-skin-custom-05",
    title: "Custom Character Skin Commission",
    slug: "custom-character-skin-commission",
    short_description:
      "Original handcrafted Minecraft character skin built from your concept, color palette, and outfit direction.",
    description:
      "Work directly with ZEDORA to create an original, recognizable character skin tailored to your creator persona or SMP storyline. All commissions focus on original character design and respect applicable intellectual property guidelines—we do not replicate copyrighted commercial characters for resale.",
    price: 55000,
    is_starting_price: true,
    pricing_type: "custom",
    category: "skins",
    category_label: "Skins",
    thumbnail: "/images/prod-custom-skin.jpg",
    thumbnail_alt:
      "Custom Character Skin Commission showcase showing an original dark slate and crimson pixel-art voxel character beside a UV texture strip",
    preview_media: [
      {
        id: "skin-custom-01",
        type: "image",
        src: "/images/prod-custom-skin.jpg",
        alt: "Original dark slate and crimson character skin turnaround",
        label: "Character Concept",
        aspectRatio: "4:3",
      },
      {
        id: "skin-custom-02",
        type: "skin-sheet",
        src: "/images/hero-skin-sheet.jpg",
        alt: "Original explorer character skin turnaround and palette swatches",
        label: "Turnaround & Palette Sheet",
        aspectRatio: "4:5",
      },
    ],
    file_formats: ["PNG (64x64 Minecraft Skin)", "PNG Preview Turnaround"],
    compatibility: [
      "Minecraft: Java Edition (1.20+ / 1.21.x)",
      "Minecraft: Bedrock Edition",
    ],
    license:
      "Personal & Creator Display License. Original character artwork remains subject to agreed commercial branding terms; strictly original designs only.",
    availability: "limited-slots",
    availability_label: "Limited Weekly Slots",
    featured: true,
    created_at: "2026-11-22",
    whats_included: [
      "Original 64x64 pixel-art character skin PNG ready to upload",
      "Clean outer-layer detailing (hood, scarf, accessories, footwear)",
      "High-resolution studio turnaround preview image",
      "2 color or detail adjustment rounds prior to final handoff",
    ],
    requirements: [
      "Character name, outfit description, and color direction",
      "Optional reference image link or local filename note for your brief",
      "Original character concepts only (no copyright-infringing copies)",
    ],
    data_status: "ready",
    configurator_kind: "custom-skin",
    packages: [
      {
        id: "single-skin",
        name: "Original 64x64 Skin",
        description: "One custom Wide or Slim character skin with outer layer.",
        price: 55000,
        deliveryEstimate: "2–4 business days after confirmation",
      },
      {
        id: "dual-fit",
        name: "Dual Classic + Slim Fit",
        description: "Delivered in both 4px Classic and 3px Slim arm proportions.",
        price: 75000,
        deliveryEstimate: "3–5 business days after confirmation",
      },
      {
        id: "persona-suite",
        name: "Creator Persona + Alternate Outfit",
        description:
          "Primary custom skin plus one seasonal/lore outfit variant and turnaround sheet.",
        price: 135000,
        deliveryEstimate: "5–7 business days after confirmation",
        isCustomQuote: true,
      },
    ],
    skin_preset: {
      gridFormat: "64 x 64 px PNG (2-Layer UV)",
      paletteHexes: ["#191919", "#AE3838", "#F7F6F4", "#4A4644"],
      layersLabel: "Base + Outer Garment Layer",
    },
  },
  {
    id: "zd-skin-vanguard-06",
    title: "Crimson Vanguard Character Skin",
    slug: "crimson-vanguard-character-skin",
    short_description:
      "Original studio-crafted pixel-art character skin featuring charcoal tactical layering and brand-red accents.",
    description:
      "An original ready-to-wear character skin developed in-house by ZEDORA. Balanced pixel contrast keeps facial features and jacket folds crisp across both gameplay lighting and thumbnail renders.",
    price: 29000,
    pricing_type: "fixed",
    category: "skins",
    category_label: "Skins",
    thumbnail: "/images/hero-skin-sheet.jpg",
    thumbnail_alt:
      "Crimson Vanguard Character Skin turnaround sheet showing charcoal tactical attire with crimson hood accent",
    preview_media: [
      {
        id: "vanguard-01",
        type: "skin-sheet",
        src: "/images/hero-skin-sheet.jpg",
        alt: "Crimson Vanguard Character Skin front 3/4 view and palette guide",
        label: "Turnaround Sheet",
        aspectRatio: "4:5",
      },
      {
        id: "vanguard-02",
        type: "image",
        src: "/images/prod-custom-skin.jpg",
        alt: "Crimson Vanguard UV strip and detail shading",
        label: "Shading & UV Detail",
        aspectRatio: "4:3",
      },
    ],
    file_formats: ["PNG (64x64 Classic)", "PNG (64x64 Slim)"],
    compatibility: [
      "Minecraft: Java Edition",
      "Minecraft: Bedrock Edition",
    ],
    license:
      "Personal & Content Creator usage license for gameplay, streams, and thumbnails. Do not redistribute as a free skin pack.",
    availability: "available",
    availability_label: "Catalog Sample (Available)",
    featured: true,
    created_at: "2026-11-10",
    whats_included: [
      "Ready-to-upload 64x64 PNG in both Classic (Wide) and Slim (Alex) arm layouts",
      "Detachable outer hood & scarf layer",
      "Color hex reference card for matching channel graphics",
    ],
    requirements: [
      "Minecraft Java or Bedrock account with custom skin upload support",
    ],
    data_status: "sample",
    configurator_kind: "ready-digital",
    packages: [
      {
        id: "skin-bundle",
        name: "Classic + Slim PNG Pair",
        description: "Both 64x64 arm models included in one archive.",
        price: 29000,
        deliveryEstimate: "Delivered after manual payment verification",
      },
    ],
    skin_preset: {
      gridFormat: "64 x 64 px PNG",
      paletteHexes: ["#AE3838", "#191919", "#E9E6E3", "#777777"],
      layersLabel: "Dual Layer Hood & Scarf",
    },
  },
  {
    id: "zd-tpl-pixel-07",
    title: "Modular Pixel Character Template",
    slug: "modular-pixel-character-template",
    short_description:
      "Layered pixel-art skin shading base and modular garment system for designers building original skins.",
    description:
      "Accelerate character skin production with pre-mapped UV guides, clean light-falloff shading bases, and modular jacket, cloak, and boot layers. Built cleanly for pixel artists who want consistent anatomy and organized layer groups.",
    price: 35000,
    original_price: 49000,
    pricing_type: "fixed",
    category: "templates",
    category_label: "Templates",
    thumbnail: "/images/prod-pixel-template.jpg",
    thumbnail_alt:
      "Modular Pixel Character Template preview showing classic and slim pixel anatomy bases with garment layer guides",
    preview_media: [
      {
        id: "tpl-01",
        type: "skin-sheet",
        src: "/images/prod-pixel-template.jpg",
        alt: "Modular Pixel Character Template front and layer layout",
        label: "Layer & UV Base",
        aspectRatio: "4:3",
      },
      {
        id: "tpl-02",
        type: "image",
        src: "/images/hero-skin-sheet.jpg",
        alt: "Example shaded output created from template",
        label: "Sample Output",
        aspectRatio: "4:5",
      },
    ],
    file_formats: ["ASEPRITE (.aseprite)", "PSD (Layered)", "PNG UV Reference"],
    compatibility: [
      "Aseprite",
      "Adobe Photoshop",
      "Photopea",
      "Blockbench (PNG export)",
    ],
    license:
      "Permits creating unlimited original skins for personal use or client commissions. Reselling the template files themselves is not permitted.",
    availability: "available",
    availability_label: "Catalog Sample (Available)",
    featured: false,
    created_at: "2026-11-08",
    whats_included: [
      "64x64 Classic & Slim UV-labeled base templates",
      "12 modular garment starter layers (jackets, collars, belts, boots)",
      "6 studio-tested pixel shading palettes",
    ],
    requirements: [
      "Aseprite, Photoshop, Photopea, or any PSD-compatible pixel editor",
    ],
    data_status: "sample",
    configurator_kind: "ready-digital",
    packages: [
      {
        id: "template-kit",
        name: "Full Source Template",
        description: "Aseprite + PSD files + 6 curated shading palettes.",
        price: 35000,
        deliveryEstimate: "Delivered after manual payment verification",
      },
    ],
    skin_preset: {
      gridFormat: "64 x 64 px Layered Source",
      paletteHexes: ["#FFFFFF", "#F7F6F4", "#AE3838", "#191919"],
      layersLabel: "12 Modular Garment Groups",
    },
  },
  {
    id: "zd-tpl-bundle-08",
    title: "ZEDORA Creator Starter Bundle",
    slug: "zedora-creator-starter-bundle",
    short_description:
      "Coordinated starter suite combining editorial motion title slates, transitions, and modular pixel base sheets.",
    description:
      "A cohesive launch toolkit for new Minecraft channels and creative studios. Combines selected motion graphics elements with our modular pixel character template so your visual identity stays unified across videos and in-game appearances.",
    price: 99000,
    original_price: 135000,
    pricing_type: "fixed",
    category: "templates",
    category_label: "Templates",
    thumbnail: "/images/prod-creator-bundle.jpg",
    thumbnail_alt:
      "ZEDORA Creator Starter Bundle displaying a crimson title overlay card, pixel character emblem, and timeline frame guides",
    preview_media: [
      {
        id: "bundle-01",
        type: "image",
        src: "/images/prod-creator-bundle.jpg",
        alt: "ZEDORA Creator Starter Bundle editorial overview",
        label: "Suite Overview",
        aspectRatio: "16:10",
      },
      {
        id: "bundle-02",
        type: "motion-demo",
        src: "/images/prod-crimson-titles.jpg",
        alt: "Included title animation preview",
        label: "Included Motion Slate",
        aspectRatio: "16:10",
      },
      {
        id: "bundle-03",
        type: "skin-sheet",
        src: "/images/prod-pixel-template.jpg",
        alt: "Included pixel template sheet",
        label: "Included Skin Template",
        aspectRatio: "4:3",
      },
    ],
    file_formats: ["MOV (Alpha)", "MP4", "ASEPRITE", "PSD", "PNG"],
    compatibility: [
      "CapCut / Premiere Pro / DaVinci Resolve",
      "Aseprite / Photoshop / Photopea",
      "Minecraft Java & Bedrock",
    ],
    license:
      "Single-creator commercial usage license across video channels and original character assets.",
    availability: "available",
    availability_label: "Catalog Sample (Available)",
    featured: false,
    created_at: "2026-11-24",
    whats_included: [
      "6 curated kinetic title cards and 6 geometric transitions",
      "Full Modular Pixel Character Template (.aseprite & .psd)",
      "Brand palette reference guide for consistent thumbnails",
    ],
    requirements: [
      "Video editor supporting MOV/MP4 overlays and PSD/Aseprite pixel editor",
    ],
    data_status: "sample",
    configurator_kind: "ready-digital",
    packages: [
      {
        id: "starter-suite",
        name: "Complete Starter Suite",
        description: "Motion pack essentials + Modular Pixel Character Template.",
        price: 99000,
        deliveryEstimate: "Delivered after manual payment verification",
      },
    ],
    motion_preset: {
      accentColor: "#AE3838",
      sampleTitle: "CREATOR LAUNCH",
      sampleSubtitle: "MOTION + CHARACTER IDENTITY",
      fpsLabel: "60 FPS",
      durationLabel: "3.0s Sequence",
    },
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((item) => item.slug === slug);
}

export function getRelatedProducts(product: Product, limit = 3): Product[] {
  const sameCategory = PRODUCTS.filter(
    (item) => item.id !== product.id && item.category === product.category
  );
  const others = PRODUCTS.filter(
    (item) => item.id !== product.id && item.category !== product.category
  );
  return [...sameCategory, ...others].slice(0, limit);
}
