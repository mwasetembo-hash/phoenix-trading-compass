import { analyze, type Bar, type Interval } from "./market";

type CandleResult = { ok: true; bars: Bar[]; source: string } | { ok: false; error: string };

function env(name: string): string {
  return process.env[name] ?? "";
}

async function getJson(url: string, headers?: Record<string, string>): Promise<unknown> {
  const response = await fetch(url, { headers: headers ?? {}, signal: AbortSignal.timeout(12_000) });
  const text = await response.text();
  if (!response.ok) throw new Error(`Provider returned ${response.status}`);
  return JSON.parse(text) as unknown;
}

const record = (v: unknown): Record<string, unknown> => (v && typeof v === "object" ? (v as Record<string, unknown>) : {});
const num = (v: unknown): number => (typeof v === "number" ? v : typeof v === "string" ? Number(v) : NaN);

async function connectedJson(connector: string, secret: string, path: string): Promise<unknown> {
  const key = env(secret);
  if (!key) throw new Error("Provider is not connected.");
  return getJson(`https://connector-gateway.lovable.dev/${connector}${path}`, { Authorization: `Bearer ${env("LOVABLE_API_KEY")}`, "X-Connection-Api-Key": key });
}

function candleRows(raw: unknown): Bar[] {
  return (Array.isArray(raw) ? raw : []).map(v => { const x=record(v); return { t:String(x["datetime"] ?? x["date"] ?? ""), o:num(x["open"]), h:num(x["high"]), l:num(x["low"]), c:num(x["close"]), v:num(x["volume"]) || 0 }; }).filter(b => [b.o,b.h,b.l,b.c].every(Number.isFinite)).sort((a,b) => a.t.localeCompare(b.t)).slice(-160);
}

const FMP_ALIASES: Record<string,string> = { US30:"^DJI", NAS100:"^NDX", SPX500:"^GSPC", GER40:"^GDAXI", UK100:"^FTSE", FRA40:"^FCHI", JPN225:"^N225", HK50:"^HSI", SENSEX:"^BSESN", NIFTY50:"^NSEI", BANKNIFTY:"^NSEBANK", "XAU/USD":"GCUSD", "XAG/USD":"SIUSD" };

async function fmpCandles(symbol: string, interval: Interval): Promise<CandleResult> {
  if (!env("UDC_FINANCIAL_MODELING_PREP_API_KEY")) return {ok:false,error:"Financial Modeling Prep is not connected."};
  const s=FMP_ALIASES[symbol] ?? symbol.replaceAll("/","");
  const frames: Partial<Record<Interval,string>> = {"1min":"1min","5min":"5min","15min":"15min","30min":"30min","1h":"1hour","4h":"4hour"};
  try {
    const frame=frames[interval];
    const raw=await connectedJson("udc_financial_modeling_prep","UDC_FINANCIAL_MODELING_PREP_API_KEY",`/stable/${frame ? `historical-chart/${frame}` : "historical-price-eod/full"}?symbol=${encodeURIComponent(s)}`);
    const bars=candleRows(raw);
    return bars.length ? {ok:true,bars,source:`Financial Modeling Prep · ${frame ?? "daily"} · plan delay applies`} : {ok:false,error:"No candles returned for this symbol. Check provider coverage and plan."};
  } catch {return {ok:false,error:"Financial Modeling Prep could not return candles. Check your plan and connection."};}
}

export type MarketQuote = {symbol:string;price:number;change:number;timestamp:number;source:string};
export async function fetchConnectedQuotes(symbols: string[]): Promise<{quotes:MarketQuote[];error?:string}> {
  if (!env("UDC_FINANCIAL_MODELING_PREP_API_KEY")) return {quotes:[],error:"Connect Financial Modeling Prep for market quote snapshots."};
  const quotes:MarketQuote[]=[];
  for(let i=0;i<symbols.length;i+=4) {
    const batch=await Promise.all(symbols.slice(i,i+4).map(async symbol => {
      try {
        const s=FMP_ALIASES[symbol] ?? symbol.replaceAll("/","");
        const raw=await connectedJson("udc_financial_modeling_prep","UDC_FINANCIAL_MODELING_PREP_API_KEY",`/stable/quote?symbol=${encodeURIComponent(s)}`);
        const x=record(Array.isArray(raw) ? raw[0] : raw);
        const price=num(x["price"]); if(!Number.isFinite(price)||price<=0)return null;
        return {symbol,price,change:num(x["changePercentage"])||0,timestamp:num(x["timestamp"])||0,source:"Financial Modeling Prep"};
      } catch {return null;}
    }));
    quotes.push(...batch.filter((x):x is MarketQuote => x!==null));
  }
  const missing = symbols.filter(s=>!quotes.some(q=>q.symbol===s));
  return quotes.length ? {quotes,...(missing.length?{error:`No quote returned for ${missing.join(", ")}. Provider coverage or plan access may be required.`}:{})} : {quotes:[],error:"No quote snapshots returned. Check symbol coverage and provider plan."};
}

async function twelveData(symbol: string, interval: Interval): Promise<CandleResult> {
  if (env("UDC_TWELVE_DATA_API_KEY")) {
    try {
      const q=new URLSearchParams({symbol,interval,outputsize:"160",timezone:"UTC",order:"ASC"});
      const data=record(await connectedJson("udc_twelve_data","UDC_TWELVE_DATA_API_KEY",`/time_series?${q}`));
      const bars=candleRows(data["values"]);
      if(bars.length)return {ok:true,bars,source:"Twelve Data · UTC candles · plan delay applies"};
    } catch { /* Compatible source key fallback remains available. */ }
  }
  const keys = [env("TWELVEDATA_API_KEY"), env("TWELVEDATA_API_KEY_2")].filter(Boolean);
  let error = "Twelve Data is not connected yet.";
  for (const key of keys) {
    try {
      const q = new URLSearchParams({ symbol, interval, outputsize: "160", timezone: "UTC", order: "ASC" });
      const data = record(await getJson(`https://api.twelvedata.com/time_series?${q}`, { Authorization: `apikey ${key}` }));
      const values = Array.isArray(data["values"]) ? data["values"] : [];
      if (!values.length) { error = data["code"] === 429 ? "Twelve Data quota reached. Wait or check your provider plan." : data["code"] === 401 ? "Twelve Data rejected the credential. Replace it securely." : "No candles returned. Check symbol coverage and provider entitlements."; continue; }
      const bars = values.map((raw) => {
        const x = record(raw);
        return { t: String(x["datetime"] ?? ""), o: num(x["open"]), h: num(x["high"]), l: num(x["low"]), c: num(x["close"]), v: num(x["volume"]) || 0 };
      }).filter((b) => [b.o, b.h, b.l, b.c].every(Number.isFinite));
      if (bars.length) return { ok: true, bars, source: "Twelve Data" };
    } catch (e) {
      error = e instanceof Error ? e.message : "Twelve Data request failed.";
    }
  }
  return { ok: false, error };
}

export async function alphaVantageDaily(symbol: string): Promise<CandleResult> {
  const keys = [env("ALPHA_VANTAGE_API_KEY"), env("ALPHA_VANTAGE_API_KEY_2")].filter(Boolean);
  const pair = symbol.split("/");
  for (const key of keys) {
    try {
      const q = pair.length === 2
        ? new URLSearchParams({ function: "FX_DAILY", from_symbol: pair[0] ?? "", to_symbol: pair[1] ?? "", outputsize: "compact", apikey: key })
        : new URLSearchParams({ function: "TIME_SERIES_DAILY", symbol, outputsize: "compact", apikey: key });
      const data = record(await getJson(`https://www.alphavantage.co/query?${q}`));
      const seriesKey = Object.keys(data).find((k) => k.startsWith("Time Series"));
      if (!seriesKey) continue;
      const bars = Object.entries(record(data[seriesKey])).map(([t, raw]) => {
        const x = record(raw);
        return { t, o: num(x["1. open"]), h: num(x["2. high"]), l: num(x["3. low"]), c: num(x["4. close"]), v: num(x["5. volume"]) || 0 };
      }).filter((b) => Number.isFinite(b.c)).reverse();
      if (bars.length) return { ok: true, bars, source: "Alpha Vantage" };
    } catch {
      // Try the next configured key.
    }
  }
  return { ok: false, error: "Alpha Vantage backup did not return data." };
}

export async function fetchCandles(symbol: string, interval: Interval): Promise<CandleResult> {
  if (PUBLIC_CRYPTO.includes(symbol)) return krakenCandles(symbol, interval);
  const primary = await twelveData(symbol, interval);
  if (primary.ok) return primary;
  const fmp = await fmpCandles(symbol, interval);
  if (fmp.ok) return fmp;
  if (interval !== "1day") return primary;
  const backup = await alphaVantageDaily(symbol);
  return backup.ok ? backup : primary;
}

export const PUBLIC_CRYPTO = ["BTC/USD", "ETH/USD", "SOL/USD", "XRP/USD", "ADA/USD", "DOGE/USD", "DOT/USD", "LINK/USD", "AVAX/USD", "LTC/USD", "BCH/USD"];

async function krakenCandles(symbol: string, interval: Interval): Promise<CandleResult> {
  const minutes: Record<Interval, number> = { "1min": 1, "5min": 5, "15min": 15, "30min": 30, "1h": 60, "4h": 240, "1day": 1440, "1week": 10080 };
  const pair = symbol.replace("BTC", "XBT").replace("DOGE", "XDG").replace("/", "");
  try {
    const data = record(await getJson(`https://api.kraken.com/0/public/OHLC?pair=${encodeURIComponent(pair)}&interval=${minutes[interval]}`));
    const result = record(data["result"]);
    const raw = Object.entries(result).find(([key]) => key !== "last")?.[1];
    if (!Array.isArray(raw) || !raw.length) return { ok: false, error: "This pair is unavailable from the public crypto feed. Try BTC/USD or a configured provider." };
    const bars: Bar[] = raw.slice(-160).filter(Array.isArray).map((row: unknown[]) => ({ t: new Date(num(row[0]) * 1000).toISOString().replace("T", " ").slice(0, 19), o: num(row[1]), h: num(row[2]), l: num(row[3]), c: num(row[4]), v: num(row[6]) })).filter((b) => [b.o, b.h, b.l, b.c].every(Number.isFinite));
    return bars.length ? { ok: true, bars, source: "Kraken public OHLC · latest candle may be incomplete" } : { ok: false, error: "No valid crypto candles returned." };
  } catch { return { ok: false, error: "Public crypto data is temporarily unavailable. Refresh or use demo mode." }; }
}

export async function scanSymbols(symbols: string[], interval: Interval) {
  const out = [];
  for (const symbol of symbols) {
    const result = await fetchCandles(symbol, interval);
    if (!result.ok) { out.push({ symbol, error: result.error }); continue; }
    const a = analyze(result.bars);
    out.push({ symbol, last: a.last, changePct: a.changePct, rsi: a.rsi, score: a.score, bias: a.bias, breakout: a.breakout, volumeSpike: a.volumeSpike });
  }
  return out;
}

const FX = ["EUR", "GBP", "JPY", "INR", "CHF"];
type RateRow = { provider: string; rates: Record<string, number>; error?: string };

async function rateProvider(provider: string, secret: string, load: (key: string) => Promise<Record<string, number>>): Promise<RateRow | null> {
  const key = env(secret);
  if (!key) return null;
  try { return { provider, rates: await load(key) }; }
  catch { return { provider, rates: {}, error: "Could not load rates" }; }
}

function pick(source: Record<string, unknown>, transform: (v: unknown) => number = num) {
  return Object.fromEntries(FX.map((c) => [c, transform(source[c])]).filter(([, v]) => Number.isFinite(v as number)));
}

export async function fetchFxConsensus() {
  const connectedRates: RateRow[] = [];
  if(env("UDC_FREECURRENCYAPI_API_KEY")) {
    try {const raw=record(await connectedJson("udc_freecurrencyapi","UDC_FREECURRENCYAPI_API_KEY",`/v1/latest?base_currency=USD&currencies=${FX.join(",")}`));connectedRates.push({provider:"freecurrencyapi",rates:pick(record(raw["data"]))});}
    catch {connectedRates.push({provider:"freecurrencyapi",rates:{},error:"Could not load rates. Check your connection and monthly quota."});}
  }
  const rows = await Promise.all([
    rateProvider("ExchangeRate-API", "EXCHANGERATE_API_KEY", async (k) => pick(record(record(await getJson(`https://v6.exchangerate-api.com/v6/${encodeURIComponent(k)}/latest/USD`))["conversion_rates"]))),
    rateProvider("freecurrencyapi", "FREECURRENCYAPI_KEY", async (k) => pick(record(record(await getJson(`https://api.freecurrencyapi.com/v1/latest?currencies=${FX.join(",")}`, { apikey: k }))["data"]))),
    rateProvider("currencyapi", "CURRENCYAPI_KEY", async (k) => pick(record(record(await getJson(`https://api.currencyapi.com/v3/latest?currencies=${FX.join(",")}`, { apikey: k }))["data"]), (v) => num(record(v)["value"]))),
    rateProvider("CurrencyFreaks", "CURRENCYFREAKS_API_KEY", async (k) => pick(record(record(await getJson(`https://api.currencyfreaks.com/v2.0/rates/latest?apikey=${encodeURIComponent(k)}&symbols=${FX.join(",")}`))["rates"]))),
    rateProvider("currencylayer", "CURRENCYLAYER_API_KEY", async (k) => {
      const quotes = record(record(await getJson(`https://api.currencylayer.com/live?access_key=${encodeURIComponent(k)}&currencies=${FX.join(",")}`))["quotes"]);
      return Object.fromEntries(FX.map((c) => [c, num(quotes[`USD${c}`])]).filter(([, v]) => Number.isFinite(v as number)));
    }),
    rateProvider("Fixer", "FIXER_API_KEY", async (k) => {
      const rates = record(record(await getJson(`https://data.fixer.io/api/latest?access_key=${encodeURIComponent(k)}&symbols=USD,${FX.join(",")}`))["rates"]);
      const usd = num(rates["USD"]);
      return Object.fromEntries(FX.map((c) => [c, c === "EUR" ? 1 / usd : num(rates[c]) / usd]).filter(([, v]) => Number.isFinite(v as number)));
    }),
  ]);
  return [...connectedRates,...rows.filter((r): r is RateRow => r !== null)];
}

type QuoteRow = { provider: string; price?: number; changePct?: number; error?: string };
async function quoteProvider(provider: string, secret: string, load: (key: string) => Promise<{ price: number; changePct?: number }>): Promise<QuoteRow | null> {
  const key = env(secret);
  if (!key) return null;
  try {
    const q = await load(key);
    return Number.isFinite(q.price) ? { provider, ...q } : { provider, error: "No quote returned" };
  } catch { return { provider, error: "Could not load quote" }; }
}

export async function fetchQuoteConsensus(symbol: string) {
  const s = encodeURIComponent(symbol);
  const rows = await Promise.all([
    quoteProvider("Financial Modeling Prep", "FMP_API_KEY", async (k) => {
      const data = await getJson(`https://financialmodelingprep.com/stable/quote?symbol=${s}&apikey=${encodeURIComponent(k)}`);
      const x = record(Array.isArray(data) ? data[0] : data);
      return { price: num(x["price"]), changePct: num(x["changePercentage"] ?? x["changesPercentage"]) };
    }),
    quoteProvider("Finnhub", "FINNHUB_API_KEY", async (k) => {
      const x = record(await getJson(`https://finnhub.io/api/v1/quote?symbol=${s}`, { "X-Finnhub-Token": k }));
      return { price: num(x["c"]), changePct: num(x["dp"]) };
    }),
    quoteProvider("EODHD", "EODHD_API_KEY", async (k) => {
      const x = record(await getJson(`https://eodhd.com/api/real-time/${s}.US?fmt=json&api_token=${encodeURIComponent(k)}`));
      return { price: num(x["close"]), changePct: num(x["change_p"]) };
    }),
    quoteProvider("Massive", "MASSIVE_API_KEY", async (k) => {
      const x = record((record(await getJson(`https://api.massive.com/v2/aggs/ticker/${s}/prev`, { Authorization: `Bearer ${k}` }))["results"] as unknown[] | undefined)?.[0]);
      const open = num(x["o"]);
      const close = num(x["c"]);
      return { price: close, changePct: open ? ((close - open) / open) * 100 : NaN };
    }),
  ]);
  return rows.filter((r): r is QuoteRow => r !== null);
}

export async function fetchFcsQuote() {
  const key = env("FCS_API_ACCESS_KEY");
  if (!key) return { provider: "FCS API", error: "Not configured" };
  try {
    const data = record(await getJson(`https://api-v4.fcsapi.com/forex/latest?symbol=EURUSD&access_key=${encodeURIComponent(key)}`));
    const raw = data["response"] ?? data["data"];
    const first = Array.isArray(raw) ? raw[0] : raw;
    const item = record(first);
    const active = record(item["active"] ?? item);
    const close = num(active["c"]);
    return Number.isFinite(close) ? { provider: "FCS API", price: close, symbol: "EUR/USD" } : { provider: "FCS API", error: "No EUR/USD quote returned. Check your FCS plan and access key." };
  } catch { return { provider: "FCS API", error: "FCS could not return a quote. Check your provider access." }; }
}
