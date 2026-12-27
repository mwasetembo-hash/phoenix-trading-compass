import { analyze, type Bar } from "./market";
import { INSTRUMENTS } from "./instruments";

export function demoBars(symbol: string, interval: string): Bar[] {
  const bases: Record<string, number> = { NIFTY50: 25280.4, BANKNIFTY: 62977, SENSEX: 82179.2, "EUR/USD": 1.0432, "GBP/USD": 1.2571, "USD/JPY": 157.2, "USD/INR": 85.1, "XAU/USD": 2631, "BTC/USD": 96840, "ETH/USD": 3370, AAPL: 255.1 };
  const base = INSTRUMENTS.find((i) => i.symbol === symbol)?.sample ?? bases[symbol] ?? 1300 + symbol.split("").reduce((s, c) => s + c.charCodeAt(0), 0);
  const scale = base * 0.001;
  const speed = interval === "1day" ? 1.5 : interval === "5min" ? 0.7 : 1;
  const count = 100;
  return Array.from({ length: count }, (_, i) => {
    const trend = (i - count) * 0.11 + Math.sin(i * 0.19) * 2.5 + Math.sin(i * 1.43) * 0.4;
    const c = base + trend * scale * speed;
    const o = c - Math.sin(i * 1.7) * scale * 0.85;
    return { t: `2026-12-24 ${String(9 + Math.floor(i / 12)).padStart(2, "0")}:${String((i % 12) * 5).padStart(2, "0")}:00`, o, c, h: Math.max(o, c) + scale * (0.3 + (i % 7) * 0.08), l: Math.min(o, c) - scale * (0.2 + (i % 5) * 0.1), v: 20000 + (i % 17) * 9200 + Math.floor(Math.abs(Math.sin(i)) * 16000) };
  });
}

export function demoMarket(symbol: string, interval: string) {
  const bars = demoBars(symbol, interval);
  return { ok: true as const, bars, analysis: analyze(bars), source: "Illustrative demo" };
}

export const DEMO_STOCKS = [
  { symbol: "RELIANCE", name: "Reliance Industries", sector: "Energy", price: 1222.3, change: 1.42, volume: "8.4M", rsi: 62.4, score: 76 },
  { symbol: "HDFCBANK", name: "HDFC Bank", sector: "Banking", price: 1789.4, change: 0.86, volume: "12.1M", rsi: 58.2, score: 68 },
  { symbol: "ICICIBANK", name: "ICICI Bank", sector: "Banking", price: 1296.75, change: 1.18, volume: "6.8M", rsi: 65.1, score: 82 },
  { symbol: "INFY", name: "Infosys", sector: "Technology", price: 1932.5, change: -0.74, volume: "4.2M", rsi: 44.7, score: -32 },
  { symbol: "TCS", name: "Tata Consultancy Services", sector: "Technology", price: 4165.8, change: -1.23, volume: "2.6M", rsi: 39.5, score: -54 },
  { symbol: "BHARTIARTL", name: "Bharti Airtel", sector: "Telecom", price: 1628.9, change: 2.14, volume: "5.7M", rsi: 71.3, score: 88 },
  { symbol: "TATAMOTORS", name: "Tata Motors", sector: "Auto", price: 743.2, change: -0.56, volume: "9.3M", rsi: 46.2, score: -28 },
  { symbol: "SUNPHARMA", name: "Sun Pharmaceutical", sector: "Healthcare", price: 1872.45, change: 1.76, volume: "3.1M", rsi: 66.8, score: 79 },
  { symbol: "ITC", name: "ITC Limited", sector: "FMCG", price: 478.6, change: 0.32, volume: "7.5M", rsi: 52.1, score: 35 },
  { symbol: "TATASTEEL", name: "Tata Steel", sector: "Metals", price: 139.25, change: -1.45, volume: "18.2M", rsi: 34.8, score: -68 },
];

export const DEMO_SECTORS = [
  { name: "Banking", change: 1.24 }, { name: "Healthcare", change: 1.08 }, { name: "Energy", change: 0.86 },
  { name: "FMCG", change: 0.32 }, { name: "Auto", change: -0.56 }, { name: "Technology", change: -1.18 }, { name: "Metals", change: -1.45 },
];
