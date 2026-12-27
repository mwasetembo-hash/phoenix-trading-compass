import { useMemo } from 'react';
import { generateCandles, SIGNALS, type Candle } from '@/lib/declared-data';

const CANDLE_W = 11;
const CANDLE_GAP = 2;
const CANDLE_STEP = CANDLE_W + CANDLE_GAP;
const PADDING = { top: 30, right: 72, bottom: 40, left: 8 };

function priceAxis(min: number, max: number, steps = 8): number[] {
  const range = max - min;
  const raw = range / steps;
  const mag = Math.pow(10, Math.floor(Math.log10(raw)));
  const nice = Math.ceil(raw / mag) * mag;
  const start = Math.floor(min / nice) * nice;
  const result: number[] = [];
  for (let v = start; v <= max + nice; v = +(v + nice).toFixed(5)) {
    if (v >= min && v <= max) result.push(+v.toFixed(3));
  }
  return result;
}

interface ChartDimensions {
  width: number;
  height: number;
  chartW: number;
  chartH: number;
  minPrice: number;
  maxPrice: number;
  priceToY: (p: number) => number;
  indexToX: (i: number) => number;
}

function useChartDimensions(candles: Candle[]): ChartDimensions {
  return useMemo(() => {
    const width = CANDLE_STEP * candles.length + PADDING.left + PADDING.right;
    const height = 440;
    const chartW = width - PADDING.left - PADDING.right;
    const chartH = height - PADDING.top - PADDING.bottom;

    const allLows = candles.map(c => c.low);
    const allHighs = candles.map(c => c.high);
    const rawMin = Math.min(...allLows);
    const rawMax = Math.max(...allHighs);
    const pad = (rawMax - rawMin) * 0.08;
    const minPrice = rawMin - pad;
    const maxPrice = rawMax + pad;

    const priceToY = (p: number) =>
      PADDING.top + chartH - ((p - minPrice) / (maxPrice - minPrice)) * chartH;
    const indexToX = (i: number) =>
      PADDING.left + i * CANDLE_STEP + CANDLE_W / 2;

    return { width, height, chartW, chartH, minPrice, maxPrice, priceToY, indexToX };
  }, [candles]);
}

function GridLines({ dim }: { dim: ChartDimensions }) {
  const levels = priceAxis(dim.minPrice, dim.maxPrice, 7);
  return (
    <g>
      {levels.map(p => {
        const y = dim.priceToY(p);
        return (
          <g key={p}>
            <line
              x1={PADDING.left} y1={y}
              x2={dim.width - PADDING.right} y2={y}
              stroke="rgba(255,255,255,0.06)" strokeWidth="1"
            />
            <text
              x={dim.width - PADDING.right + 6} y={y + 4}
              fill="rgba(255,255,255,0.45)" fontSize="9.5" fontFamily="monospace"
            >
              {p.toFixed(3)}
            </text>
          </g>
        );
      })}
    </g>
  );
}

function Candles({ candles, dim }: { candles: Candle[]; dim: ChartDimensions }) {
  return (
    <g>
      {candles.map((c, i) => {
        const x = dim.indexToX(i);
        const bullish = c.close >= c.open;
        const color = bullish ? '#26a69a' : '#ef5350';
        const bodyTop = dim.priceToY(Math.max(c.open, c.close));
        const bodyBot = dim.priceToY(Math.min(c.open, c.close));
        const bodyH = Math.max(bodyBot - bodyTop, 1);
        return (
          <g key={i}>
            <line
              x1={x} y1={dim.priceToY(c.high)}
              x2={x} y2={dim.priceToY(c.low)}
              stroke={color} strokeWidth="1"
            />
            <rect
              x={x - CANDLE_W / 2} y={bodyTop}
              width={CANDLE_W} height={bodyH}
              fill={color}
            />
          </g>
        );
      })}
    </g>
  );
}

function SignalMarkers({ dim }: { dim: ChartDimensions }) {
  return (
    <g>
      {SIGNALS.map((sig, i) => {
        const x = dim.indexToX(sig.candleIndex);
        const isBuy = sig.type === 'BUY';
        const arrowY = isBuy
          ? dim.priceToY(sig.price) + 28
          : dim.priceToY(sig.price) - 28;
        const tipY = isBuy
          ? dim.priceToY(sig.price) + 6
          : dim.priceToY(sig.price) - 6;
        const color = isBuy ? '#00e676' : '#ff6d00';
        const arrowPath = isBuy
          ? `M${x},${tipY} L${x - 7},${arrowY} L${x + 7},${arrowY} Z`
          : `M${x},${tipY} L${x - 7},${arrowY} L${x + 7},${arrowY} Z`;
        const labelY = isBuy ? arrowY + 16 : arrowY - 6;

        const pipTextX = isBuy
          ? x - (i === 0 ? 20 : 30)
          : x - 20;
        const pipTextY = isBuy
          ? dim.priceToY(sig.price) + 90
          : dim.priceToY(sig.price) - 55;

        return (
          <g key={i}>
            <path d={arrowPath} fill={color} />
            <text
              x={x} y={labelY}
              fill={color} fontSize="11" fontWeight="bold"
              textAnchor="middle" fontFamily="Arial"
            >
              {sig.type}
            </text>
            {sig.pipLabel && (
              <text
                x={pipTextX} y={pipTextY}
                fill="#ffd700" fontSize="22" fontWeight="900"
                fontFamily="Arial" fontStyle="italic"
                style={{ textShadow: '0 2px 4px rgba(0,0,0,0.8)' }}
              >
                {sig.pipLabel}
              </text>
            )}
          </g>
        );
      })}
    </g>
  );
}

function TimeAxis({ candles, dim }: { candles: Candle[]; dim: ChartDimensions }) {
  const step = Math.ceil(candles.length / 10);
  const ticks = candles
    .map((c, i) => ({ i, label: c.time.slice(5, 10) }))
    .filter((_, i) => i % step === 0);
  return (
    <g>
      {ticks.map(({ i, label }) => (
        <text
          key={i}
          x={dim.indexToX(i)} y={dim.height - 8}
          fill="rgba(255,255,255,0.35)" fontSize="9" textAnchor="middle" fontFamily="monospace"
        >
          {label}
        </text>
      ))}
    </g>
  );
}

export default function CandlestickChart() {
  const candles = useMemo(() => generateCandles(), []);
  const dim = useChartDimensions(candles);

  return (
    <div className="w-full overflow-x-auto scrollbar-thin">
      <svg
        role="img"
        aria-label="Declared historical GBPJPY sample chart"
        width={dim.width}
        height={dim.height}
        style={{ display: 'block', background: 'transparent' }}
      >
        <GridLines dim={dim} />
        <Candles candles={candles} dim={dim} />
        <SignalMarkers dim={dim} />
        <TimeAxis candles={candles} dim={dim} />
        <text
          x={dim.width / 2} y={dim.height - PADDING.bottom + 10}
          fill="rgba(255,255,255,0.15)" fontSize="13" textAnchor="middle"
          fontFamily="Arial" fontStyle="italic" fontWeight="bold"
        >
          Declared source study · generated historical sample, not live signals
        </text>
      </svg>
    </div>
  );
}
