import { useState } from "react";
import { analyze, type Bar } from "@/lib/market";

export function PriceChart({ bars, projection = false }: { bars: Bar[]; projection?: boolean }) {
  const [hover, setHover] = useState<number | null>(null);
  const a = analyze(bars);
  const sliced = bars.slice(-70);
  const offset = bars.length - sliced.length;
  const width = 880;
  const height = 332;
  const left = 8;
  const right = 72;
  const bottom = 40;
  const top = 16;
  const future = projection ? a.projection : [];
  const hi = Math.max(...sliced.map((b) => b.h), ...future.map((b) => b.upper));
  const lo = Math.min(...sliced.map((b) => b.l), ...future.map((b) => b.lower));
  const pad = (hi - lo) * 0.1 || hi * 0.005;
  const y = (v: number) => top + ((hi + pad - v) / (hi - lo + pad * 2)) * (height - bottom - top);
  const step = (width - left - right) / (sliced.length + future.length);
  const x = (i: number) => left + (i + 0.5) * step;
  const line = (xs: number[]) => sliced.map((_, i) => `${i === 0 ? "M" : "L"}${x(i)},${y(xs[offset + i] ?? 0)}`).join(" ");
  const volumeMax = Math.max(...sliced.map((b) => b.v), 1);
  const selected = hover === null ? sliced.at(-1) : sliced[hover];
  const format = (v: number) => v.toLocaleString("en-US", { minimumFractionDigits: v < 10 ? 4 : 2, maximumFractionDigits: v < 10 ? 4 : 2 });
  const last = sliced.at(-1)?.c ?? 0;
  return <div className="price-chart">
    <div className="ohlc"><span>O <b>{format(selected?.o ?? 0)}</b></span><span>H <b>{format(selected?.h ?? 0)}</b></span><span>L <b>{format(selected?.l ?? 0)}</b></span><span>C <b className="positive">{format(selected?.c ?? 0)}</b></span><span className="chart-legend"><i /> EMA 20 <i className="amber" /> EMA 55</span></div>
    <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label="Candlestick chart with EMA 20 and EMA 55" onMouseLeave={() => setHover(null)}>
      {Array.from({ length: 6 }, (_, i) => {
        const v = lo - pad + (hi - lo + pad * 2) * (i / 5);
        return <g key={i}><line x1={0} x2={width - right} y1={y(v)} y2={y(v)} className="chart-grid" /><text x={width - right + 8} y={y(v) + 4} className="chart-text">{format(v)}</text></g>;
      })}
      {sliced.map((b, i) => <g key={b.t} onMouseEnter={() => setHover(i)}>
        <rect x={x(i) - step / 2} y={top} width={step} height={height - bottom} fill="transparent" />
        <rect x={x(i) - step * 0.32} y={height - bottom - (b.v / volumeMax) * 40} width={step * 0.64} height={(b.v / volumeMax) * 40} className={b.c >= b.o ? "volume-up" : "volume-down"} />
        <line x1={x(i)} x2={x(i)} y1={y(b.h)} y2={y(b.l)} className={b.c >= b.o ? "candle-up" : "candle-down"} />
        <rect x={x(i) - step * 0.3} y={Math.min(y(b.o), y(b.c))} width={step * 0.6} height={Math.max(Math.abs(y(b.o) - y(b.c)), 1.8)} className={b.c >= b.o ? "candle-up" : "candle-down"} />
      </g>)}
      <path d={line(a.e20)} className="ema-fast" /><path d={line(a.e55)} className="ema-slow" />
      <line x1={0} x2={width - right} y1={y(last)} y2={y(last)} className="price-line" />
      <rect x={width - right} y={y(last) - 11} width={right} height={23} rx={3} className="last-price" /><text x={width - right + 6} y={y(last) + 4} className="last-price-text">{format(last)}</text>
      {future.length > 0 && <g><path d={`M${x(sliced.length - 1)},${y(last)} ${future.map((p) => `L${x(sliced.length - 1 + p.step)},${y(p.upper)}`).join(" ")} ${[...future].reverse().map((p) => `L${x(sliced.length - 1 + p.step)},${y(p.lower)}`).join(" ")} Z`} className="projection-band" /><path d={`M${x(sliced.length - 1)},${y(last)} ${future.map((p) => `L${x(sliced.length - 1 + p.step)},${y(p.mid)}`).join(" ")}`} className="projection-line" /></g>}
      {hover !== null && <line x1={x(hover)} x2={x(hover)} y1={top} y2={height - bottom} className="crosshair" />}
      {[0, 14, 28, 42, 56, 69].map((i) => <text key={i} x={x(i)} y={height - 12} textAnchor="middle" className="chart-text">{sliced[i]?.t.slice(11, 16) || sliced[i]?.t.slice(5, 10)}</text>)}
    </svg>
  </div>;
}

export function Sparkline({ positive = true, seed = 0 }: { positive?: boolean; seed?: number }) {
  const points = Array.from({ length: 28 }, (_, i) => `${i * 3},${22 + (positive ? -1 : 1) * i * 0.45 + Math.sin(i * 0.8 + seed) * 4}`).join(" ");
  return <svg className={`sparkline ${positive ? "up" : "down"}`} viewBox="0 0 84 38" aria-hidden="true"><polyline points={points} /></svg>;
}
