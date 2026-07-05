import {
  CHART_TIMEFRAMES,
  DEFAULT_CHART_HEIGHT,
  DEFAULT_CHART_WIDTH,
} from "@/constants";
import { chartDataPoints } from "@/lib/dummy-data";
import { Badge } from "@/components/common/Badge";
import { Card, CardFooter, CardHeader } from "@/components/common/Card";
import { buildChartPath, buildLinePath, cn, getLastPointY } from "@/utils";

export function StockChart() {
  const width = DEFAULT_CHART_WIDTH;
  const height = DEFAULT_CHART_HEIGHT;
  const areaPath = buildChartPath(chartDataPoints, width, height);
  const linePath = buildLinePath(chartDataPoints, width, height);
  const lastPointY = getLastPointY(chartDataPoints, width, height);

  return (
    <Card className="flex min-w-0 flex-1 flex-col">
      <CardHeader className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-3">
            <h2 className="text-base font-semibold text-white">NIFTY 50</h2>
            <Badge variant="accent">NSE</Badge>
          </div>
          <div className="mt-1 flex items-baseline gap-2">
            <span className="font-mono text-xl font-semibold text-white">24,321.45</span>
            <span className="text-sm font-medium text-[#089981]">+187.30 (+0.78%)</span>
          </div>
        </div>

        <div className="flex rounded-lg border border-[#1e1e1e] bg-[#0b0b0b] p-0.5">
          {CHART_TIMEFRAMES.map((tf) => (
            <button
              key={tf}
              type="button"
              className={cn(
                "rounded-md px-3 py-1 text-xs font-medium transition",
                tf === "1D"
                  ? "bg-[#089981] text-black"
                  : "text-zinc-500 hover:text-zinc-300"
              )}
            >
              {tf}
            </button>
          ))}
        </div>
      </CardHeader>

      <div className="relative flex-1 p-4">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="h-full w-full"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#089981" stopOpacity="0.25" />
              <stop offset="100%" stopColor="#089981" stopOpacity="0" />
            </linearGradient>
          </defs>

          {[0.25, 0.5, 0.75].map((ratio) => (
            <line
              key={ratio}
              x1="0"
              y1={height * ratio}
              x2={width}
              y2={height * ratio}
              stroke="#1e1e1e"
              strokeWidth="1"
            />
          ))}

          <path d={areaPath} fill="url(#chartGradient)" />
          <path
            d={linePath}
            fill="none"
            stroke="#089981"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          <circle
            cx={width}
            cy={lastPointY}
            r="4"
            fill="#089981"
            stroke="#0b0b0b"
            strokeWidth="2"
          />
        </svg>

        <div className="absolute bottom-6 left-6 flex gap-6 text-[11px] text-zinc-600">
          <span>09:15</span>
          <span>10:30</span>
          <span>12:00</span>
          <span>14:15</span>
          <span>15:30</span>
        </div>
      </div>

      <CardFooter className="flex flex-wrap gap-6 text-xs text-zinc-500">
        <span>
          O <span className="font-mono text-zinc-400">24,134.10</span>
        </span>
        <span>
          H <span className="font-mono text-[#089981]">24,355.80</span>
        </span>
        <span>
          L <span className="font-mono text-[#f23645]">24,098.25</span>
        </span>
        <span>
          C <span className="font-mono text-zinc-200">24,321.45</span>
        </span>
        <span>
          Vol <span className="font-mono text-zinc-400">284.5M</span>
        </span>
      </CardFooter>
    </Card>
  );
}
