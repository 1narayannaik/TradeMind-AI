import type { Sentiment } from "@/types";

export const SENTIMENT_STYLES: Record<
  Sentiment,
  { label: string; badge: string; dot: string }
> = {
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
