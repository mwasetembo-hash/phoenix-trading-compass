export type FlowStock = {
  symbol: string;
  sector: string;
  change: number;
  path: number[];
  profile: number[];
  turnoverCr: number;
  flowChecks: number;
  blockQuality: number;
};

// Robison's disclosed weighting, not Phoenix's proprietary scoring formula.
export function setupScore(flowChecks: number, blockQuality: number): number {
  if (!Number.isFinite(flowChecks) || !Number.isFinite(blockQuality)) return 0;
  return Math.round(Math.max(0, Math.min(4, flowChecks)) / 4 * 60 + Math.max(0, Math.min(100, blockQuality)) * 0.4);
}

export function summarizeFlow(stocks: FlowStock[]) {
  const bullish = stocks.filter((s) => s.change > 0).length;
  const bearish = stocks.filter((s) => s.change < 0).length;
  const incoming = stocks.filter((s) => s.change > 0).reduce((sum, s) => sum + s.turnoverCr, 0);
  const outgoing = stocks.filter((s) => s.change < 0).reduce((sum, s) => sum + s.turnoverCr, 0);
  return { bullish, bearish, neutral: stocks.length - bullish - bearish, incoming, outgoing, net: incoming - outgoing };
}

export function sectorFlows(stocks: FlowStock[]) {
  return [...new Set(stocks.map((s) => s.sector))].map((name) => {
    const members = stocks.filter((s) => s.sector === name);
    return { name, count: members.length, change: members.reduce((sum, s) => sum + s.change, 0) / members.length, ...summarizeFlow(members) };
  }).sort((a, b) => b.net - a.net);
}

export function changeHistogram(stocks: FlowStock[]) {
  const bins = Array.from({ length: 20 }, (_, i) => ({ start: -5 + i * 0.5, count: 0 }));
  for (const s of stocks) {
    const bin = bins[Math.max(0, Math.min(19, Math.floor((s.change + 5) / 0.5)))];
    if (bin) bin.count++;
  }
  return bins;
}

const SEEDS: [string, string, number][] = [
  ["VOLTAS", "Consumer", 1.23], ["TITAN", "Consumer", 0.83],
  ["DIVISLAB", "Healthcare", 0.68], ["JSWSTEEL", "Metals", 0.38],
  ["ICICIGI", "Financials", 0.6], ["APOLLOHOSP", "Healthcare", 0.34],
  ["BLUESTARCO", "Consumer", 0.28], ["SUNPHARMA", "Healthcare", 0.55],
  ["INFY", "IT", 0.16], ["BHARTIARTL", "Telecom", 0.27],
  ["COCHINSHIP", "Capital Goods", -2.27], ["HYUNDAI", "Auto", -2.14],
  ["ICICILIFE", "Financials", -2.62], ["BANDHANBNK", "Banks", -4.07],
  ["SIEMENS", "Capital Goods", -3.14], ["INDUSINDBK", "Banks", -3.06],
  ["TATACONSUM", "FMCG", -2.94], ["CROMPTON", "Consumer", -2.31],
  ["CUMMINSIND", "Capital Goods", -2.7], ["HEROMOTOCO", "Auto", -1.76],
  ["SBILIFE", "Financials", -2.72], ["CANBK", "Banks", -2.56],
  ["OIL", "Energy", -2.03], ["TCS", "IT", -0.32],
  ["ULTRACEMCO", "Cement", -1.62], ["DLF", "Realty", -1.68],
  ["LT", "Infra", -1.58], ["UPL", "Chemicals", -2.63],
  ["RELIANCE", "Energy", -1.38], ["TATASTEEL", "Metals", -1.18],
];

// Deterministic illustrative session. This is deliberately separate from provider data.
export const DEMO_FLOW: FlowStock[] = SEEDS.map(([symbol, sector, change], i) => ({
  symbol, sector, change,
  path: Array.from({ length: 26 }, (_, j) => j === 0 ? 0 : j === 25 ? change : change * j / 25 + Math.sin(j * 0.85 + i) * Math.sin(j / 25 * Math.PI) * (0.3 + i % 4 * 0.2)),
  profile: Array.from({ length: 14 }, (_, j) => Math.round(8 + 78 * Math.exp(-((j - (4 + i % 6)) ** 2) / 12) + Math.abs(Math.sin(j * 1.7 + i)) * 15)),
  turnoverCr: 90 + (i * 137 % 1100),
  flowChecks: 2 + i % 3,
  blockQuality: 48 + (i * 13 % 50),
}));