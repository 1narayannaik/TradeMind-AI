import type { AIInsight, NavItem, SummaryMetric, Trade } from "@/types";

export const navItems: NavItem[] = [
  { id: "dashboard", label: "Dashboard", icon: "dashboard", active: true },
  { id: "market", label: "Market", icon: "market" },
  { id: "watchlist", label: "Watchlist", icon: "watchlist" },
  { id: "research", label: "AI Research", icon: "research" },
  { id: "paper", label: "Paper Trading", icon: "paper" },
  { id: "portfolio", label: "Portfolio", icon: "portfolio" },
  { id: "settings", label: "Settings", icon: "settings" },
];

export const summaryMetrics: SummaryMetric[] = [
  {
    id: "nifty",
    label: "NIFTY 50",
    value: "24,321.45",
    change: "+187.30",
    changePercent: "+0.78%",
    isPositive: true,
  },
  {
    id: "banknifty",
    label: "BANKNIFTY",
    value: "52,104.80",
    change: "-312.15",
    changePercent: "-0.60%",
    isPositive: false,
  },
  {
    id: "portfolio",
    label: "Portfolio Value",
    value: "₹18,42,650",
    change: "+₹24,180",
    changePercent: "+1.33%",
    isPositive: true,
    sublabel: "All holdings",
  },
  {
    id: "pnl",
    label: "Today's P&L",
    value: "+₹12,450",
    change: "+0.68%",
    changePercent: "vs yesterday",
    isPositive: true,
    sublabel: "Realized + Unrealized",
  },
];

export const aiInsights: AIInsight[] = [
  {
    id: "1",
    title: "NIFTY breakout watch",
    summary:
      "Index holding above 24,280 with rising volume. AI models flag 78% probability of continuation toward 24,450 if banking leads.",
    sentiment: "bullish",
    confidence: 78,
    timestamp: "12 min ago",
  },
  {
    id: "2",
    title: "Banking sector rotation",
    summary:
      "HDFC Bank and ICICI showing relative strength while PSU banks consolidate. Short-term mean-reversion risk elevated.",
    sentiment: "neutral",
    confidence: 64,
    timestamp: "28 min ago",
  },
  {
    id: "3",
    title: "FII flow signal",
    summary:
      "Net FII inflows of ₹2,340 Cr over 3 sessions. Momentum aligns with large-cap defensives and IT exporters.",
    sentiment: "bullish",
    confidence: 71,
    timestamp: "1 hr ago",
  },
  {
    id: "4",
    title: "Volatility alert",
    summary:
      "India VIX up 4.2% intraday. Options skew suggests hedging demand ahead of RBI policy. Reduce leverage on swing trades.",
    sentiment: "bearish",
    confidence: 82,
    timestamp: "2 hr ago",
  },
];

export const recentTrades: Trade[] = [
  {
    id: "T-98421",
    symbol: "RELIANCE",
    type: "BUY",
    quantity: 25,
    price: 2847.5,
    total: 71187.5,
    time: "10:42 AM",
    status: "Filled",
  },
  {
    id: "T-98420",
    symbol: "TCS",
    type: "SELL",
    quantity: 15,
    price: 4123.2,
    total: 61848.0,
    time: "10:18 AM",
    status: "Filled",
  },
  {
    id: "T-98419",
    symbol: "INFY",
    type: "BUY",
    quantity: 40,
    price: 1892.75,
    total: 75710.0,
    time: "09:55 AM",
    status: "Filled",
  },
  {
    id: "T-98418",
    symbol: "SBIN",
    type: "BUY",
    quantity: 100,
    price: 812.4,
    total: 81240.0,
    time: "09:31 AM",
    status: "Partial",
  },
  {
    id: "T-98417",
    symbol: "BAJFINANCE",
    type: "SELL",
    quantity: 20,
    price: 7245.0,
    total: 144900.0,
    time: "09:15 AM",
    status: "Filled",
  },
];

export const chartDataPoints = [
  24180, 24205, 24195, 24240, 24225, 24280, 24265, 24310, 24290, 24335,
  24320, 24355, 24340, 24380, 24365, 24400, 24385, 24420, 24405, 24435,
  24410, 24450, 24430, 24465, 24440, 24480, 24455, 24490, 24475, 24510,
  24495, 24525, 24500, 24535, 24515, 24540, 24520, 24555, 24530, 24321,
];
