import React from "react";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "outline" | "ghost" | "danger" | "light";
type ButtonSize = "sm" | "md" | "lg";

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-[#0B3D91] text-white hover:bg-[#1565C0] shadow-[0_8px_24px_-10px_rgba(11,61,145,0.6)]",
  secondary:
    "bg-[#EAF3FF] text-[#0B3D91] hover:bg-[#d8e9ff]",
  outline:
    "border border-[#071B35]/15 bg-white text-[#071B35] hover:border-[#0B3D91]/40 hover:bg-[#F5F8FD]",
  ghost:
    "text-[#071B35] hover:bg-[#EAF3FF]/70 hover:text-[#0B3D91]",
  danger:
    "bg-red-600 text-white hover:bg-red-700",
  light:
    "bg-white text-[#071B35] hover:bg-[#EAF3FF] shadow-[0_10px_30px_-10px_rgba(7,27,53,0.35)]",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "h-9 px-4 text-xs rounded-full",
  md: "h-11 px-6 text-sm rounded-full",
  lg: "h-12 px-7 text-[15px] rounded-full",
};

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

export function Button({
  variant = "primary",
  size = "md",
  className,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        "inline-flex cursor-pointer items-center justify-center gap-2 font-medium transition-all duration-300 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-55",
        variantClasses[variant],
        sizeClasses[size],
        className
      )}
      {...props}
    />
  );
}

export function buttonStyles({
  variant = "primary",
  size = "md",
  className,
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
}) {
  return cn(
    "inline-flex items-center justify-center gap-2 font-medium transition-all duration-300 active:scale-[0.98]",
    variantClasses[variant],
    sizeClasses[size],
    className
  );
}
