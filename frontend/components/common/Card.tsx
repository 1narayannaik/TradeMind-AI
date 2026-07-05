import type { ReactNode } from "react";
import { cn } from "@/utils";

type CardElement = "div" | "section" | "aside" | "article";

type CardProps = {
  children: ReactNode;
  className?: string;
  as?: CardElement;
};

export function Card({ children, className, as: Component = "div" }: CardProps) {
  return (
    <Component
      className={cn(
        "rounded-xl border border-[var(--border)] bg-[var(--surface)]",
        className
      )}
    >
      {children}
    </Component>
  );
}

type CardHeaderProps = {
  children: ReactNode;
  className?: string;
};

export function CardHeader({ children, className }: CardHeaderProps) {
  return (
    <div className={cn("border-b border-[var(--border)] px-5 py-4", className)}>
      {children}
    </div>
  );
}

type CardContentProps = {
  children: ReactNode;
  className?: string;
};

export function CardContent({ children, className }: CardContentProps) {
  return <div className={cn("p-4", className)}>{children}</div>;
}

type CardFooterProps = {
  children: ReactNode;
  className?: string;
};

export function CardFooter({ children, className }: CardFooterProps) {
  return (
    <div className={cn("border-t border-[var(--border)] px-5 py-3", className)}>
      {children}
    </div>
  );
}
