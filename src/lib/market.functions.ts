import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { analyze, cleanSymbol, isInterval, isValidSymbol, PROVIDERS } from "./market";
import { alphaVantageDaily, fetchCandles, fetchFxConsensus, fetchFcsQuote, fetchQuoteConsensus, scanSymbols, fetchConnectedQuotes } from "./market.server";

const symbolSchema = z.string().transform(cleanSymbol).refine(isValidSymbol, "Invalid symbol");
const intervalSchema = z.string().refine(isInterval, "Invalid timeframe").transform((v) => (isInterval(v) ? v : "1h"));

export const getMarket = createServerFn({ method: "GET" })
  .inputValidator((d) => z.object({ symbol: symbolSchema, interval: intervalSchema }).parse(d))
  .handler(async ({ data }) => {
    const result = await fetchCandles(data.symbol, data.interval);
    if (!result.ok) return { ok: false as const, error: result.error };
    return { ok: true as const, source: result.source, bars: result.bars, analysis: analyze(result.bars) };
  });

export const runScanner = createServerFn({ method: "POST" })
  .inputValidator((d) => z.object({ symbols: z.array(symbolSchema).min(1).max(8), interval: intervalSchema }).parse(d))
  .handler(async ({ data }) => scanSymbols(data.symbols, data.interval));

export const getFxConsensus = createServerFn({ method: "GET" }).handler(async () => fetchFxConsensus());

export const getQuoteConsensus = createServerFn({ method: "GET" })
  .inputValidator((d) => z.object({ symbol: symbolSchema }).parse(d))
  .handler(async ({ data }) => {
    const quotes = await fetchQuoteConsensus(data.symbol);
    if (process.env["FCS_API_ACCESS_KEY"]) quotes.push(await fetchFcsQuote());
    if (process.env["ALPHA_VANTAGE_API_KEY"]) {
      const daily = await alphaVantageDaily(data.symbol);
      if (daily.ok) quotes.push({ provider: "Alpha Vantage (daily close)", price: daily.bars.at(-1)?.c ?? 0 });
      else quotes.push({ provider: "Alpha Vantage (daily close)", error: daily.error });
    }
    return quotes;
  });

export const getProviderStatus = createServerFn({ method: "GET" }).handler(async () =>
  PROVIDERS.map((p) => ({ name: p.name, use: p.use, connected: p.secrets.filter((s) => Boolean(process.env[s])).length + (p.name === "Twelve Data" && process.env["UDC_TWELVE_DATA_API_KEY"] || p.name === "Financial Modeling Prep" && process.env["UDC_FINANCIAL_MODELING_PREP_API_KEY"] || p.name === "freecurrencyapi" && process.env["UDC_FREECURRENCYAPI_API_KEY"] ? 1 : 0), total: p.secrets.length })),
);

export const getMarketQuotes = createServerFn({method:"GET"})
  .inputValidator(d => z.object({symbols:z.array(symbolSchema).min(1).max(12)}).parse(d))
  .handler(async ({data}) => fetchConnectedQuotes(data.symbols));
