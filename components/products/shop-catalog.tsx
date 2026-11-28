"use client";

import React, { useMemo } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { RotateCcw, Search, Sparkles } from "lucide-react";
import { ProductCard } from "@/components/products/product-card";
import { Button } from "@/components/ui/button";
import { Input, Select } from "@/components/ui/fields";
import { cn } from "@/lib/utils";
import type { Product } from "@/types/product";

interface ShopCatalogProps {
  products: Product[];
}

type FilterCategory =
  | "all"
  | "motion-graphics"
  | "skins"
  | "templates"
  | "skins-and-templates";

type SortMode = "featured" | "newest" | "price-asc" | "price-desc";

const CATEGORY_TABS: { value: FilterCategory; label: string }[] = [
  { value: "all", label: "All Products" },
  { value: "motion-graphics", label: "Motion Graphics" },
  { value: "skins", label: "Skins" },
  { value: "templates", label: "Templates" },
];

export function ShopCatalog({ products }: ShopCatalogProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const rawCategory = (searchParams.get("category") ?? "all") as FilterCategory;
  const category: FilterCategory = [
    "all",
    "motion-graphics",
    "skins",
    "templates",
    "skins-and-templates",
  ].includes(rawCategory)
    ? rawCategory
    : "all";

  const query = searchParams.get("q") ?? "";
  const rawSort = (searchParams.get("sort") ?? "featured") as SortMode;
  const sort: SortMode = ["featured", "newest", "price-asc", "price-desc"].includes(
    rawSort
  )
    ? rawSort
    : "featured";
  const featuredOnly = searchParams.get("featured") === "true";

  const updateParams = (updates: Record<string, string | null>) => {
    const next = new URLSearchParams(searchParams.toString());
    Object.entries(updates).forEach(([key, val]) => {
      if (!val || val === "all" || val === "false") {
        next.delete(key);
      } else {
        next.set(key, val);
      }
    });
    const qs = next.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();

    const list = products.filter((item) => {
      if (category === "skins-and-templates") {
        if (item.category !== "skins" && item.category !== "templates") {
          return false;
        }
      } else if (category !== "all" && item.category !== category) {
        return false;
      }

      if (featuredOnly && !item.featured) {
        return false;
      }

      if (q) {
        const haystack = [
          item.title,
          item.short_description,
          item.category_label,
          ...item.file_formats,
          ...item.compatibility,
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }

      return true;
    });

    return [...list].sort((a, b) => {
      if (sort === "price-asc") return a.price - b.price;
      if (sort === "price-desc") return b.price - a.price;
      if (sort === "newest") {
        return (
          new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
        );
      }
      // featured sort: featured first, then newest
      if (a.featured !== b.featured) return a.featured ? -1 : 1;
      return (
        new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
      );
    });
  }, [products, category, query, sort, featuredOnly]);

  const hasActiveFilters =
    category !== "all" || query.trim() !== "" || featuredOnly || sort !== "featured";

  return (
    <div className="space-y-8">
      <div className="rounded-2xl border border-border bg-surface p-4 sm:p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div
            role="tablist"
            aria-label="Filter by product category"
            className="flex flex-wrap items-center gap-2"
          >
            {CATEGORY_TABS.map((tab) => {
              const active =
                category === tab.value ||
                (category === "skins-and-templates" &&
                  (tab.value === "skins" || tab.value === "templates"));
              return (
                <button
                  key={tab.value}
                  type="button"
                  role="tab"
                  aria-selected={category === tab.value}
                  onClick={() => updateParams({ category: tab.value })}
                  className={cn(
                    "h-10 rounded-lg border px-4 text-xs font-semibold uppercase tracking-[0.07em] transition-colors cursor-pointer",
                    category === tab.value
                      ? "border-brand bg-brand text-white"
                      : active
                        ? "border-brand/40 bg-brand-soft text-brand-soft-text"
                        : "border-border bg-bg-secondary text-ink hover:border-border-strong"
                  )}
                >
                  {tab.label}
                </button>
              );
            })}

            {category === "skins-and-templates" ? (
              <span className="rounded-full bg-brand-soft px-3 py-1 text-xs font-medium text-brand-soft-text">
                Skins &amp; Templates Combined
              </span>
            ) : null}
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative flex-1 sm:w-64">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
                aria-hidden="true"
              />
              <Input
                value={query}
                onChange={(e) => updateParams({ q: e.target.value || null })}
                placeholder="Search products or formats..."
                aria-label="Search products"
                className="h-10 pl-9"
              />
            </div>

            <Select
              value={sort}
              onChange={(e) => updateParams({ sort: e.target.value })}
              aria-label="Sort products"
              className="h-10 sm:w-48"
            >
              <option value="featured">Sort: Featured</option>
              <option value="newest">Sort: Newest</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </Select>

            <Button
              variant={featuredOnly ? "soft" : "outline"}
              size="sm"
              onClick={() =>
                updateParams({ featured: featuredOnly ? null : "true" })
              }
              aria-pressed={featuredOnly}
              className="h-10 px-3.5"
            >
              <Sparkles className="h-3.5 w-3.5" />
              Featured
            </Button>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted">
        <p className="tabular-nums">
          Showing <span className="font-semibold text-ink">{filteredProducts.length}</span>{" "}
          of {products.length} local catalog items
        </p>
        {hasActiveFilters ? (
          <button
            type="button"
            onClick={() =>
              updateParams({
                category: null,
                q: null,
                sort: null,
                featured: null,
              })
            }
            className="inline-flex items-center gap-1.5 font-medium text-brand-ink hover:underline underline-offset-4 cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset all filters
          </button>
        ) : null}
      </div>

      {filteredProducts.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-border bg-bg-secondary/60 px-6 py-16 text-center">
          <h2 className="font-display text-xl font-semibold text-ink">
            No digital products match your filters
          </h2>
          <p className="mt-2 max-w-md text-sm leading-relaxed text-muted">
            Try clearing your search keyword, switching categories, or configuring
            a custom request directly with ZEDORA.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Button
              variant="primary"
              onClick={() =>
                updateParams({
                  category: null,
                  q: null,
                  sort: null,
                  featured: null,
                })
              }
            >
              Show All Products
            </Button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
