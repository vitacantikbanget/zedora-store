"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import {
  AlertCircle,
  Check,
  Copy,
  ExternalLink,
  FileImage,
  MessageCircle,
  Minus,
  Plus,
  RefreshCw,
  ShieldAlert,
  ShoppingBag,
} from "lucide-react";
import { useStore } from "@/components/providers/store-provider";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input, Select, Textarea } from "@/components/ui/fields";
import { PRODUCTS } from "@/lib/data/products";
import { buildWhatsAppOrderUrl, STORE_SETTINGS } from "@/lib/data/store-settings";
import {
  buildOrderMessage,
  generateTemporaryOrderReference,
} from "@/lib/order-formatter";
import { cn, formatIDR } from "@/lib/utils";
import type {
  CustomSkinCustomization,
  GeneratedOrderResult,
  MotionGraphicsCustomization,
  ReadyDigitalCustomization,
} from "@/types/order";
import type { Product } from "@/types/product";

const ANIMATION_STYLES = [
  "Minimal",
  "Kinetic Editorial",
  "Voxel Geometric",
  "Broadcast Clean",
];

const RESOLUTIONS: MotionGraphicsCustomization["resolution"][] = [
  "1920x1080",
  "3840x2160",
  "1080x1920",
];

const ASPECT_RATIOS: MotionGraphicsCustomization["aspectRatio"][] = [
  "16:9",
  "9:16",
  "1:1",
];

const EDITING_SOFTWARE: MotionGraphicsCustomization["editingSoftware"][] = [
  "CapCut",
  "Adobe Premiere Pro",
  "Adobe After Effects",
  "DaVinci Resolve",
];

const SKIN_STYLES: CustomSkinCustomization["preferredStyle"][] = [
  "Classic 64x64 (Wide)",
  "Slim 64x64 (Alex)",
  "HD 128x128 (Bedrock/Modded)",
];

function createInitialMotionOptions(
  product: Product,
  packageId?: string | null
): MotionGraphicsCustomization {
  const pkg =
    product.configurator_kind === "motion-graphics"
      ? (packageId
          ? product.packages?.find((p) => p.id === packageId)
          : undefined) ?? product.packages?.[0]
      : PRODUCTS.find((p) => p.configurator_kind === "motion-graphics")
          ?.packages?.[0];

  return {
    packageId: pkg?.id ?? "creator-pack",
    packageName: pkg?.name ?? "Creator Pack",
    animationStyle: "Minimal",
    resolution: "1920x1080",
    aspectRatio: "16:9",
    editingSoftware: "CapCut",
    mainColor: "Red (#AE3838)",
    customText: "ZEDORA",
  };
}

function createInitialSkinOptions(
  product: Product,
  packageId?: string | null
): CustomSkinCustomization {
  const pkg =
    product.configurator_kind === "custom-skin"
      ? (packageId
          ? product.packages?.find((p) => p.id === packageId)
          : undefined) ?? product.packages?.[0]
      : PRODUCTS.find((p) => p.configurator_kind === "custom-skin")
          ?.packages?.[0];

  return {
    packageId: pkg?.id ?? "single-skin",
    packageName: pkg?.name ?? "Original 64x64 Skin",
    characterName: "",
    referenceNote: "",
    referenceFileName: undefined,
    preferredStyle: "Classic 64x64 (Wide)",
    colorPalette: "Charcoal, Brand Red (#AE3838), Off-White",
    outfitDescription: "",
  };
}

function createInitialReadyOptions(
  product: Product,
  packageId?: string | null
): ReadyDigitalCustomization {
  const pkg =
    product.configurator_kind === "ready-digital"
      ? (packageId
          ? product.packages?.find((p) => p.id === packageId)
          : undefined) ?? product.packages?.[0]
      : PRODUCTS.find((p) => p.configurator_kind === "ready-digital")
          ?.packages?.[0];

  return {
    packageId: pkg?.id ?? "standard",
    packageName: pkg?.name ?? "Standard Edition",
    quantity: 1,
  };
}

export function OrderConfigurator() {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const { cart } = useStore();

  const paramProductSlug = searchParams.get("product");
  const paramPackageId = searchParams.get("package");
  const paramFromCart = searchParams.get("from") === "cart";

  const orderMode: "single" | "cart" =
    paramFromCart && cart.length > 0 ? "cart" : "single";

  const selectedProduct =
    PRODUCTS.find((p) => p.slug === paramProductSlug) ?? PRODUCTS[0];

  const [customerName, setCustomerName] = useState("");
  const [nameError, setNameError] = useState<string | null>(null);
  const [additionalNotes, setAdditionalNotes] = useState("");

  const syncQueryUrl = (nextMode: "single" | "cart", nextSlug: string) => {
    const nextParams = new URLSearchParams();
    if (nextMode === "cart") {
      nextParams.set("from", "cart");
    } else {
      nextParams.set("product", nextSlug);
    }
    window.history.replaceState(null, "", `${pathname}?${nextParams.toString()}`);
  };

  const formSyncKey = `${orderMode}::${selectedProduct.slug}::${paramPackageId ?? ""}`;

  return (
    <OrderConfiguratorForm
      key={formSyncKey}
      orderMode={orderMode}
      selectedProduct={selectedProduct}
      initialPackageId={paramPackageId}
      customerName={customerName}
      setCustomerName={setCustomerName}
      nameError={nameError}
      setNameError={setNameError}
      additionalNotes={additionalNotes}
      setAdditionalNotes={setAdditionalNotes}
      onSelectProduct={(slug) => syncQueryUrl("single", slug)}
      onSwitchMode={(mode) => syncQueryUrl(mode, selectedProduct.slug)}
    />
  );
}

interface OrderConfiguratorFormProps {
  orderMode: "single" | "cart";
  selectedProduct: Product;
  initialPackageId: string | null;
  customerName: string;
  setCustomerName: (value: string) => void;
  nameError: string | null;
  setNameError: (value: string | null) => void;
  additionalNotes: string;
  setAdditionalNotes: (value: string) => void;
  onSelectProduct: (slug: string) => void;
  onSwitchMode: (mode: "single" | "cart") => void;
}

function OrderConfiguratorForm({
  orderMode,
  selectedProduct,
  initialPackageId,
  customerName,
  setCustomerName,
  nameError,
  setNameError,
  additionalNotes,
  setAdditionalNotes,
  onSelectProduct,
  onSwitchMode,
}: OrderConfiguratorFormProps) {
  const { cart, cartSubtotal, showToast } = useStore();

  const [motionOptions, setMotionOptions] =
    useState<MotionGraphicsCustomization>(() =>
      createInitialMotionOptions(selectedProduct, initialPackageId)
    );
  const [skinOptions, setSkinOptions] = useState<CustomSkinCustomization>(() =>
    createInitialSkinOptions(selectedProduct, initialPackageId)
  );
  const [readyOptions, setReadyOptions] = useState<ReadyDigitalCustomization>(
    () => createInitialReadyOptions(selectedProduct, initialPackageId)
  );
  const [referencePreviewUrl, setReferencePreviewUrl] = useState<string | null>(
    null
  );

  useEffect(() => {
    return () => {
      if (referencePreviewUrl) {
        URL.revokeObjectURL(referencePreviewUrl);
      }
    };
  }, [referencePreviewUrl]);

  const [generatedRecord, setGeneratedRecord] = useState<{
    order: GeneratedOrderResult;
    configKey: string;
  } | null>(null);
  const [copiedRef, setCopiedRef] = useState<string | null>(null);
  const [copyFallbackRecord, setCopyFallbackRecord] = useState<{
    ref: string;
    note: string;
  } | null>(null);

  const customerNameInputRef = useRef<HTMLInputElement>(null);
  const messageTextareaRef = useRef<HTMLTextAreaElement>(null);
  const generatedSectionRef = useRef<HTMLElement>(null);

  const currentConfigKey = useMemo(() => {
    if (orderMode === "cart") {
      const cartSig = cart
        .map((item) => `${item.id}:${item.quantity}:${item.unitPrice}`)
        .join("|");
      return JSON.stringify([
        "cart",
        cartSig,
        customerName,
        additionalNotes,
      ]);
    }
    if (selectedProduct.configurator_kind === "motion-graphics") {
      return JSON.stringify([
        "single",
        selectedProduct.slug,
        motionOptions,
        customerName,
        additionalNotes,
      ]);
    }
    if (selectedProduct.configurator_kind === "custom-skin") {
      return JSON.stringify([
        "single",
        selectedProduct.slug,
        skinOptions,
        customerName,
        additionalNotes,
      ]);
    }
    return JSON.stringify([
      "single",
      selectedProduct.slug,
      readyOptions,
      customerName,
      additionalNotes,
    ]);
  }, [
    orderMode,
    cart,
    selectedProduct.slug,
    selectedProduct.configurator_kind,
    motionOptions,
    skinOptions,
    readyOptions,
    customerName,
    additionalNotes,
  ]);

  const generatedOrder =
    generatedRecord && generatedRecord.configKey === currentConfigKey
      ? generatedRecord.order
      : null;

  const copiedSuccess =
    Boolean(generatedOrder) && copiedRef === generatedOrder?.orderReference;
  const copyFallbackNote =
    generatedOrder &&
    copyFallbackRecord?.ref === generatedOrder.orderReference
      ? copyFallbackRecord.note
      : null;

  // Live summary pricing calculation
  const liveSummary = useMemo(() => {
    if (orderMode === "cart") {
      const hasCustom = cart.some((item) => item.pricingType === "custom");
      return {
        packageLabel: `${cart.length} cart item(s)`,
        quantity: cart.reduce((sum, i) => sum + i.quantity, 0),
        unitPrice: cartSubtotal,
        estimatedTotal: cartSubtotal,
        requiresConfirmation: hasCustom,
      };
    }

    if (selectedProduct.configurator_kind === "motion-graphics") {
      const pkg =
        selectedProduct.packages?.find((p) => p.id === motionOptions.packageId) ??
        selectedProduct.packages?.[0];
      return {
        packageLabel: pkg?.name ?? motionOptions.packageName,
        quantity: 1,
        unitPrice: pkg?.price ?? selectedProduct.price,
        estimatedTotal: pkg?.price ?? selectedProduct.price,
        requiresConfirmation: true,
      };
    }

    if (selectedProduct.configurator_kind === "custom-skin") {
      const pkg =
        selectedProduct.packages?.find((p) => p.id === skinOptions.packageId) ??
        selectedProduct.packages?.[0];
      return {
        packageLabel: pkg?.name ?? skinOptions.packageName,
        quantity: 1,
        unitPrice: pkg?.price ?? selectedProduct.price,
        estimatedTotal: pkg?.price ?? selectedProduct.price,
        requiresConfirmation: true,
      };
    }

    const pkg =
      selectedProduct.packages?.find((p) => p.id === readyOptions.packageId) ??
      selectedProduct.packages?.[0];
    const unitPrice = pkg?.price ?? selectedProduct.price;
    return {
      packageLabel: pkg?.name ?? readyOptions.packageName,
      quantity: readyOptions.quantity,
      unitPrice,
      estimatedTotal: unitPrice * readyOptions.quantity,
      requiresConfirmation: selectedProduct.pricing_type === "custom",
    };
  }, [
    orderMode,
    cart,
    cartSubtotal,
    selectedProduct,
    motionOptions,
    skinOptions,
    readyOptions,
  ]);

  const handleReferenceFileChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];
    if (referencePreviewUrl) {
      URL.revokeObjectURL(referencePreviewUrl);
    }
    if (!file) {
      setReferencePreviewUrl(null);
      setSkinOptions((prev) => ({ ...prev, referenceFileName: undefined }));
      return;
    }
    const url = URL.createObjectURL(file);
    setReferencePreviewUrl(url);
    setSkinOptions((prev) => ({ ...prev, referenceFileName: file.name }));
  };

  const handleGenerateOrder = () => {
    if (!customerName.trim()) {
      setNameError(
        "Please enter your name or creator handle before generating the order message."
      );
      customerNameInputRef.current?.focus();
      customerNameInputRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
      return;
    }
    setNameError(null);
    setCopiedRef(null);
    setCopyFallbackRecord(null);

    const ref = generateTemporaryOrderReference();
    const result = buildOrderMessage({
      orderReference: ref,
      customerName,
      mode: orderMode,
      product: selectedProduct,
      motionOptions,
      skinOptions,
      readyOptions,
      cartItems: cart,
      additionalNotes,
    });

    setGeneratedRecord({
      order: result,
      configKey: currentConfigKey,
    });
    showToast({
      title: "Order message generated",
      description: `Temporary reference ${result.orderReference} ready to copy and send.`,
      tone: "success",
    });

    if (window.innerWidth < 1024) {
      window.requestAnimationFrame(() => {
        generatedSectionRef.current?.scrollIntoView({
          behavior: "smooth",
          block: "nearest",
        });
      });
    }
  };

  const handleCopyMessage = async () => {
    if (!generatedOrder) return;
    setCopyFallbackRecord(null);

    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(generatedOrder.message);
        setCopiedRef(generatedOrder.orderReference);
        showToast({
          title: "Order message copied successfully!",
          tone: "success",
        });
        return;
      }
      throw new Error("Clipboard API unavailable");
    } catch {
      try {
        if (messageTextareaRef.current) {
          messageTextareaRef.current.focus();
          messageTextareaRef.current.select();
          messageTextareaRef.current.setSelectionRange(
            0,
            generatedOrder.message.length
          );
          const ok = document.execCommand("copy");
          if (ok) {
            setCopiedRef(generatedOrder.orderReference);
            showToast({
              title: "Order message copied successfully!",
              tone: "success",
            });
            return;
          }
        }
      } catch {
        // Fallback below
      }
      setCopyFallbackRecord({
        ref: generatedOrder.orderReference,
        note: "Automatic clipboard access was blocked by your browser. Select and copy the formatted message manually from the box above.",
      });
    }
  };

  const whatsappUrl = generatedOrder
    ? buildWhatsAppOrderUrl(generatedOrder.message)
    : STORE_SETTINGS.channels.whatsapp.baseUrl;

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
      {/* Left: Configurator Form */}
      <div className="lg:col-span-7">
        <form
          onSubmit={(event) => {
            event.preventDefault();
            handleGenerateOrder();
          }}
          noValidate
          className="space-y-8 rounded-2xl border border-border bg-surface p-6 sm:p-8"
        >
          {/* Mode Toggle if Cart has items */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-5">
            <div>
              <h2 className="font-display text-xl font-semibold text-ink">
                1. Choose What You Are Ordering
              </h2>
              <p className="mt-1 text-xs text-muted">
                Configure an individual asset or submit items stored in your
                shopping cart.
              </p>
            </div>
            {cart.length > 0 ? (
              <div className="inline-flex rounded-lg border border-border bg-bg-secondary p-1">
                <button
                  type="button"
                  onClick={() => onSwitchMode("single")}
                  className={cn(
                    "rounded-md px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer",
                    orderMode === "single"
                      ? "bg-surface text-ink shadow-xs"
                      : "text-muted hover:text-ink"
                  )}
                >
                  Single Product
                </button>
                <button
                  type="button"
                  onClick={() => onSwitchMode("cart")}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer",
                    orderMode === "cart"
                      ? "bg-surface text-ink shadow-xs"
                      : "text-muted hover:text-ink"
                  )}
                >
                  <ShoppingBag className="h-3.5 w-3.5" />
                  Cart ({cart.length})
                </button>
              </div>
            ) : null}
          </div>

          {orderMode === "cart" && cart.length > 0 ? (
            <div className="space-y-3 rounded-xl border border-border bg-bg-secondary/60 p-4">
              <div className="flex items-center justify-between">
                <p className="text-xs font-semibold uppercase tracking-[0.08em] text-ink">
                  Items From Your Browser Cart
                </p>
                <Link
                  href="/shop"
                  className="text-xs font-medium text-brand-ink hover:underline"
                >
                  Add more items
                </Link>
              </div>
              <ul className="divide-y divide-border">
                {cart.map((item) => (
                  <li
                    key={item.id}
                    className="flex items-center justify-between gap-3 py-2.5 text-sm"
                  >
                    <div>
                      <p className="font-medium text-ink">{item.title}</p>
                      <p className="text-xs text-muted">
                        {item.packageName} &times; {item.quantity}
                      </p>
                    </div>
                    <span className="tabular-nums font-semibold text-ink">
                      {formatIDR(item.unitPrice * item.quantity)}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <div className="space-y-6">
              <div>
                <label
                  htmlFor="order-product-select"
                  className="block text-xs font-semibold uppercase tracking-[0.08em] text-ink"
                >
                  Selected Product
                </label>
                <Select
                  id="order-product-select"
                  value={selectedProduct.slug}
                  onChange={(e) => onSelectProduct(e.target.value)}
                  className="mt-2"
                >
                  {PRODUCTS.map((item) => (
                    <option key={item.id} value={item.slug}>
                      {item.title} — {item.category_label} (
                      {item.is_starting_price ? "From " : ""}
                      {formatIDR(item.price)})
                    </option>
                  ))}
                </Select>

                <div className="mt-2.5 flex flex-wrap items-center gap-2">
                  <Badge
                    variant={
                      selectedProduct.data_status === "ready" ? "soft" : "outline"
                    }
                  >
                    {selectedProduct.data_status === "ready"
                      ? "Commission Ready"
                      : "Development Sample Pack"}
                  </Badge>
                  <Link
                    href={`/shop/${selectedProduct.slug}`}
                    className="text-xs font-medium text-brand-ink hover:underline underline-offset-4"
                  >
                    View full product specs
                  </Link>
                </div>
              </div>

              {/* Conditional Fields by Product Kind */}
              {selectedProduct.configurator_kind === "motion-graphics" ? (
                <div className="space-y-5 border-t border-border pt-6">
                  <h3 className="font-display text-lg font-semibold text-ink">
                    2. Motion Graphics Customization
                  </h3>

                  {selectedProduct.packages ? (
                    <div>
                      <label
                        htmlFor="mg-package"
                        className="block text-xs font-semibold uppercase tracking-[0.08em] text-ink"
                      >
                        Product Package
                      </label>
                      <Select
                        id="mg-package"
                        value={motionOptions.packageId}
                        onChange={(e) => {
                          const pkg = selectedProduct.packages?.find(
                            (p) => p.id === e.target.value
                          );
                          setMotionOptions((prev) => ({
                            ...prev,
                            packageId: e.target.value,
                            packageName: pkg?.name ?? prev.packageName,
                          }));
                        }}
                        className="mt-2"
                      >
                        {selectedProduct.packages.map((pkg) => (
                          <option key={pkg.id} value={pkg.id}>
                            {pkg.name} ({formatIDR(pkg.price)}) —{" "}
                            {pkg.description}
                          </option>
                        ))}
                      </Select>
                    </div>
                  ) : null}

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="mg-style"
                        className="block text-xs font-semibold uppercase tracking-[0.08em] text-ink"
                      >
                        Animation Style
                      </label>
                      <Select
                        id="mg-style"
                        value={motionOptions.animationStyle}
                        onChange={(e) =>
                          setMotionOptions((prev) => ({
                            ...prev,
                            animationStyle: e.target.value,
                          }))
                        }
                        className="mt-2"
                      >
                        {ANIMATION_STYLES.map((style) => (
                          <option key={style} value={style}>
                            {style}
                          </option>
                        ))}
                      </Select>
                    </div>

                    <div>
                      <label
                        htmlFor="mg-software"
                        className="block text-xs font-semibold uppercase tracking-[0.08em] text-ink"
                      >
                        Video Editing Software
                      </label>
                      <Select
                        id="mg-software"
                        value={motionOptions.editingSoftware}
                        onChange={(e) =>
                          setMotionOptions((prev) => ({
                            ...prev,
                            editingSoftware: e.target
                              .value as MotionGraphicsCustomization["editingSoftware"],
                          }))
                        }
                        className="mt-2"
                      >
                        {EDITING_SOFTWARE.map((sw) => (
                          <option key={sw} value={sw}>
                            {sw}
                          </option>
                        ))}
                      </Select>
                    </div>

                    <div>
                      <label
                        htmlFor="mg-resolution"
                        className="block text-xs font-semibold uppercase tracking-[0.08em] text-ink"
                      >
                        Preferred Resolution
                      </label>
                      <Select
                        id="mg-resolution"
                        value={motionOptions.resolution}
                        onChange={(e) =>
                          setMotionOptions((prev) => ({
                            ...prev,
                            resolution: e.target
                              .value as MotionGraphicsCustomization["resolution"],
                          }))
                        }
                        className="mt-2"
                      >
                        {RESOLUTIONS.map((res) => (
                          <option key={res} value={res}>
                            {res}
                          </option>
                        ))}
                      </Select>
                    </div>

                    <div>
                      <label
                        htmlFor="mg-ratio"
                        className="block text-xs font-semibold uppercase tracking-[0.08em] text-ink"
                      >
                        Preferred Aspect Ratio
                      </label>
                      <Select
                        id="mg-ratio"
                        value={motionOptions.aspectRatio}
                        onChange={(e) =>
                          setMotionOptions((prev) => ({
                            ...prev,
                            aspectRatio: e.target
                              .value as MotionGraphicsCustomization["aspectRatio"],
                          }))
                        }
                        className="mt-2"
                      >
                        {ASPECT_RATIOS.map((ratio) => (
                          <option key={ratio} value={ratio}>
                            {ratio}
                          </option>
                        ))}
                      </Select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="mg-color"
                        className="block text-xs font-semibold uppercase tracking-[0.08em] text-ink"
                      >
                        Color Preference
                      </label>
                      <Input
                        id="mg-color"
                        value={motionOptions.mainColor}
                        onChange={(e) =>
                          setMotionOptions((prev) => ({
                            ...prev,
                            mainColor: e.target.value,
                          }))
                        }
                        placeholder="e.g. Red (#AE3838), Charcoal"
                        className="mt-2"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="mg-text"
                        className="block text-xs font-semibold uppercase tracking-[0.08em] text-ink"
                      >
                        Custom Text / Channel Title
                      </label>
                      <Input
                        id="mg-text"
                        value={motionOptions.customText}
                        onChange={(e) =>
                          setMotionOptions((prev) => ({
                            ...prev,
                            customText: e.target.value,
                          }))
                        }
                        placeholder="e.g. ZEDORA"
                        className="mt-2"
                      />
                    </div>
                  </div>
                </div>
              ) : selectedProduct.configurator_kind === "custom-skin" ? (
                <div className="space-y-5 border-t border-border pt-6">
                  <h3 className="font-display text-lg font-semibold text-ink">
                    2. Custom Character Skin Brief
                  </h3>

                  {selectedProduct.packages ? (
                    <div>
                      <label
                        htmlFor="skin-package"
                        className="block text-xs font-semibold uppercase tracking-[0.08em] text-ink"
                      >
                        Skin Package
                      </label>
                      <Select
                        id="skin-package"
                        value={skinOptions.packageId}
                        onChange={(e) => {
                          const pkg = selectedProduct.packages?.find(
                            (p) => p.id === e.target.value
                          );
                          setSkinOptions((prev) => ({
                            ...prev,
                            packageId: e.target.value,
                            packageName: pkg?.name ?? prev.packageName,
                          }));
                        }}
                        className="mt-2"
                      >
                        {selectedProduct.packages.map((pkg) => (
                          <option key={pkg.id} value={pkg.id}>
                            {pkg.name} ({formatIDR(pkg.price)}) —{" "}
                            {pkg.description}
                          </option>
                        ))}
                      </Select>
                    </div>
                  ) : null}

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="skin-char-name"
                        className="block text-xs font-semibold uppercase tracking-[0.08em] text-ink"
                      >
                        Character Name
                      </label>
                      <Input
                        id="skin-char-name"
                        value={skinOptions.characterName}
                        onChange={(e) =>
                          setSkinOptions((prev) => ({
                            ...prev,
                            characterName: e.target.value,
                          }))
                        }
                        placeholder="e.g. Kaelen Vanguard"
                        className="mt-2"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="skin-style"
                        className="block text-xs font-semibold uppercase tracking-[0.08em] text-ink"
                      >
                        Preferred Style / Arm Model
                      </label>
                      <Select
                        id="skin-style"
                        value={skinOptions.preferredStyle}
                        onChange={(e) =>
                          setSkinOptions((prev) => ({
                            ...prev,
                            preferredStyle: e.target
                              .value as CustomSkinCustomization["preferredStyle"],
                          }))
                        }
                        className="mt-2"
                      >
                        {SKIN_STYLES.map((style) => (
                          <option key={style} value={style}>
                            {style}
                          </option>
                        ))}
                      </Select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="skin-palette"
                      className="block text-xs font-semibold uppercase tracking-[0.08em] text-ink"
                    >
                      Color Palette
                    </label>
                    <Input
                      id="skin-palette"
                      value={skinOptions.colorPalette}
                      onChange={(e) =>
                        setSkinOptions((prev) => ({
                          ...prev,
                          colorPalette: e.target.value,
                        }))
                      }
                      placeholder="e.g. Dark Slate, Crimson Red, Warm Off-White"
                      className="mt-2"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="skin-outfit"
                      className="block text-xs font-semibold uppercase tracking-[0.08em] text-ink"
                    >
                      Outfit Description
                    </label>
                    <Textarea
                      id="skin-outfit"
                      value={skinOptions.outfitDescription}
                      onChange={(e) =>
                        setSkinOptions((prev) => ({
                          ...prev,
                          outfitDescription: e.target.value,
                        }))
                      }
                      placeholder="Describe jacket, hood, armor trim, footwear, hair, or accessories (original character concepts only)."
                      className="mt-2"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="skin-reference-note"
                      className="block text-xs font-semibold uppercase tracking-[0.08em] text-ink"
                    >
                      Character Reference Image or Link
                    </label>
                    <Input
                      id="skin-reference-note"
                      value={skinOptions.referenceNote}
                      onChange={(e) =>
                        setSkinOptions((prev) => ({
                          ...prev,
                          referenceNote: e.target.value,
                        }))
                      }
                      placeholder="Paste moodboard link or describe reference notes..."
                      className="mt-2"
                    />
                    <div className="mt-3 flex flex-wrap items-center gap-3">
                      <label className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-lg border border-border bg-bg-secondary px-3.5 text-xs font-medium text-ink transition-colors hover:border-border-strong">
                        <FileImage className="h-4 w-4 text-brand-ink" />
                        <span>
                          {skinOptions.referenceFileName
                            ? `Selected: ${skinOptions.referenceFileName}`
                            : "Attach Local Reference Preview (Browser Only)"}
                        </span>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleReferenceFileChange}
                          className="sr-only"
                        />
                      </label>
                      {referencePreviewUrl ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={referencePreviewUrl}
                          alt="Local character reference preview"
                          className="h-12 w-12 rounded-lg border border-border object-cover"
                        />
                      ) : null}
                    </div>
                    <p className="mt-1.5 text-xs text-muted">
                      Files stay strictly in your browser—send the image
                      directly once your chat with ZEDORA opens.
                    </p>
                  </div>
                </div>
              ) : (
                <div className="space-y-5 border-t border-border pt-6">
                  <h3 className="font-display text-lg font-semibold text-ink">
                    2. Ready Digital Edition &amp; Quantity
                  </h3>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <div className="sm:col-span-2">
                      <label
                        htmlFor="ready-package"
                        className="block text-xs font-semibold uppercase tracking-[0.08em] text-ink"
                      >
                        Package / Edition
                      </label>
                      <Select
                        id="ready-package"
                        value={readyOptions.packageId}
                        onChange={(e) => {
                          const pkg = selectedProduct.packages?.find(
                            (p) => p.id === e.target.value
                          );
                          setReadyOptions((prev) => ({
                            ...prev,
                            packageId: e.target.value,
                            packageName: pkg?.name ?? prev.packageName,
                          }));
                        }}
                        className="mt-2"
                      >
                        {(selectedProduct.packages ?? []).map((pkg) => (
                          <option key={pkg.id} value={pkg.id}>
                            {pkg.name} — {formatIDR(pkg.price)}
                          </option>
                        ))}
                      </Select>
                    </div>

                    <div>
                      <span className="block text-xs font-semibold uppercase tracking-[0.08em] text-ink">
                        Quantity / Seats
                      </span>
                      <div className="mt-2 flex h-11 items-center justify-between rounded-lg border border-border bg-surface px-2">
                        <button
                          type="button"
                          onClick={() =>
                            setReadyOptions((prev) => ({
                              ...prev,
                              quantity: Math.max(1, prev.quantity - 1),
                            }))
                          }
                          aria-label="Decrease quantity"
                          className="flex h-8 w-8 items-center justify-center rounded text-ink hover:bg-bg-secondary cursor-pointer"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="tabular-nums text-sm font-semibold text-ink">
                          {readyOptions.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            setReadyOptions((prev) => ({
                              ...prev,
                              quantity: prev.quantity + 1,
                            }))
                          }
                          aria-label="Increase quantity"
                          className="flex h-8 w-8 items-center justify-center rounded text-ink hover:bg-bg-secondary cursor-pointer"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Customer Details */}
          <div className="space-y-4 border-t border-border pt-6">
            <h3 className="font-display text-lg font-semibold text-ink">
              3. Customer Information &amp; Notes
            </h3>

            <div>
              <label
                htmlFor="customer-name"
                className="block text-xs font-semibold uppercase tracking-[0.08em] text-ink"
              >
                Your Name or Creator Handle *
              </label>
              <Input
                ref={customerNameInputRef}
                id="customer-name"
                value={customerName}
                onChange={(e) => {
                  setCustomerName(e.target.value);
                  if (nameError) setNameError(null);
                }}
                placeholder="e.g. Arya / StudioKarya"
                aria-invalid={Boolean(nameError)}
                aria-describedby={nameError ? "customer-name-error" : undefined}
                className={cn("mt-2", nameError ? "border-brand" : "")}
              />
              {nameError ? (
                <p
                  id="customer-name-error"
                  role="alert"
                  className="mt-2 flex items-center gap-1.5 text-xs font-medium text-brand-ink"
                >
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                  {nameError}
                </p>
              ) : null}
            </div>

            <div>
              <label
                htmlFor="additional-notes"
                className="block text-xs font-semibold uppercase tracking-[0.08em] text-ink"
              >
                Additional Instructions (Optional)
              </label>
              <Textarea
                id="additional-notes"
                value={additionalNotes}
                onChange={(e) => setAdditionalNotes(e.target.value)}
                placeholder="Deadline notes, pacing style, or special export instructions..."
                className="mt-2"
              />
            </div>
          </div>

          <div className="pt-2">
            <Button
              type="button"
              variant="primary"
              size="lg"
              onClick={handleGenerateOrder}
              className="w-full"
            >
              {generatedOrder ? (
                <>
                  <RefreshCw className="h-4 w-4" />
                  Regenerate Order Message
                </>
              ) : (
                "Generate Order Message"
              )}
            </Button>
          </div>
        </form>
      </div>

      {/* Right: Live Order Summary + Generated Message + Seller Channels */}
      <div className="space-y-6 lg:col-span-5">
        {/* Live Summary */}
        <section
          aria-label="Order summary"
          className="rounded-2xl border border-border bg-surface p-6"
        >
          <h2 className="font-display text-lg font-semibold text-ink">
            Order Summary
          </h2>

          <dl className="mt-5 space-y-3 text-sm">
            <div className="flex items-start justify-between gap-4">
              <dt className="text-muted">Customer</dt>
              <dd className="text-right font-medium text-ink">
                {customerName.trim() || "Not entered yet"}
              </dd>
            </div>
            <div className="flex items-start justify-between gap-4">
              <dt className="text-muted">Selection</dt>
              <dd className="text-right font-medium text-ink">
                {orderMode === "cart"
                  ? `${cart.length} item(s) from cart`
                  : selectedProduct.title}
              </dd>
            </div>
            <div className="flex items-start justify-between gap-4">
              <dt className="text-muted">Package</dt>
              <dd className="text-right font-medium text-ink">
                {liveSummary.packageLabel}
              </dd>
            </div>
            <div className="flex items-start justify-between gap-4">
              <dt className="text-muted">Quantity</dt>
              <dd className="tabular-nums text-right font-medium text-ink">
                {liveSummary.quantity}
              </dd>
            </div>

            {orderMode === "single" &&
            selectedProduct.configurator_kind === "motion-graphics" ? (
              <div className="border-t border-border pt-3 text-xs text-muted space-y-1">
                <p>
                  <span className="font-medium text-ink">Specs:</span>{" "}
                  {motionOptions.resolution} · {motionOptions.aspectRatio} ·{" "}
                  {motionOptions.editingSoftware}
                </p>
                <p>
                  <span className="font-medium text-ink">Style:</span>{" "}
                  {motionOptions.animationStyle} · Color:{" "}
                  {motionOptions.mainColor || "Default"}
                </p>
                <p>
                  <span className="font-medium text-ink">Custom Text:</span>{" "}
                  {motionOptions.customText || "None"}
                </p>
              </div>
            ) : null}

            {orderMode === "single" &&
            selectedProduct.configurator_kind === "custom-skin" ? (
              <div className="border-t border-border pt-3 text-xs text-muted space-y-1">
                <p>
                  <span className="font-medium text-ink">Character:</span>{" "}
                  {skinOptions.characterName || "Unnamed"} (
                  {skinOptions.preferredStyle})
                </p>
                <p>
                  <span className="font-medium text-ink">Palette:</span>{" "}
                  {skinOptions.colorPalette || "Open"}
                </p>
              </div>
            ) : null}

            {additionalNotes.trim() ? (
              <div className="border-t border-border pt-3 text-xs text-muted">
                <span className="font-medium text-ink">Instructions: </span>
                {additionalNotes.trim()}
              </div>
            ) : null}

            <div className="flex items-baseline justify-between border-t border-border pt-4">
              <dt className="font-medium text-ink">Estimated Total</dt>
              <dd className="tabular-nums font-display text-2xl font-bold text-ink">
                {formatIDR(liveSummary.estimatedTotal)}
              </dd>
            </div>
          </dl>

          {liveSummary.requiresConfirmation ? (
            <p className="mt-3 rounded-lg bg-brand-soft px-3 py-2 text-xs font-medium text-brand-soft-text">
              {STORE_SETTINGS.notices.customPricingNotice}
            </p>
          ) : null}
        </section>

        {/* Mandatory Notices */}
        <section
          aria-label="Important order and payment notices"
          className="rounded-2xl border border-brand/30 bg-brand-soft/45 p-5"
        >
          <div className="flex items-start gap-3">
            <ShieldAlert
              className="mt-0.5 h-5 w-5 shrink-0 text-brand-ink"
              aria-hidden="true"
            />
            <div className="space-y-2 text-xs leading-relaxed text-ink">
              <p className="font-semibold">
                {STORE_SETTINGS.notices.orderNotConfirmed}
              </p>
              <p className="text-muted">
                {STORE_SETTINGS.notices.manualPaymentNotice}
              </p>
              <p className="text-muted">
                Payment instructions (including verified merchant QRIS) are
                shared directly by ZEDORA only after your request is reviewed
                and confirmed.
              </p>
            </div>
          </div>
        </section>

        {/* Generated Order Message & Direct Contact Channels */}
        {generatedOrder ? (
          <section
            ref={generatedSectionRef}
            id="generated-order-section"
            aria-label="Generated order message and contact channels"
            className="space-y-5 rounded-2xl border border-border bg-surface p-6 shadow-[var(--shadow-subtle)]"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="font-display text-lg font-semibold text-ink">
                  Generated Order Message
                </h2>
                <p className="mt-0.5 font-mono text-xs text-muted">
                  Ref: {generatedOrder.orderReference} ·{" "}
                  {STORE_SETTINGS.notices.temporaryRefNotice}
                </p>
              </div>
              <Badge variant="brand">Ready to Send</Badge>
            </div>

            <Textarea
              ref={messageTextareaRef}
              readOnly
              value={generatedOrder.message}
              rows={14}
              aria-label="Generated order request message"
              className="font-mono text-xs leading-relaxed bg-bg-secondary"
            />

            <div className="space-y-2">
              <Button
                type="button"
                variant="secondary"
                size="lg"
                onClick={handleCopyMessage}
                className="w-full"
              >
                {copiedSuccess ? (
                  <>
                    <Check className="h-4 w-4 text-brand-ink" />
                    Order message copied successfully!
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    Copy Order Message
                  </>
                )}
              </Button>
              {copyFallbackNote ? (
                <p className="text-xs leading-relaxed text-brand-ink">
                  {copyFallbackNote}
                </p>
              ) : null}
            </div>

            <div className="space-y-3 border-t border-border pt-5">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-display text-base font-semibold text-ink">
                  Contact ZEDORA to Submit
                </h3>
                <span className="text-[11px] font-medium text-muted">
                  Placeholder links until configured
                </span>
              </div>

              <div className="space-y-3">
                {/* WhatsApp */}
                <div className="rounded-xl border border-border bg-bg-secondary/60 p-4">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(
                      buttonVariants({ variant: "primary", size: "md" }),
                      "w-full"
                    )}
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    {STORE_SETTINGS.channels.whatsapp.ctaLabel}
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  <p className="mt-2 text-xs leading-relaxed text-muted">
                    {STORE_SETTINGS.channels.whatsapp.instructions} (
                    {STORE_SETTINGS.channels.whatsapp.handleDisplay})
                  </p>
                </div>

                {/* Instagram */}
                <div className="rounded-xl border border-border bg-bg-secondary/60 p-4">
                  <a
                    href={STORE_SETTINGS.channels.instagram.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(
                      buttonVariants({ variant: "outline", size: "md" }),
                      "w-full"
                    )}
                  >
                    {STORE_SETTINGS.channels.instagram.ctaLabel}
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  <p className="mt-2 text-xs leading-relaxed text-muted">
                    {STORE_SETTINGS.channels.instagram.instructions} (
                    {STORE_SETTINGS.channels.instagram.handleDisplay})
                  </p>
                </div>

                {/* Discord */}
                <div className="rounded-xl border border-border bg-bg-secondary/60 p-4">
                  <a
                    href={STORE_SETTINGS.channels.discord.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(
                      buttonVariants({ variant: "outline", size: "md" }),
                      "w-full"
                    )}
                  >
                    {STORE_SETTINGS.channels.discord.ctaLabel}
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  <p className="mt-2 text-xs leading-relaxed text-muted">
                    {STORE_SETTINGS.channels.discord.instructions} (
                    {STORE_SETTINGS.channels.discord.handleDisplay})
                  </p>
                </div>
              </div>
            </div>
          </section>
        ) : (
          <section className="rounded-2xl border border-dashed border-border-strong bg-bg-secondary/40 p-6 text-center">
            <p className="font-display text-base font-semibold text-ink">
              Order Message Preview Appears Here
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-muted">
              Complete your customization options and enter your name, then
              select &ldquo;Generate Order Message&rdquo; to create your
              copyable request and unlock WhatsApp, Instagram, and Discord
              contact buttons.
            </p>
          </section>
        )}
      </div>
    </div>
  );
}
