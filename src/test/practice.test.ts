import { describe, expect, it } from "vitest";
import { practiceNotional, practicePnl } from "@/lib/practice";
import { CATEGORIES, filterInstruments, INSTRUMENTS } from "@/lib/instruments";
describe("analysis-only trading", () => {
  it("rejects invalid practice quantities", () => {
    expect(practiceNotional(100, 0)).toBeNull();
    expect(practiceNotional(100, -1)).toBeNull();
    expect(practiceNotional(100, NaN)).toBeNull();
    expect(practiceNotional(100, 2)).toBe(200);
  });
  it("computes opposite buy and sell practice gains", () => {
    expect(practicePnl("buy", 100, 105, 2)).toBe(10);
    expect(practicePnl("sell", 100, 105, 2)).toBe(-10);
  });
  it("includes each required market group without duplicate symbols", () => {
    for (const category of CATEGORIES) expect(filterInstruments("", category).length).toBeGreaterThan(0);
    expect(new Set(INSTRUMENTS.map(i => i.symbol)).size).toBe(INSTRUMENTS.length);
    expect(filterInstruments("EURUSD", "Forex").map(i => i.symbol)).toContain("EUR/USD");
    expect(filterInstruments("Gold", "Metals").map(i => i.symbol)).toContain("XAU/USD");
  });
});