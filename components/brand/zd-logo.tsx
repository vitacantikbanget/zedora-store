import Image from "next/image";
import { cn } from "@/lib/utils";

interface ZdLogoProps {
  size?: "sm" | "md" | "lg";
  className?: string;
}

/**
 * ZEDORA brand capsule logo switching between light-mode (#222222 on #ae3838)
 * and dark-mode (#f6f4f0 on #ae3838) artwork automatically via theme class.
 */
export function ZdLogo({ size = "md", className }: ZdLogoProps) {
  const heightClass = {
    sm: "h-8 w-auto",
    md: "h-8 w-auto min-[400px]:h-9 sm:h-10",
    lg: "h-10 w-auto sm:h-11",
  };

  return (
    <span className={cn("inline-flex items-center select-none", className)}>
      <Image
        src="/images/logo-light.png"
        alt="ZEDORA"
        width={959}
        height={302}
        priority
        className={cn(heightClass[size], "block dark:hidden")}
      />
      <Image
        src="/images/logo-dark.png"
        alt="ZEDORA"
        width={959}
        height={302}
        priority
        className={cn(heightClass[size], "hidden dark:block")}
      />
    </span>
  );
}
