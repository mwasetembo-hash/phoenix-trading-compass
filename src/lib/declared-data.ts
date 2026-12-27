export interface Candle {
  open: number;
  high: number;
  low: number;
  close: number;
  time: string;
}

export interface SignalMark {
  candleIndex: number;
  type: 'BUY' | 'SELL';
  price: number;
  pips: number;
  pipLabel: string;
}

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

function pseudoRand(seed: number) {
  const x = Math.sin(seed + 1) * 10000;
  return x - Math.floor(x);
}

export function generateCandles(): Candle[] {
  const waypoints: [number, number][] = [
    [0, 167.50],
    [3, 167.10],
    [8, 165.85],
    [28, 169.60],
    [35, 168.85],
    [42, 167.82],
    [60, 169.81],
    [66, 169.40],
    [70, 169.62],
  ];

  const prices: number[] = [];
  for (let i = 0; i <= 70; i++) {
    let segStart = waypoints[0]!;
    let segEnd = waypoints[waypoints.length - 1]!;
    for (let w = 0; w < waypoints.length - 1; w++) {
      if (i >= waypoints[w]![0] && i <= waypoints[w + 1]![0]) {
        segStart = waypoints[w]!;
        segEnd = waypoints[w + 1]!;
        break;
      }
    }
    const t = (i - segStart[0]) / (segEnd[0] - segStart[0]);
    const base = lerp(segStart[1], segEnd[1], t);
    const noise = (pseudoRand(i * 17 + 3) - 0.5) * 0.12;
    prices.push(+(base + noise).toFixed(3));
  }

  const startDate = new Date('2014-01-06T00:00:00');
  const candles: Candle[] = [];

  for (let i = 0; i < 70; i++) {
    const closeBase = prices[i + 1]!;
    const openBase = prices[i]!;
    const volatility = 0.08 + pseudoRand(i * 31) * 0.12;
    const open = +(openBase + (pseudoRand(i * 7) - 0.5) * volatility * 0.4).toFixed(3);
    const close = +(closeBase + (pseudoRand(i * 13) - 0.5) * volatility * 0.4).toFixed(3);
    const high = +(Math.max(open, close) + pseudoRand(i * 19) * volatility * 0.7).toFixed(3);
    const low = +(Math.min(open, close) - pseudoRand(i * 23) * volatility * 0.7).toFixed(3);
    const time = new Date(startDate.getTime() + i * 3600000);
    const timeStr = time.toISOString().slice(0, 16).replace('T', ' ');
    candles.push({ open, high, low, close, time: timeStr });
  }

  return candles;
}

export const SIGNALS: SignalMark[] = [
  { candleIndex: 8, type: 'BUY', price: 165.85, pips: 375, pipLabel: '+375 Pips' },
  { candleIndex: 28, type: 'SELL', price: 169.60, pips: 98, pipLabel: '+98 Pips' },
  { candleIndex: 42, type: 'BUY', price: 167.82, pips: 199, pipLabel: '+199 Pips' },
  { candleIndex: 60, type: 'SELL', price: 169.81, pips: 0, pipLabel: '' },
];

export const PAIR_INFO = {
  pair: 'GBPJPY',
  timeframe: 'H1',
  trendStrength: 99,
  trendDirection: 'Down',
  lastSignal: 'Sell',
  currentTime: '2014.01.13 12:09',
};
