import type { AIInsight } from "@/lib/dummy-data";

type AIInsightsPanelProps = {
  insights: AIInsight[];
};

const sentimentStyles = {
  bullish: {
    label: "Bullish",
    badge: "bg-[#089981]/10 text-[#089981] ring-[#089981]/20",
    dot: "bg-[#089981]",
  },
  bearish: {
    label: "Bearish",
    badge: "bg-[#f23645]/10 text-[#f23645] ring-[#f23645]/20",
    dot: "bg-[#f23645]",
  },
  neutral: {
    label: "Neutral",
    badge: "bg-zinc-500/10 text-zinc-400 ring-zinc-500/20",
    dot: "bg-zinc-400",
  },
};

export function AIInsightsPanel({ insights }: AIInsightsPanelProps) {
  return (
    <aside className="flex w-80 shrink-0 flex-col rounded-xl border border-[#1e1e1e] bg-[#111111]">
      <div className="border-b border-[#1e1e1e] px-4 py-4">
        <div className="flex items-center gap-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#089981]/15">
            <svg className="h-4 w-4 text-[#089981]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
            </svg>
          </div>
          <div>
            <h2 className="text-sm font-semibold text-white">AI Market Insights</h2>
            <p className="text-[11px] text-zinc-500">Powered by TradeMind AI</p>
          </div>
        </div>
      </div>

      <div className="flex-1 space-y-3 overflow-y-auto p-4">
        {insights.map((insight) => {
          const style = sentimentStyles[insight.sentiment];

          return (
            <article
              key={insight.id}
              className="rounded-lg border border-[#1e1e1e] bg-[#0b0b0b] p-3 transition hover:border-[#089981]/20"
            >
              <div className="flex items-start justify-between gap-2">
                <h3 className="text-sm font-medium leading-snug text-zinc-200">
                  {insight.title}
                </h3>
                <span
                  className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold ring-1 ${style.badge}`}
                >
                  {style.label}
                </span>
              </div>

              <p className="mt-2 text-xs leading-relaxed text-zinc-500">{insight.summary}</p>

              <div className="mt-3 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] text-zinc-600">Confidence</span>
                  <div className="h-1.5 w-16 overflow-hidden rounded-full bg-[#1e1e1e]">
                    <div
                      className={`h-full rounded-full ${style.dot}`}
                      style={{ width: `${insight.confidence}%` }}
                    />
                  </div>
                  <span className="font-mono text-[10px] text-zinc-400">{insight.confidence}%</span>
                </div>
                <time className="text-[10px] text-zinc-600">{insight.timestamp}</time>
              </div>
            </article>
          );
        })}
      </div>

      <div className="border-t border-[#1e1e1e] p-4">
        <button
          type="button"
          className="w-full rounded-lg border border-[#089981]/30 bg-[#089981]/5 py-2 text-xs font-semibold text-[#089981] transition hover:bg-[#089981]/10"
        >
          View All Insights →
        </button>
      </div>
    </aside>
  );
}
