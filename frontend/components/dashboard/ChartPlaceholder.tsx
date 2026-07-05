import { chartDataPoints } from "@/lib/dummy-data";

function buildChartPath(points: number[], width: number, height: number): string {
  const min = Math.min(...points);
  const max = Math.max(...points);
  const range = max - min || 1;

  const coords = points.map((point, i) => {
    const x = (i / (points.length - 1)) * width;
    const y = height - ((point - min) / range) * (height - 20) - 10;
    return [x, y] as const;
  });

  const line = coords.map(([x, y], i) => `${i === 0 ? "M" : "L"} ${x} ${y}`).join(" ");
  const area = `${line} L ${width} ${height} L 0 ${height} Z`;

  return area;
}

function buildLinePath(points: number[], width: number, height: number): string {
  const min = Math.min(...points);
  const max = Math.max(...points);
  const range = max - min || 1;

  return points
    .map((point, i) => {
      const x = (i / (points.length - 1)) * width;
      const y = height - ((point - min) / range) * (height - 20) - 10;
      return `${i === 0 ? "M" : "L"} ${x} ${y}`;
    })
    .join(" ");
}

const timeframes = ["1D", "1W", "1M", "3M", "1Y", "ALL"];

export function ChartPlaceholder() {
  const width = 800;
  const height = 320;
  const areaPath = buildChartPath(chartDataPoints, width, height);
  const linePath = buildLinePath(chartDataPoints, width, height);

  return (
    <div className="flex min-w-0 flex-1 flex-col rounded-xl border border-[#1e1e1e] bg-[#111111]">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#1e1e1e] px-5 py-4">
        <div>
          <div className="flex items-center gap-3">
            <h2 className="text-base font-semibold text-white">NIFTY 50</h2>
            <span className="rounded bg-[#089981]/10 px-2 py-0.5 text-xs font-medium text-[#089981]">
              NSE
            </span>
          </div>
          <div className="mt-1 flex items-baseline gap-2">
            <span className="font-mono text-xl font-semibold text-white">24,321.45</span>
            <span className="text-sm font-medium text-[#089981]">+187.30 (+0.78%)</span>
          </div>
        </div>

        <div className="flex rounded-lg border border-[#1e1e1e] bg-[#0b0b0b] p-0.5">
          {timeframes.map((tf) => (
            <button
              key={tf}
              type="button"
              className={`rounded-md px-3 py-1 text-xs font-medium transition ${
                tf === "1D"
                  ? "bg-[#089981] text-black"
                  : "text-zinc-500 hover:text-zinc-300"
              }`}
            >
              {tf}
            </button>
          ))}
        </div>
      </div>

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
            cy={
              height -
              ((chartDataPoints[chartDataPoints.length - 1] - Math.min(...chartDataPoints)) /
                (Math.max(...chartDataPoints) - Math.min(...chartDataPoints) || 1)) *
                (height - 20) -
              10
            }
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

      <div className="flex flex-wrap gap-6 border-t border-[#1e1e1e] px-5 py-3 text-xs text-zinc-500">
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
      </div>
    </div>
  );
}
