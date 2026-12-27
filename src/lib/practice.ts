export function practiceNotional(price: number, units: number): number | null {
  return Number.isFinite(price) && price > 0 && Number.isFinite(units) && units > 0 ? price * units : null;
}
export function practicePnl(side: "buy" | "sell", entry: number, current: number, units: number): number {
  return (current - entry) * units * (side === "buy" ? 1 : -1);
}