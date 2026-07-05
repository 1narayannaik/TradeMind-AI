import type { SummaryMetric } from "@/types";
import { Badge } from "@/components/common/Badge";
import { Card } from "@/components/common/Card";
import { cn } from "@/utils";

type SummaryCardProps = {
  metric: SummaryMetric;
};

function SummaryCard({ metric }: SummaryCardProps) {
  const changeColor = metric.isPositive ? "text-[#089981]" : "text-[#f23645]";

  return (
    <Card className="group p-4 transition hover:border-[#089981]/20 hover:bg-[#141414]">
      <div className="flex items-start justify-between">
        <p className="text-xs font-medium uppercase tracking-wider text-zinc-500">
          {metric.label}
        </p>
        <Badge
          variant={metric.isPositive ? "bullish" : "bearish"}
          size="xs"
          className="rounded px-1.5"
        >
          {metric.changePercent}
        </Badge>
      </div>

      <p className="mt-2 font-mono text-2xl font-semibold tracking-tight text-white">
        {metric.value}
      </p>

      <div className="mt-2 flex items-center gap-2">
        <span className={cn("text-sm font-medium", changeColor)}>{metric.change}</span>
        {metric.sublabel && (
          <span className="text-[11px] text-zinc-600">{metric.sublabel}</span>
        )}
      </div>

      <div className="mt-3 h-1 overflow-hidden rounded-full bg-[#1e1e1e]">
        <div
          className={cn(
            "h-full rounded-full transition-all group-hover:opacity-100",
            metric.isPositive ? "bg-[#089981]/60" : "bg-[#f23645]/60"
          )}
          style={{ width: metric.isPositive ? "72%" : "38%" }}
        />
      </div>
    </Card>
  );
}

type SummaryCardsProps = {
  metrics: SummaryMetric[];
};

export function SummaryCards({ metrics }: SummaryCardsProps) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {metrics.map((metric) => (
        <SummaryCard key={metric.id} metric={metric} />
      ))}
    </div>
  );
}
