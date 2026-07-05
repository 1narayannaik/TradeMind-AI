import type { SummaryMetric } from "@/lib/dummy-data";

type SummaryCardProps = {
  metric: SummaryMetric;
};

export function SummaryCard({ metric }: SummaryCardProps) {
  const changeColor = metric.isPositive ? "text-[#089981]" : "text-[#f23645]";

  return (
    <div className="group rounded-xl border border-[#1e1e1e] bg-[#111111] p-4 transition hover:border-[#089981]/20 hover:bg-[#141414]">
      <div className="flex items-start justify-between">
        <p className="text-xs font-medium uppercase tracking-wider text-zinc-500">
          {metric.label}
        </p>
        <span
          className={`rounded px-1.5 py-0.5 text-[10px] font-semibold ${
            metric.isPositive
              ? "bg-[#089981]/10 text-[#089981]"
              : "bg-[#f23645]/10 text-[#f23645]"
          }`}
        >
          {metric.changePercent}
        </span>
      </div>

      <p className="mt-2 font-mono text-2xl font-semibold tracking-tight text-white">
        {metric.value}
      </p>

      <div className="mt-2 flex items-center gap-2">
        <span className={`text-sm font-medium ${changeColor}`}>{metric.change}</span>
        {metric.sublabel && (
          <span className="text-[11px] text-zinc-600">{metric.sublabel}</span>
        )}
      </div>

      <div className="mt-3 h-1 overflow-hidden rounded-full bg-[#1e1e1e]">
        <div
          className={`h-full rounded-full transition-all group-hover:opacity-100 ${
            metric.isPositive ? "bg-[#089981]/60" : "bg-[#f23645]/60"
          }`}
          style={{ width: metric.isPositive ? "72%" : "38%" }}
        />
      </div>
    </div>
  );
}
