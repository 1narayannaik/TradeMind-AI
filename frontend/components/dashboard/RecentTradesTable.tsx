import type { Trade } from "@/lib/dummy-data";

type RecentTradesTableProps = {
  trades: Trade[];
};

function formatCurrency(value: number): string {
  return value.toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

export function RecentTradesTable({ trades }: RecentTradesTableProps) {
  return (
    <section className="rounded-xl border border-[#1e1e1e] bg-[#111111]">
      <div className="flex items-center justify-between border-b border-[#1e1e1e] px-5 py-4">
        <div>
          <h2 className="text-sm font-semibold text-white">Recent Trades</h2>
          <p className="text-[11px] text-zinc-500">Today&apos;s executed orders</p>
        </div>
        <button
          type="button"
          className="text-xs font-medium text-[#089981] transition hover:text-[#0ab394]"
        >
          View all
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead>
            <tr className="border-b border-[#1e1e1e] text-[11px] font-medium uppercase tracking-wider text-zinc-500">
              <th className="px-5 py-3 font-medium">Order ID</th>
              <th className="px-5 py-3 font-medium">Symbol</th>
              <th className="px-5 py-3 font-medium">Type</th>
              <th className="px-5 py-3 font-medium text-right">Qty</th>
              <th className="px-5 py-3 font-medium text-right">Price</th>
              <th className="px-5 py-3 font-medium text-right">Total</th>
              <th className="px-5 py-3 font-medium">Time</th>
              <th className="px-5 py-3 font-medium">Status</th>
            </tr>
          </thead>
          <tbody>
            {trades.map((trade, index) => (
              <tr
                key={trade.id}
                className={`border-b border-[#1e1e1e]/60 transition hover:bg-[#141414] ${
                  index === trades.length - 1 ? "border-b-0" : ""
                }`}
              >
                <td className="px-5 py-3.5 font-mono text-xs text-zinc-500">{trade.id}</td>
                <td className="px-5 py-3.5 font-medium text-zinc-200">{trade.symbol}</td>
                <td className="px-5 py-3.5">
                  <span
                    className={`rounded px-2 py-0.5 text-xs font-semibold ${
                      trade.type === "BUY"
                        ? "bg-[#089981]/10 text-[#089981]"
                        : "bg-[#f23645]/10 text-[#f23645]"
                    }`}
                  >
                    {trade.type}
                  </span>
                </td>
                <td className="px-5 py-3.5 text-right font-mono text-zinc-400">{trade.quantity}</td>
                <td className="px-5 py-3.5 text-right font-mono text-zinc-300">
                  ₹{formatCurrency(trade.price)}
                </td>
                <td className="px-5 py-3.5 text-right font-mono text-zinc-200">
                  ₹{formatCurrency(trade.total)}
                </td>
                <td className="px-5 py-3.5 text-zinc-500">{trade.time}</td>
                <td className="px-5 py-3.5">
                  <span
                    className={`rounded-full px-2 py-0.5 text-[11px] font-medium ${
                      trade.status === "Filled"
                        ? "bg-[#089981]/10 text-[#089981]"
                        : trade.status === "Partial"
                          ? "bg-amber-500/10 text-amber-400"
                          : "bg-zinc-500/10 text-zinc-400"
                    }`}
                  >
                    {trade.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
