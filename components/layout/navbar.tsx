"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Menu,
  Moon,
  Search,
  ShoppingBag,
  Sun,
  ArrowUpRight,
} from "lucide-react";
import { ZdLogo } from "@/components/brand/zd-logo";
import { useStore } from "@/components/providers/store-provider";
import { Button, buttonVariants } from "@/components/ui/button";
import { Sheet } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

type NavKey = "home" | "products" | "about";

const NAV_LINKS: { key: NavKey; href: string; label: string }[] = [
  { key: "home", href: "/", label: "Home" },
  { key: "products", href: "/shop", label: "Products" },
  { key: "about", href: "/about", label: "About" },
];

function getActiveNavKey(pathname: string): NavKey | null {
  if (pathname === "/") return "home";
  if (pathname === "/shop" || pathname.startsWith("/shop/")) return "products";
  if (pathname === "/about") return "about";
  return null;
}

export function Navbar() {
  const pathname = usePathname();
  const activeKey = getActiveNavKey(pathname);
  const { theme, toggleTheme, cartCount, setIsCartOpen, setIsSearchOpen } =
    useStore();
  const [mobileOpenPath, setMobileOpenPath] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);

  const mobileOpen = mobileOpenPath === pathname;

  const setMobileOpen = (open: boolean) => {
    setMobileOpenPath(open ? pathname : null);
  };

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-40 w-full border-b transition-colors duration-200",
          scrolled
            ? "border-border bg-bg/92 backdrop-blur-md"
            : "border-border/70 bg-bg/98"
        )}
      >
        <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-3 px-3 sm:gap-4 sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-6 lg:gap-8">
            <Link
              href="/"
              aria-label="ZEDORA home"
              className="rounded-lg py-1 transition-opacity hover:opacity-90"
            >
              <ZdLogo size="md" />
            </Link>

            <nav
              aria-label="Main navigation"
              className="hidden lg:flex items-center gap-1"
            >
              {NAV_LINKS.map((item) => {
                const isActive = item.key === activeKey;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "relative rounded-lg px-3.5 py-2 text-xs font-medium uppercase tracking-[0.08em] transition-colors",
                      isActive
                        ? "text-brand-ink"
                        : "text-muted hover:bg-bg-secondary hover:text-ink"
                    )}
                  >
                    {item.label}
                    {isActive ? (
                      <span
                        className="absolute inset-x-3.5 -bottom-[1.15rem] h-0.5 bg-brand"
                        aria-hidden="true"
                      />
                    ) : null}
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="flex shrink-0 items-center gap-1 sm:gap-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsSearchOpen(true)}
              aria-label="Search digital products"
              title="Search products"
              className="h-10 w-10 sm:h-11 sm:w-11"
            >
              <Search className="h-4 w-4" />
            </Button>

            <Button
              variant="ghost"
              size="icon"
              onClick={toggleTheme}
              aria-label={
                theme === "light"
                  ? "Switch to dark theme"
                  : "Switch to light theme"
              }
              title={
                theme === "light"
                  ? "Switch to dark theme"
                  : "Switch to light theme"
              }
              className="h-10 w-10 sm:h-11 sm:w-11"
            >
              {theme === "light" ? (
                <Moon className="h-4 w-4" />
              ) : (
                <Sun className="h-4 w-4" />
              )}
            </Button>

            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsCartOpen(true)}
              aria-label={`Open shopping cart (${cartCount} items)`}
              className="relative h-10 w-10 sm:h-11 sm:w-11"
              title="Shopping cart"
            >
              <ShoppingBag className="h-4 w-4" />
              {cartCount > 0 ? (
                <span className="tabular-nums absolute right-1 top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-brand px-1 text-[10px] font-semibold text-white">
                  {cartCount}
                </span>
              ) : null}
            </Button>

            <Link
              href="/order"
              className={cn(
                buttonVariants({ variant: "primary", size: "sm" }),
                "hidden sm:inline-flex h-10 px-4 text-xs uppercase tracking-[0.06em]"
              )}
            >
              Contact / Order
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>

            <Button
              variant="outline"
              size="icon"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className="h-10 w-10 lg:hidden"
            >
              <Menu className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </header>

      <Sheet
        open={mobileOpen}
        onOpenChange={setMobileOpen}
        title="Navigation"
        description="Browse ZEDORA digital products or prepare a manual order."
        side="right"
      >
        <div className="flex flex-col gap-6">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1.5">
            {NAV_LINKS.map((item) => {
              const isActive = item.key === activeKey;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "flex h-12 items-center justify-between rounded-xl border px-4 text-sm font-medium transition-colors",
                    isActive
                      ? "border-brand/40 bg-brand-soft text-brand-soft-text"
                      : "border-border bg-surface text-ink hover:bg-bg-secondary"
                  )}
                >
                  <span>{item.label}</span>
                  <ArrowUpRight className="h-4 w-4 opacity-70" aria-hidden="true" />
                </Link>
              );
            })}
          </nav>

          <div className="border-t border-border pt-5 flex flex-col gap-3">
            <Link
              href="/order"
              onClick={() => setMobileOpen(false)}
              className={cn(
                buttonVariants({ variant: "primary", size: "lg" }),
                "w-full"
              )}
            >
              Start Order Request
            </Link>
            <Button
              variant="outline"
              size="lg"
              onClick={() => {
                setMobileOpen(false);
                setIsSearchOpen(true);
              }}
              className="w-full"
            >
              <Search className="h-4 w-4" />
              Search Catalog
            </Button>
          </div>
        </div>
      </Sheet>
    </>
  );
}
