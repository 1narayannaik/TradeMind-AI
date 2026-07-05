import type { ReactNode } from "react";
import { cn } from "@/utils";

type TableProps = {
  children: ReactNode;
  className?: string;
  minWidth?: string;
};

export function Table({ children, className, minWidth = "640px" }: TableProps) {
  return (
    <div className="overflow-x-auto">
      <table
        className={cn("w-full text-left text-sm", className)}
        style={{ minWidth }}
      >
        {children}
      </table>
    </div>
  );
}

export function TableHeader({ children }: { children: ReactNode }) {
  return <thead>{children}</thead>;
}

export function TableBody({ children }: { children: ReactNode }) {
  return <tbody>{children}</tbody>;
}

export function TableHeadRow({ children }: { children: ReactNode }) {
  return (
    <tr className="border-b border-[#1e1e1e] text-[11px] font-medium uppercase tracking-wider text-zinc-500">
      {children}
    </tr>
  );
}

type TableHeadProps = {
  children: ReactNode;
  align?: "left" | "right";
  className?: string;
};

export function TableHead({
  children,
  align = "left",
  className,
}: TableHeadProps) {
  return (
    <th
      className={cn(
        "px-5 py-3 font-medium",
        align === "right" && "text-right",
        className
      )}
    >
      {children}
    </th>
  );
}

type TableRowProps = {
  children: ReactNode;
  isLast?: boolean;
};

export function TableRow({ children, isLast = false }: TableRowProps) {
  return (
    <tr
      className={cn(
        "border-b border-[#1e1e1e]/60 transition hover:bg-[#141414]",
        isLast && "border-b-0"
      )}
    >
      {children}
    </tr>
  );
}

type TableCellProps = {
  children: ReactNode;
  align?: "left" | "right";
  className?: string;
};

export function TableCell({
  children,
  align = "left",
  className,
}: TableCellProps) {
  return (
    <td
      className={cn(
        "px-5 py-3.5",
        align === "right" && "text-right",
        className
      )}
    >
      {children}
    </td>
  );
}
