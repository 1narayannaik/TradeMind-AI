export type NavIcon =
  | "dashboard"
  | "market"
  | "watchlist"
  | "research"
  | "paper"
  | "portfolio"
  | "settings";

export type NavItem = {
  id: string;
  label: string;
  icon: NavIcon;
  active?: boolean;
};

export type SummaryMetric = {
  id: string;
  label: string;
  value: string;
  change: string;
  changePercent: string;
  isPositive: boolean;
  sublabel?: string;
};

export type Sentiment = "bullish" | "bearish" | "neutral";

export type AIInsight = {
  id: string;
  title: string;
  summary: string;
  sentiment: Sentiment;
  confidence: number;
  timestamp: string;
};

export type OrderType = "BUY" | "SELL";

export type OrderStatus = "Filled" | "Partial" | "Pending";

export type Trade = {
  id: string;
  symbol: string;
  type: OrderType;
  quantity: number;
  price: number;
  total: number;
  time: string;
  status: OrderStatus;
};

export type ChartTimeframe = "1D" | "1W" | "1M" | "3M" | "1Y" | "ALL";
