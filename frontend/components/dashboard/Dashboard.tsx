import { MainLayout } from "@/components/layout/MainLayout";
import { SummaryCards } from "@/components/dashboard/SummaryCards";
import { MarketOverview } from "@/components/dashboard/MarketOverview";
import { AIInsights } from "@/components/dashboard/AIInsights";
import { RecentOrders } from "@/components/dashboard/RecentOrders";
import {
  summaryMetrics,
  aiInsights,
  recentTrades,
} from "@/lib/dummy-data";

export function Dashboard() {
  return (
    <MainLayout>
      <div className="space-y-5 p-5">
        <div>
          <h1 className="text-lg font-semibold text-white">Dashboard</h1>
          <p className="text-sm text-zinc-500">
            Market overview &amp; AI-powered insights ·{" "}
            <span className="text-zinc-400">Friday, 5 Jul 2026</span>
          </p>
        </div>

        <SummaryCards metrics={summaryMetrics} />

        <div className="flex flex-col gap-5 xl:flex-row">
          <MarketOverview />
          <AIInsights insights={aiInsights} />
        </div>

        <RecentOrders trades={recentTrades} />
      </div>
    </MainLayout>
  );
}
