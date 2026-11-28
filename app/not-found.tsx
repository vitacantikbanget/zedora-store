import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center justify-center px-4 py-24 text-center sm:px-6">
      <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-brand-ink">
        404 · Route Not Found
      </p>
      <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
        This ZEDORA page could not be found.
      </h1>
      <p className="mt-4 text-base leading-relaxed text-muted">
        The asset or route you requested may have moved or does not exist in our
        catalog.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className={cn(buttonVariants({ variant: "primary", size: "md" }))}
        >
          Return Home
        </Link>
        <Link
          href="/shop"
          className={cn(buttonVariants({ variant: "outline", size: "md" }))}
        >
          Explore Shop
        </Link>
      </div>
    </div>
  );
}
