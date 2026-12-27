import { describe, expect, it } from "vitest";
import { analyze, backtestEmaTrend, ema, positionSize, rsi, type Bar } from "@/lib/market";

const bars = (closes: number[]): Bar[] => closes.map((c, i) => ({ t: String(i), o: c, h: c + 1, l: c - 1, c, v: 100 }));

describe("market rules", () => {
  it("keeps a flat EMA flat", () => expect(ema([5, 5, 5], 20)).toEqual([5, 5, 5]));
  it("puts RSI at 100 when every close rises", () => expect(rsi(Array.from({ length: 20 }, (_, i) => i))).toBe(100));
  it("marks a rising series bullish and projects upward", () => {
    const a = analyze(bars(Array.from({ length: 100 }, (_, i) => 100 + i)));
    expect(a.bias).toBe("Bullish");
    expect(a.projection.at(-1)?.mid ?? 0).toBeGreaterThan(a.last);
  });
  it("marks a falling series bearish", () => expect(analyze(bars(Array.from({ length: 100 }, (_, i) => 200 - i))).bias).toBe("Bearish"));
  it("backtests at the next open and deducts both sides of costs", () => {
    const b = bars(Array.from({ length: 100 }, (_, i) => 100 + i));
    const result = backtestEmaTrend(b, 0.1);
    expect(result?.trades).toBe(1);
    expect(result?.returnPct).toBeCloseTo((199 / 157 - 1 - 0.002) * 100);
    expect(backtestEmaTrend(b, -1)).toBeNull();
  });
  it("sizes a position from account risk and stop distance", () => expect(positionSize(10_000, 1, 100, 95)).toBe(20));
});
