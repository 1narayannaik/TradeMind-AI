import type { ReactNode } from "react";
import { cn } from "@/utils";

type BadgeVariant =
  | "bullish"
  | "bearish"
  | "neutral"
  | "buy"
  | "sell"
  | "filled"
  | "partial"
  | "pending"
  | "accent";

type BadgeProps = {
  children: ReactNode;
  variant?: BadgeVariant;
  className?: string;
  rounded?: "md" | "full";
  size?: "xs" | "sm";
};

const badgeVariants: Record<BadgeVariant, string> = {
  bullish: "bg-[#089981]/10 text-[#089981] ring-[#089981]/20",
  bearish: "bg-[#f23645]/10 text-[#f23645] ring-[#f23645]/20",
  neutral: "bg-zinc-500/10 text-zinc-400 ring-zinc-500/20",
  buy: "bg-[#089981]/10 text-[#089981]",
  sell: "bg-[#f23645]/10 text-[#f23645]",
  filled: "bg-[#089981]/10 text-[#089981]",
  partial: "bg-amber-500/10 text-amber-400",
  pending: "bg-zinc-500/10 text-zinc-400",
  accent: "bg-[#089981]/10 text-[#089981]",
};

export function Badge({
  children,
  variant = "neutral",
  className,
  rounded = "md",
  size = "sm",
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center font-semibold",
        size === "xs" ? "px-1.5 py-0.5 text-[10px]" : "px-2 py-0.5 text-xs",
        rounded === "full" ? "rounded-full" : "rounded",
        variant === "bullish" || variant === "bearish" || variant === "neutral"
          ? "ring-1"
          : "",
        badgeVariants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
