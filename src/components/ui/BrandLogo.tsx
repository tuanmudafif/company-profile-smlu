import React from "react";
import { cn } from "@/lib/utils";

interface BrandLogoProps {
  variant?: "dark" | "light";
  compact?: boolean;
  logoUrl?: string | null;
  companyName?: string;
  className?: string;
}

export function BrandLogo({
  variant = "dark",
  compact = false,
  logoUrl,
  companyName = "PT SARANA MITRALINDO UTAMA",
  className,
}: BrandLogoProps) {
  const isLight = variant === "light";

  return (
    <div className={cn("inline-flex items-center gap-3 select-none", className)}>
      {logoUrl ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={logoUrl}
          alt={companyName}
          className="h-9 w-9 rounded-xl object-contain"
        />
      ) : (
        <span
          className={cn(
            "relative flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-transform duration-300",
            isLight
              ? "bg-white/15 ring-1 ring-white/25 text-white backdrop-blur-md"
              : "bg-gradient-to-br from-[#0B3D91] to-[#1565C0] text-white shadow-sm"
          )}
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 28 28"
            fill="none"
            className="h-5 w-5"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M5 19.5L14 5L23 19.5H18.2L14 12.6L9.8 19.5H5Z"
              fill="currentColor"
            />
            <path
              d="M9.5 22.5H18.5"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
          </svg>
        </span>
      )}
      {!compact && (
        <div className="flex flex-col leading-tight">
          <span
            className={cn(
              "font-display text-[13px] font-bold tracking-[0.06em] sm:text-[14px]",
              isLight ? "text-white" : "text-[#071B35]"
            )}
          >
            SARANA MITRALINDO
          </span>
          <span
            className={cn(
              "text-[10px] font-medium tracking-[0.18em] uppercase",
              isLight ? "text-[#EAF3FF]/80" : "text-[#1565C0]"
            )}
          >
            UTAMA
          </span>
        </div>
      )}
    </div>
  );
}
