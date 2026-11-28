"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { Check, Copy, Grid, Pause, Play, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/fields";
import { cn } from "@/lib/utils";
import type { Product } from "@/types/product";

interface ProductPreviewGalleryProps {
  product: Product;
}

export function ProductPreviewGallery({ product }: ProductPreviewGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [aspectMode, setAspectMode] = useState<"16:9" | "9:16" | "1:1">("16:9");
  const [previewHeadline, setPreviewHeadline] = useState(
    product.motion_preset?.sampleTitle ?? product.title
  );
  const [showPixelGrid, setShowPixelGrid] = useState(true);
  const [copiedHex, setCopiedHex] = useState<string | null>(null);
  const [cycleTick, setCycleTick] = useState(0);

  const activeMedia =
    product.preview_media[selectedIndex] ?? product.preview_media[0];

  useEffect(() => {
    if (activeMedia?.type !== "motion-demo" || !isPlaying) return;
    const timer = window.setInterval(() => {
      setCycleTick((t) => (t + 1) % 3);
    }, 2400);
    return () => window.clearInterval(timer);
  }, [activeMedia?.type, isPlaying]);

  const handleCopyHex = async (hex: string) => {
    try {
      await navigator.clipboard.writeText(hex);
      setCopiedHex(hex);
      window.setTimeout(() => setCopiedHex(null), 1600);
    } catch {
      setCopiedHex(hex);
      window.setTimeout(() => setCopiedHex(null), 1600);
    }
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="overflow-hidden rounded-2xl border border-border bg-surface shadow-[var(--shadow-subtle)]">
        {activeMedia.type === "motion-demo" ? (
          <div className="flex flex-col bg-[#222222] text-[#f6f4f0]">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#383838] px-4 py-2.5 text-xs">
              <span className="font-mono text-[#b5b1aa]">
                MOTION PREVIEW · {product.motion_preset?.fpsLabel ?? "60 FPS"} ·{" "}
                {product.motion_preset?.durationLabel ?? "3.0s"}
              </span>
              <div className="flex items-center gap-1.5">
                {(["16:9", "9:16", "1:1"] as const).map((ratio) => (
                  <button
                    key={ratio}
                    type="button"
                    onClick={() => setAspectMode(ratio)}
                    className={cn(
                      "rounded px-2.5 py-1 font-mono text-[11px] transition-colors cursor-pointer",
                      aspectMode === ratio
                        ? "bg-brand text-[#f6f4f0]"
                        : "bg-[#2b2b2b] text-[#b5b1aa] hover:text-[#f6f4f0]"
                    )}
                  >
                    {ratio}
                  </button>
                ))}
              </div>
            </div>

            <div className="relative flex min-h-[320px] items-center justify-center p-6 sm:min-h-[390px]">
              <div
                className={cn(
                  "relative flex items-center justify-center overflow-hidden border border-[#383838] bg-[#1b1b1b] transition-all duration-300",
                  aspectMode === "16:9" && "aspect-video w-full max-w-xl",
                  aspectMode === "9:16" && "aspect-[9/16] h-[300px]",
                  aspectMode === "1:1" && "aspect-square h-[290px]"
                )}
              >
                <Image
                  src={activeMedia.src}
                  alt={activeMedia.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 560px"
                  className="object-cover opacity-35"
                />

                {/* Animated Kinetic Lower-Third / Title Overlay */}
                <div
                  key={`${cycleTick}-${previewHeadline}`}
                  className={cn(
                    "relative z-10 mx-4 flex max-w-[90%] items-stretch border border-[#f6f4f0]/15 bg-[#222222]/92 shadow-lg transition-all duration-500",
                    isPlaying ? "translate-y-0 opacity-100" : "opacity-95"
                  )}
                >
                  <div
                    className="w-2 shrink-0 transition-all duration-300"
                    style={{
                      backgroundColor:
                        product.motion_preset?.accentColor ?? "#AE3838",
                    }}
                  />
                  <div className="px-4 py-3">
                    <p className="font-mono text-[10px] tracking-[0.16em] text-[#b5b1aa] uppercase">
                      {cycleTick === 0
                        ? "KEYFRAME 01 · IN"
                        : cycleTick === 1
                          ? "KEYFRAME 02 · HOLD"
                          : "KEYFRAME 03 · OUT"}
                    </p>
                    <p className="mt-1 font-display text-lg font-bold tracking-tight text-[#f6f4f0] sm:text-xl">
                      {previewHeadline || product.title}
                    </p>
                    <p className="mt-0.5 font-mono text-[11px] text-[#dedad2]">
                      {product.motion_preset?.sampleSubtitle ??
                        "ZEDORA MOTION OVERLAY"}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#383838] bg-[#1b1b1b] px-4 py-3">
              <div className="flex items-center gap-2">
                <Button
                  size="sm"
                  variant="primary"
                  onClick={() => setIsPlaying((p) => !p)}
                  className="h-9"
                >
                  {isPlaying ? (
                    <>
                      <Pause className="h-3.5 w-3.5" />
                      Pause Demo
                    </>
                  ) : (
                    <>
                      <Play className="h-3.5 w-3.5" />
                      Play Demo
                    </>
                  )}
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => setCycleTick((t) => (t + 1) % 3)}
                  className="h-9 border-[#383838] bg-[#2b2b2b] text-[#f6f4f0] hover:bg-[#333333]"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Step Frame
                </Button>
              </div>

              <div className="flex flex-1 items-center gap-2 sm:max-w-xs">
                <Input
                  value={previewHeadline}
                  onChange={(e) => setPreviewHeadline(e.target.value)}
                  aria-label="Test custom text in motion preview"
                  placeholder="Type test title..."
                  className="h-9 border-[#383838] bg-[#222222] text-xs text-[#f6f4f0] placeholder:text-[#7a7670]"
                />
              </div>
            </div>
          </div>
        ) : activeMedia.type === "skin-sheet" ? (
          <div className="flex flex-col">
            <div className="relative aspect-[16/11] w-full overflow-hidden bg-bg-secondary">
              <Image
                src={activeMedia.src}
                alt={activeMedia.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 55vw"
                className="object-contain p-3"
              />
              {showPixelGrid ? (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-20"
                  style={{
                    backgroundImage:
                      "linear-gradient(to right, rgba(174,56,56,0.35) 1px, transparent 1px), linear-gradient(to bottom, rgba(174,56,56,0.35) 1px, transparent 1px)",
                    backgroundSize: "24px 24px",
                  }}
                />
              ) : null}
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border bg-bg-secondary/60 px-4 py-3">
              <div className="flex flex-wrap items-center gap-2">
                {product.skin_preset?.paletteHexes.map((hex) => (
                  <button
                    key={hex}
                    type="button"
                    onClick={() => handleCopyHex(hex)}
                    className="inline-flex h-8 items-center gap-1.5 rounded-md border border-border bg-surface px-2.5 text-xs font-mono text-ink transition-colors hover:border-border-strong cursor-pointer"
                    title={`Copy ${hex}`}
                  >
                    <span
                      className="h-3 w-3 rounded-xs border border-black/15"
                      style={{ backgroundColor: hex }}
                    />
                    <span>{hex}</span>
                    {copiedHex === hex ? (
                      <Check className="h-3 w-3 text-brand-ink" />
                    ) : (
                      <Copy className="h-3 w-3 text-muted" />
                    )}
                  </button>
                ))}
              </div>
              <Button
                size="sm"
                variant={showPixelGrid ? "soft" : "outline"}
                onClick={() => setShowPixelGrid((prev) => !prev)}
                className="h-8 text-xs"
              >
                <Grid className="h-3.5 w-3.5" />
                {showPixelGrid ? "Hide UV Grid" : "Show UV Grid"}
              </Button>
            </div>
          </div>
        ) : (
          <div className="relative aspect-[16/10] w-full bg-bg-secondary">
            <Image
              src={activeMedia.src}
              alt={activeMedia.alt}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 55vw"
              className="object-cover"
            />
          </div>
        )}
      </div>

      {product.preview_media.length > 1 ? (
        <div
          className="grid grid-cols-3 gap-3 sm:grid-cols-4"
          role="list"
          aria-label="Product preview frames"
        >
          {product.preview_media.map((media, idx) => {
            const isSelected = idx === selectedIndex;
            return (
              <button
                key={media.id}
                type="button"
                onClick={() => setSelectedIndex(idx)}
                className={cn(
                  "group relative flex flex-col overflow-hidden rounded-xl border text-left transition-all cursor-pointer",
                  isSelected
                    ? "border-brand ring-1 ring-brand"
                    : "border-border bg-surface hover:border-border-strong"
                )}
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-bg-secondary">
                  <Image
                    src={media.src}
                    alt={media.label}
                    fill
                    sizes="180px"
                    className="object-cover transition-transform duration-200 group-hover:scale-[1.03]"
                  />
                </div>
                <span className="truncate px-2.5 py-2 text-[11px] font-medium text-ink">
                  {media.label}
                </span>
              </button>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}
