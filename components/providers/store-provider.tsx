"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
} from "react";
import { CheckCircle2, Info, X } from "lucide-react";
import type { CartItem } from "@/types/order";
import type { Product } from "@/types/product";

export type ThemeMode = "light" | "dark";

interface ToastMessage {
  id: string;
  title: string;
  description?: string;
  tone?: "default" | "success";
}

interface StoreContextValue {
  theme: ThemeMode;
  toggleTheme: () => void;
  setTheme: (theme: ThemeMode) => void;
  cart: CartItem[];
  cartCount: number;
  cartSubtotal: number;
  addToCart: (
    product: Product,
    options?: {
      packageId?: string;
      packageName?: string;
      unitPrice?: number;
      quantity?: number;
    }
  ) => void;
  removeFromCart: (itemId: string) => void;
  updateCartQuantity: (itemId: string, quantity: number) => void;
  clearCart: () => void;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  isSearchOpen: boolean;
  setIsSearchOpen: (open: boolean) => void;
  showToast: (toast: Omit<ToastMessage, "id">) => void;
}

const THEME_STORAGE_KEY = "zedora-theme";
const CART_STORAGE_KEY = "zedora-cart-v1";
const EMPTY_CART: CartItem[] = [];

const listeners = new Set<() => void>();
let cachedCartRaw: string | null | undefined;
let cachedCartSnapshot: CartItem[] = EMPTY_CART;

function emitStoreChange() {
  listeners.forEach((listener) => listener());
}

function subscribeLocalStore(callback: () => void) {
  listeners.add(callback);
  const onStorage = (event: StorageEvent) => {
    if (event.key === THEME_STORAGE_KEY || event.key === CART_STORAGE_KEY) {
      callback();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(callback);
    window.removeEventListener("storage", onStorage);
  };
}

function getThemeSnapshot(): ThemeMode {
  try {
    const val = window.localStorage.getItem(THEME_STORAGE_KEY);
    return val === "dark" ? "dark" : "light";
  } catch {
    return "light";
  }
}

function getThemeServerSnapshot(): ThemeMode {
  return "light";
}

function getCartSnapshot(): CartItem[] {
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (raw === cachedCartRaw) {
      return cachedCartSnapshot;
    }
    cachedCartRaw = raw;
    if (!raw) {
      cachedCartSnapshot = EMPTY_CART;
      return cachedCartSnapshot;
    }
    const parsed = JSON.parse(raw);
    cachedCartSnapshot = Array.isArray(parsed) ? parsed : EMPTY_CART;
    return cachedCartSnapshot;
  } catch {
    return EMPTY_CART;
  }
}

function getCartServerSnapshot(): CartItem[] {
  return EMPTY_CART;
}

function persistCart(nextCart: CartItem[]) {
  const serialized = JSON.stringify(nextCart);
  cachedCartRaw = serialized;
  cachedCartSnapshot = nextCart;
  try {
    window.localStorage.setItem(CART_STORAGE_KEY, serialized);
  } catch {
    // Ignore quota/storage errors
  }
  emitStoreChange();
}

const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const theme = useSyncExternalStore(
    subscribeLocalStore,
    getThemeSnapshot,
    getThemeServerSnapshot
  );

  const cart = useSyncExternalStore(
    subscribeLocalStore,
    getCartSnapshot,
    getCartServerSnapshot
  );

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [theme]);

  const setTheme = useCallback((next: ThemeMode) => {
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // Ignore storage errors
    }
    emitStoreChange();
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme(theme === "light" ? "dark" : "light");
  }, [theme, setTheme]);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const showToast = useCallback(
    (toast: Omit<ToastMessage, "id">) => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev.slice(-2), { ...toast, id }]);
      window.setTimeout(() => {
        dismissToast(id);
      }, 3600);
    },
    [dismissToast]
  );

  const addToCart = useCallback(
    (
      product: Product,
      options?: {
        packageId?: string;
        packageName?: string;
        unitPrice?: number;
        quantity?: number;
      }
    ) => {
      const defaultPkg = product.packages?.[0];
      const packageId = options?.packageId ?? defaultPkg?.id ?? "default";
      const packageName =
        options?.packageName ?? defaultPkg?.name ?? "Standard Edition";
      const unitPrice = options?.unitPrice ?? defaultPkg?.price ?? product.price;
      const quantity = Math.max(1, options?.quantity ?? 1);
      const itemId = `${product.id}::${packageId}`;

      const currentCart = getCartSnapshot();
      const existing = currentCart.find((item) => item.id === itemId);
      const nextCart = existing
        ? currentCart.map((item) =>
            item.id === itemId
              ? { ...item, quantity: item.quantity + quantity }
              : item
          )
        : [
            ...currentCart,
            {
              id: itemId,
              productId: product.id,
              slug: product.slug,
              title: product.title,
              category: product.category,
              categoryLabel: product.category_label,
              thumbnail: product.thumbnail,
              packageId,
              packageName,
              unitPrice,
              pricingType: product.pricing_type,
              quantity,
            },
          ];

      persistCart(nextCart);
      showToast({
        title: `Added ${product.title}`,
        description: `${packageName} placed in your cart.`,
        tone: "success",
      });
    },
    [showToast]
  );

  const removeFromCart = useCallback((itemId: string) => {
    const currentCart = getCartSnapshot();
    persistCart(currentCart.filter((item) => item.id !== itemId));
  }, []);

  const updateCartQuantity = useCallback((itemId: string, quantity: number) => {
    const currentCart = getCartSnapshot();
    if (quantity <= 0) {
      persistCart(currentCart.filter((item) => item.id !== itemId));
      return;
    }
    persistCart(
      currentCart.map((item) =>
        item.id === itemId ? { ...item, quantity } : item
      )
    );
  }, []);

  const clearCart = useCallback(() => {
    persistCart([]);
  }, []);

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const cartSubtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0),
    [cart]
  );

  const value = useMemo<StoreContextValue>(
    () => ({
      theme,
      toggleTheme,
      setTheme,
      cart,
      cartCount,
      cartSubtotal,
      addToCart,
      removeFromCart,
      updateCartQuantity,
      clearCart,
      isCartOpen,
      setIsCartOpen,
      isSearchOpen,
      setIsSearchOpen,
      showToast,
    }),
    [
      theme,
      toggleTheme,
      setTheme,
      cart,
      cartCount,
      cartSubtotal,
      addToCart,
      removeFromCart,
      updateCartQuantity,
      clearCart,
      isCartOpen,
      isSearchOpen,
      showToast,
    ]
  );

  return (
    <StoreContext.Provider value={value}>
      {children}

      {/* Accessible client toast region */}
      <div
        aria-live="polite"
        aria-atomic="true"
        className="pointer-events-none fixed top-20 right-4 z-50 flex w-full max-w-sm flex-col gap-2 px-4 sm:px-0"
      >
        {toasts.map((toast) => (
          <div
            key={toast.id}
            role="status"
            className="pointer-events-auto flex items-start gap-3 rounded-xl border border-border bg-surface p-3.5 text-ink shadow-[var(--shadow-card)] transition-all"
          >
            {toast.tone === "success" ? (
              <CheckCircle2
                className="mt-0.5 h-4 w-4 shrink-0 text-brand-ink"
                aria-hidden="true"
              />
            ) : (
              <Info
                className="mt-0.5 h-4 w-4 shrink-0 text-brand-ink"
                aria-hidden="true"
              />
            )}
            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium leading-snug text-ink">
                {toast.title}
              </p>
              {toast.description ? (
                <p className="mt-0.5 text-xs leading-relaxed text-muted">
                  {toast.description}
                </p>
              ) : null}
            </div>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              className="rounded-md p-1 text-muted transition-colors hover:bg-bg-secondary hover:text-ink"
              aria-label="Dismiss notification"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        ))}
      </div>
    </StoreContext.Provider>
  );
}

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error("useStore must be used inside StoreProvider.");
  }
  return ctx;
}
