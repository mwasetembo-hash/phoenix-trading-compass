import { describe, expect, it } from "vitest";
import { changeHistogram, DEMO_FLOW, sectorFlows, setupScore, summarizeFlow } from "@/lib/money-flow";

describe("Robison flow calculations", () => {
  it("ranks with 60% flow checks and 40% block quality", () => {
    expect(setupScore(4, 100)).toBe(100);
    expect(setupScore(2, 50)).toBe(50);
    expect(setupScore(4, 0)).toBe(60);
    expect(setupScore(0, 100)).toBe(40);
    expect(setupScore(9, 200)).toBe(100);
    expect(setupScore(-1, -20)).toBe(0);
  });
  it("counts price-direction groups and excludes unchanged stocks from turnover proxies", () => {
    const template = DEMO_FLOW[0]!;
    const result = summarizeFlow([
      { ...template, change: 2, turnoverCr: 100 },
      { ...template, change: -1, turnoverCr: 70 },
      { ...template, change: 0, turnoverCr: 500 },
    ]);
    expect(result).toEqual({ bullish: 1, bearish: 1, neutral: 1, incoming: 100, outgoing: 70, net: 30 });
  });
  it("conserves stock counts and turnover across sectors and histogram bins", () => {
    const sectors = sectorFlows(DEMO_FLOW);
    expect(sectors.reduce((sum, s) => sum + s.count, 0)).toBe(30);
    expect(sectors.reduce((sum, s) => sum + s.net, 0)).toBe(summarizeFlow(DEMO_FLOW).net);
    expect(changeHistogram(DEMO_FLOW).reduce((sum, b) => sum + b.count, 0)).toBe(30);
    expect(summarizeFlow(DEMO_FLOW).bullish).toBe(10);
    expect(summarizeFlow(DEMO_FLOW).bearish).toBe(20);
  });
  it("starts every illustrative path at the session open and ends at its displayed change", () => {
    for (const s of DEMO_FLOW) {
      expect(s.path[0]).toBe(0);
      expect(s.path.at(-1)).toBeCloseTo(s.change);
    }
  });
});