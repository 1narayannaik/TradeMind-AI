import type { NavItem } from "@/types";
import { Button } from "@/components/common/Button";
import {
  DashboardIcon,
  MarketIcon,
  WatchlistIcon,
  ResearchIcon,
  PaperTradingIcon,
  PortfolioIcon,
  SettingsIcon,
} from "@/components/common/Icons";
import { cn } from "@/utils";

const iconMap = {
  dashboard: DashboardIcon,
  market: MarketIcon,
  watchlist: WatchlistIcon,
  research: ResearchIcon,
  paper: PaperTradingIcon,
  portfolio: PortfolioIcon,
  settings: SettingsIcon,
};

type SidebarProps = {
  items: NavItem[];
};

export function Sidebar({ items }: SidebarProps) {
  return (
    <aside className="flex h-full w-56 shrink-0 flex-col border-r border-[#1e1e1e] bg-[#0b0b0b]">
      <div className="flex items-center gap-2.5 border-b border-[#1e1e1e] px-5 py-5">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#089981]/15 ring-1 ring-[#089981]/30">
          <span className="text-sm font-bold text-[#089981]">TM</span>
        </div>
        <div>
          <p className="text-sm font-semibold tracking-tight text-white">TradeMind</p>
          <p className="text-[10px] font-medium uppercase tracking-widest text-[#089981]">AI</p>
        </div>
      </div>

      <nav className="flex-1 space-y-0.5 px-3 py-4">
        {items.map((item) => {
          const Icon = iconMap[item.icon];
          const isActive = item.active;

          return (
            <button
              key={item.id}
              type="button"
              className={cn(
                "group flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm font-medium transition-all",
                isActive
                  ? "bg-[#089981]/10 text-[#089981] ring-1 ring-[#089981]/20"
                  : "text-zinc-400 hover:bg-[#141414] hover:text-zinc-200"
              )}
            >
              <Icon
                className={cn(
                  "h-[18px] w-[18px] shrink-0",
                  isActive ? "text-[#089981]" : "text-zinc-500 group-hover:text-zinc-300"
                )}
              />
              {item.label}
            </button>
          );
        })}
      </nav>

      <div className="border-t border-[#1e1e1e] p-4">
        <div className="rounded-lg bg-gradient-to-br from-[#089981]/10 to-[#141414] p-3 ring-1 ring-[#089981]/15">
          <p className="text-xs font-medium text-zinc-300">Pro Plan</p>
          <p className="mt-1 text-[11px] leading-relaxed text-zinc-500">
            Unlock advanced AI signals &amp; backtesting
          </p>
          <Button variant="primary" fullWidth className="mt-2.5">
            Upgrade
          </Button>
        </div>
      </div>
    </aside>
  );
}
