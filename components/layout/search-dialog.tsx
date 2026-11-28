"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Search } from "lucide-react";
import { useStore } from "@/components/providers/store-provider";
import { Dialog } from "@/components/ui/dialog";
import { Input } from "@/components/ui/fields";
import { PRODUCTS } from "@/lib/data/products";
import { formatIDR } from "@/lib/utils";

export function SearchDialog() {
  const { isSearchOpen, setIsSearchOpen } = useStore();
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  useEffect(() => {
    if (!isSearchOpen) return;
    const timer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 20);
    return () => window.clearTimeout(timer);
  }, [isSearchOpen]);

  const handleOpenChange = (open: boolean) => {
    if (!open) {
      setQuery("");
    }
    setIsSearchOpen(open);
  };

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return PRODUCTS.slice(0, 4);
    }
    return PRODUCTS.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.short_description.toLowerCase().includes(q) ||
        item.category_label.toLowerCase().includes(q) ||
        item.file_formats.some((f) => f.toLowerCase().includes(q))
    ).slice(0, 6);
  }, [query]);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const trimmed = query.trim();
    handleOpenChange(false);
    router.push(trimmed ? `/shop?q=${encodeURIComponent(trimmed)}` : "/shop");
  };

  return (
    <Dialog
      open={isSearchOpen}
      onOpenChange={handleOpenChange}
      title="Search Digital Products"
    >
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div className="relative">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
            aria-hidden="true"
          />
          <Input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search motion graphics, skins, templates, or formats..."
            aria-label="Search ZEDORA catalog"
            className="pl-10 pr-24"
          />
          <button
            type="submit"
            className="absolute right-1.5 top-1/2 -translate-y-1/2 rounded-md bg-brand px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-brand-hover"
          >
            Search
          </button>
        </div>

        <div className="divide-y divide-border rounded-xl border border-border bg-bg-secondary/50">
          {matches.length === 0 ? (
            <div className="p-6 text-center text-sm text-muted">
              No matching assets found for &ldquo;{query}&rdquo;. Press Enter to
              open the full catalog.
            </div>
          ) : (
            matches.map((item) => (
              <Link
                key={item.id}
                href={`/shop/${item.slug}`}
                onClick={() => setIsSearchOpen(false)}
                className="flex items-center justify-between gap-3 p-3 transition-colors hover:bg-bg-secondary"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <div className="relative h-12 w-16 shrink-0 overflow-hidden rounded-md border border-border bg-surface">
                    <Image
                      src={item.thumbnail}
                      alt={item.title}
                      fill
                      sizes="64px"
                      className="object-cover"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-ink">
                      {item.title}
                    </p>
                    <p className="text-xs text-muted">
                      {item.category_label} ·{" "}
                      <span className="tabular-nums">
                        {item.is_starting_price ? "From " : ""}
                        {formatIDR(item.price)}
                      </span>
                    </p>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-muted" />
              </Link>
            ))
          )}
        </div>
      </form>
    </Dialog>
  );
}
