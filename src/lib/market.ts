export type Bar = { t: string; o: number; h: number; l: number; c: number; v: number };

export const INTERVALS = ["1min", "5min", "15min", "30min", "1h", "4h", "1day", "1week"] as const;
export type Interval = (typeof INTERVALS)[number];

export const WATCHLIST = ["EUR/USD", "GBP/USD", "USD/JPY", "USD/INR", "XAU/USD", "BTC/USD", "ETH/USD", "AAPL"];

export function isInterval(value: string): value is Interval {
  return (INTERVALS as readonly string[]).includes(value);
}

export function cleanSymbol(value: string): string {
  return value.trim().toUpperCase();
}

export function isValidSymbol(value: string): boolean {
  return /^[A-Z0-9^.:/\-]{1,24}$/.test(cleanSymbol(value));
}

export function ema(xs: number[], n: number): number[] {
  const first = xs[0];
  if (first === undefined) return [];
  const k = 2 / (n + 1);
  let v = first;
  return xs.map((x) => (v = x * k + v * (1 - k)));
}

export function rsi(xs: number[], n = 14): number {
  if (xs.length <= n) return 50;
  let gain = 0;
  let loss = 0;
  for (let i = 1; i <= n; i++) {
    const d = (xs[i] ?? 0) - (xs[i - 1] ?? 0);
    if (d > 0) gain += d;
    else loss -= d;
  }
  gain /= n;
  loss /= n;
  for (let i = n + 1; i < xs.length; i++) {
    const d = (xs[i] ?? 0) - (xs[i - 1] ?? 0);
    gain = (gain * (n - 1) + Math.max(d, 0)) / n;
    loss = (loss * (n - 1) + Math.max(-d, 0)) / n;
  }
  if (loss === 0) return gain === 0 ? 50 : 100;
  return 100 - 100 / (1 + gain / loss);
}

export function atr(bars: Bar[], n = 14): number {
  if (bars.length < 2) return 0;
  const ranges = bars.slice(1).map((b, i) => {
    const prev = bars[i]?.c ?? b.c;
    return Math.max(b.h - b.l, Math.abs(b.h - prev), Math.abs(b.l - prev));
  });
  const seed = ranges.slice(0, n);
  let value = seed.reduce((a, b) => a + b, 0) / Math.max(seed.length, 1);
  for (let i = n; i < ranges.length; i++) value = (value * (n - 1) + (ranges[i] ?? 0)) / n;
  return value;
}

export function positionSize(equity: number, riskPct: number, entry: number, stop: number): number {
  const perUnit = Math.abs(entry - stop);
  if (!(equity > 0) || !(riskPct > 0) || !(perUnit > 0)) return 0;
  return (equity * riskPct) / 100 / perUnit;
}

export type ProjectionPoint = { step: number; mid: number; upper: number; lower: number };

export type Analysis = {
  last: number;
  changePct: number;
  e20: number[];
  e55: number[];
  rsi: number;
  atr: number;
  macdHist: number;
  macdCross: "bullish" | "bearish" | "none";
  score: number;
  bias: "Bullish" | "Bearish" | "Neutral";
  breakout: "up" | "down" | "none";
  volumeSpike: boolean;
  reasons: string[];
  projection: ProjectionPoint[];
};

const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));

export function analyze(bars: Bar[], horizon = 12): Analysis {
  const closes = bars.map((b) => b.c);
  const last = closes.at(-1) ?? 0;
  const prev = closes.at(-2) ?? last;
  const e20 = ema(closes, 20);
  const e55 = ema(closes, 55);
  const fast = e20.at(-1) ?? last;
  const slow = e55.at(-1) ?? last;
  const rsiValue = rsi(closes);
  const atrValue = atr(bars);
  const slowMacd = ema(closes, 26);
  const macdLine = ema(closes, 12).map((v, i) => v - (slowMacd[i] ?? v));
  const signal = ema(macdLine, 9);
  const hist = (macdLine.at(-1) ?? 0) - (signal.at(-1) ?? 0);
  const prevHist = (macdLine.at(-2) ?? 0) - (signal.at(-2) ?? 0);
  const slope = ((e20.at(-1) ?? 0) - (e20.at(-6) ?? e20[0] ?? 0)) / 5;
  const reasons: string[] = [];

  let score = 0;
  if (fast > slow) { score += 35; reasons.push("EMA 20 is above EMA 55"); }
  else if (fast < slow) { score -= 35; reasons.push("EMA 20 is below EMA 55"); }
  if (last > fast) { score += 15; reasons.push("Price is above EMA 20"); }
  else if (last < fast) { score -= 15; reasons.push("Price is below EMA 20"); }
  score += clamp((rsiValue - 50) * 0.8, -20, 20);
  if (atrValue > 0) score += clamp((slope / atrValue) * 40, -20, 20);
  score += hist > 0 ? 10 : hist < 0 ? -10 : 0;
  score = Math.round(clamp(score, -100, 100));

  const lookback = bars.slice(-56, -1);
  const high55 = Math.max(...lookback.map((b) => b.h));
  const low55 = Math.min(...lookback.map((b) => b.l));
  const breakout = lookback.length >= 20 && last > high55 ? "up" : lookback.length >= 20 && last < low55 ? "down" : "none";
  if (breakout !== "none") reasons.push(breakout === "up" ? "Closed above the 55-bar high" : "Closed below the 55-bar low");
  const volumes = bars.slice(-51, -1).map((b) => b.v).filter((v) => v > 0);
  const avgVolume = volumes.reduce((a, b) => a + b, 0) / Math.max(volumes.length, 1);
  const volumeSpike = avgVolume > 0 && (bars.at(-1)?.v ?? 0) >= avgVolume * 2;
  if (volumeSpike) reasons.push("Volume is at least 2× its average");

  const drift = slope * 0.6;
  const band = atrValue || Math.abs(last) * 0.002;
  const projection = Array.from({ length: horizon }, (_, idx) => {
    const step = idx + 1;
    const mid = last + drift * step;
    const width = band * Math.sqrt(step);
    return { step, mid, upper: mid + width, lower: mid - width };
  });

  return {
    last,
    changePct: prev ? ((last - prev) / prev) * 100 : 0,
    e20,
    e55,
    rsi: rsiValue,
    atr: atrValue,
    macdHist: hist,
    macdCross: prevHist <= 0 && hist > 0 ? "bullish" : prevHist >= 0 && hist < 0 ? "bearish" : "none",
    score,
    bias: score > 25 ? "Bullish" : score < -25 ? "Bearish" : "Neutral",
    breakout,
    volumeSpike,
    reasons,
    projection,
  };
}

export const PROVIDERS = [
  { name: "Twelve Data", use: "Candles", secrets: ["TWELVEDATA_API_KEY", "TWELVEDATA_API_KEY_2"] },
  { name: "Alpha Vantage", use: "Daily backup", secrets: ["ALPHA_VANTAGE_API_KEY", "ALPHA_VANTAGE_API_KEY_2"] },
  { name: "ExchangeRate-API", use: "FX rates", secrets: ["EXCHANGERATE_API_KEY"] },
  { name: "FCS API", use: "FX and markets", secrets: ["FCS_API_PUBLIC_KEY", "FCS_API_ACCESS_KEY", "FCS_CLIENT_KEY"] },
  { name: "CurrencyFreaks", use: "FX rates", secrets: ["CURRENCYFREAKS_API_KEY"] },
  { name: "currencylayer", use: "FX rates", secrets: ["CURRENCYLAYER_API_KEY"] },
  { name: "Fixer", use: "FX rates", secrets: ["FIXER_API_KEY"] },
  { name: "freecurrencyapi", use: "FX rates", secrets: ["FREECURRENCYAPI_KEY"] },
  { name: "currencyapi", use: "FX rates", secrets: ["CURRENCYAPI_KEY"] },
  { name: "EODHD", use: "Stock quotes", secrets: ["EODHD_API_KEY"] },
  { name: "Financial Modeling Prep", use: "Stock quotes", secrets: ["FMP_API_KEY"] },
  { name: "Massive", use: "Quotes and files", secrets: ["MASSIVE_API_KEY", "MASSIVE_S3_ACCESS_KEY_ID", "MASSIVE_S3_SECRET_ACCESS_KEY"] },
  { name: "Finnhub", use: "Stock quotes", secrets: ["FINNHUB_API_KEY"] },
] as const;

export function backtestEmaTrend(bars: Bar[], costPercent: number) {
  if (!Number.isFinite(costPercent) || costPercent < 0) return null;
  const a = analyze(bars);
  let balance = 1;
  let entryPrice = 0;
  let trades = 0;
  let wins = 0;
  for (let i = 56; i < bars.length - 1; i++) {
    const bullish = (a.e20[i] ?? 0) > (a.e55[i] ?? 0);
    const bearish = (a.e20[i] ?? 0) < (a.e55[i] ?? 0);
    const nextOpen = bars[i + 1]?.o ?? 0;
    if (bullish && !entryPrice && nextOpen > 0) entryPrice = nextOpen;
    else if (bearish && entryPrice && nextOpen > 0) {
      const ret = nextOpen / entryPrice - 1 - costPercent * 2 / 100;
      balance *= 1 + ret;
      trades++;
      if (ret > 0) wins++;
      entryPrice = 0;
    }
  }
  if (entryPrice) {
    const ret = (bars.at(-1)?.c ?? entryPrice) / entryPrice - 1 - costPercent * 2 / 100;
    balance *= 1 + ret;
    trades++;
    if (ret > 0) wins++;
  }
  return { trades, returnPct: (balance - 1) * 100, winRate: trades ? wins / trades * 100 : 0 };
}
