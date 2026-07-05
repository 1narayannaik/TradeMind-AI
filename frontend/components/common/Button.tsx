import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/utils";

type ButtonVariant = "primary" | "ghost" | "outline" | "link";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  fullWidth?: boolean;
};

const buttonVariants: Record<ButtonVariant, string> = {
  primary:
    "rounded-md bg-[#089981] px-3 py-1.5 text-xs font-semibold text-black transition hover:bg-[#0ab394]",
  ghost:
    "rounded-lg p-2 text-zinc-400 transition hover:bg-[#141414] hover:text-zinc-200",
  outline:
    "rounded-lg border border-[#089981]/30 bg-[#089981]/5 py-2 text-xs font-semibold text-[#089981] transition hover:bg-[#089981]/10",
  link: "text-xs font-medium text-[#089981] transition hover:text-[#0ab394]",
};

export function Button({
  variant = "primary",
  fullWidth = false,
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      type="button"
      className={cn(
        buttonVariants[variant],
        fullWidth && "w-full",
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
