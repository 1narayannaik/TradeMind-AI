import type { AIInsight } from "@/types";
import { SENTIMENT_STYLES } from "@/constants";
import { Badge } from "@/components/common/Badge";
import { Button } from "@/components/common/Button";
import { Card, CardContent, CardHeader } from "@/components/common/Card";
import { SparklesIcon } from "@/components/common/Icons";
import { cn } from "@/utils";

type AIInsightsProps = {
  insights: AIInsight[];
};

export function AIInsights({ insights }: AIInsightsProps) {
  return (
    <Card as="aside" className="flex w-80 shrink-0 flex-col">
      <CardHeader className="px-4 py-4">
        <div className="flex items-center gap-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#089981]/15">
            <SparklesIcon className="h-4 w-4 text-[#089981]" />
          </div>
          <div>
            <h2 className="text-sm font-semibold text-white">AI Market Insights</h2>
            <p className="text-[11px] text-zinc-500">Powered by TradeMind AI</p>
          </div>
        </div>
      </CardHeader>

      <CardContent className="flex-1 space-y-3 overflow-y-auto">
        {insights.map((insight) => {
          const style = SENTIMENT_STYLES[insight.sentiment];

          return (
            <article
              key={insight.id}
              className="rounded-lg border border-[#1e1e1e] bg-[#0b0b0b] p-3 transition hover:border-[#089981]/20"
            >
              <div className="flex items-start justify-between gap-2">
                <h3 className="text-sm font-medium leading-snug text-zinc-200">
                  {insight.title}
                </h3>
                <Badge variant={insight.sentiment} size="xs" rounded="full">
                  {style.label}
                </Badge>
              </div>

              <p className="mt-2 text-xs leading-relaxed text-zinc-500">{insight.summary}</p>

              <div className="mt-3 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] text-zinc-600">Confidence</span>
                  <div className="h-1.5 w-16 overflow-hidden rounded-full bg-[#1e1e1e]">
                    <div
                      className={cn("h-full rounded-full", style.dot)}
                      style={{ width: `${insight.confidence}%` }}
                    />
                  </div>
                  <span className="font-mono text-[10px] text-zinc-400">
                    {insight.confidence}%
                  </span>
                </div>
                <time className="text-[10px] text-zinc-600">{insight.timestamp}</time>
              </div>
            </article>
          );
        })}
      </CardContent>

      <div className="border-t border-[#1e1e1e] p-4">
        <Button variant="outline" fullWidth>
          View All Insights →
        </Button>
      </div>
    </Card>
  );
}
