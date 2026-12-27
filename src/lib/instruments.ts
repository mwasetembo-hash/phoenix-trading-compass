export type MarketCategory = "Forex" | "Metals" | "Indices" | "Crypto" | "Commodities" | "Stocks";
export type Instrument = {symbol:string; name:string; category:MarketCategory; sample:number; change:number; source:string; exchange:string};
export const CATEGORIES: MarketCategory[] = ["Forex", "Metals", "Indices", "Crypto", "Commodities", "Stocks"];
export const INSTRUMENTS: Instrument[] = [
  {
    "symbol": "VOLTAS",
    "name": "VOLTAS",
    "category": "Stocks",
    "sample": 1301.0,
    "change": 1.32,
    "source": "Backlash",
    "exchange": "NSE"
  },
  {
    "symbol": "DATAPATTNS",
    "name": "DATAPATTNS",
    "category": "Stocks",
    "sample": 2640.0,
    "change": 0.62,
    "source": "Backlash",
    "exchange": "NSE"
  },
  {
    "symbol": "TITAN",
    "name": "TITAN",
    "category": "Stocks",
    "sample": 3301.0,
    "change": 0.37,
    "source": "Backlash",
    "exchange": "NSE"
  },
  {
    "symbol": "ICICIGI",
    "name": "ICICIGI",
    "category": "Stocks",
    "sample": 1844.0,
    "change": 0.69,
    "source": "Backlash",
    "exchange": "NSE"
  },
  {
    "symbol": "BLUESTARCO",
    "name": "BLUESTARCO",
    "category": "Stocks",
    "sample": 2641.0,
    "change": 0.29,
    "source": "Backlash",
    "exchange": "NSE"
  },
  {
    "symbol": "APOLLOHOSP",
    "name": "APOLLOHOSP",
    "category": "Stocks",
    "sample": 7020.0,
    "change": 0.24,
    "source": "Backlash",
    "exchange": "NSE"
  },
  {
    "symbol": "JSWSTEEL",
    "name": "JSWSTEEL",
    "category": "Stocks",
    "sample": 891.0,
    "change": 0.18,
    "source": "Backlash",
    "exchange": "NSE"
  },
  {
    "symbol": "COCHINSHIP",
    "name": "COCHINSHIP",
    "category": "Stocks",
    "sample": 1620.0,
    "change": -2.27,
    "source": "Backlash",
    "exchange": "NSE"
  },
  {
    "symbol": "CROMPTON",
    "name": "CROMPTON",
    "category": "Stocks",
    "sample": 410.0,
    "change": -2.91,
    "source": "Backlash",
    "exchange": "NSE"
  },
  {
    "symbol": "PIIND",
    "name": "PIIND",
    "category": "Stocks",
    "sample": 3840.0,
    "change": -3.14,
    "source": "Backlash",
    "exchange": "NSE"
  },
  {
    "symbol": "HYUNDAI",
    "name": "HYUNDAI",
    "category": "Stocks",
    "sample": 1810.0,
    "change": -3.14,
    "source": "Backlash",
    "exchange": "NSE"
  },
  {
    "symbol": "CUMMINSIND",
    "name": "CUMMINSIND",
    "category": "Stocks",
    "sample": 3210.0,
    "change": -2.7,
    "source": "Backlash",
    "exchange": "NSE"
  },
  {
    "symbol": "CAMS",
    "name": "CAMS",
    "category": "Stocks",
    "sample": 4120.0,
    "change": -2.13,
    "source": "Backlash",
    "exchange": "NSE"
  },
  {
    "symbol": "BANDHANBNK",
    "name": "BANDHANBNK",
    "category": "Stocks",
    "sample": 182.0,
    "change": -4.07,
    "source": "Backlash",
    "exchange": "NSE"
  },
  {
    "symbol": "HEROMOTOCO",
    "name": "HEROMOTOCO",
    "category": "Stocks",
    "sample": 4210.0,
    "change": -3.27,
    "source": "Backlash",
    "exchange": "NSE"
  },
  {
    "symbol": "SIEMENS",
    "name": "SIEMENS",
    "category": "Stocks",
    "sample": 7110.0,
    "change": -3.83,
    "source": "Backlash",
    "exchange": "NSE"
  },
  {
    "symbol": "OIL",
    "name": "OIL",
    "category": "Stocks",
    "sample": 441.0,
    "change": -2.21,
    "source": "Backlash",
    "exchange": "NSE"
  },
  {
    "symbol": "ASTRAL",
    "name": "ASTRAL",
    "category": "Stocks",
    "sample": 1680.0,
    "change": -3.14,
    "source": "Backlash",
    "exchange": "NSE"
  },
  {
    "symbol": "SBILIFE",
    "name": "SBILIFE",
    "category": "Stocks",
    "sample": 1480.0,
    "change": -3.72,
    "source": "Backlash",
    "exchange": "NSE"
  },
  {
    "symbol": "INDUSINDBK",
    "name": "INDUSINDBK",
    "category": "Stocks",
    "sample": 980.0,
    "change": -3.68,
    "source": "Backlash",
    "exchange": "NSE"
  },
  {
    "symbol": "LICHSGFIN",
    "name": "LICHSGFIN",
    "category": "Stocks",
    "sample": 630.0,
    "change": -4.71,
    "source": "Backlash",
    "exchange": "NSE"
  },
  {
    "symbol": "CANBK",
    "name": "CANBK",
    "category": "Stocks",
    "sample": 101.0,
    "change": -3.14,
    "source": "Backlash",
    "exchange": "NSE"
  },
  {
    "symbol": "TATACONSUM",
    "name": "TATACONSUM",
    "category": "Stocks",
    "sample": 920.0,
    "change": -2.94,
    "source": "Backlash",
    "exchange": "NSE"
  },
  {
    "symbol": "DIVISLAB",
    "name": "DIVISLAB",
    "category": "Stocks",
    "sample": 5810.0,
    "change": 0.65,
    "source": "Backlash",
    "exchange": "NSE"
  },
  {
    "symbol": "BHARTIARTL",
    "name": "BHARTIARTL",
    "category": "Stocks",
    "sample": 1640.0,
    "change": -2.31,
    "source": "Backlash",
    "exchange": "NSE"
  },
  {
    "symbol": "HINDUNILVR",
    "name": "HINDUNILVR",
    "category": "Stocks",
    "sample": 2340.0,
    "change": -4.21,
    "source": "Backlash",
    "exchange": "NSE"
  },
  {
    "symbol": "TATASTEEL",
    "name": "TATASTEEL",
    "category": "Stocks",
    "sample": 148.0,
    "change": -4.52,
    "source": "Backlash",
    "exchange": "NSE"
  },
  {
    "symbol": "POWERGRID",
    "name": "POWERGRID",
    "category": "Stocks",
    "sample": 310.0,
    "change": -3.98,
    "source": "Backlash",
    "exchange": "NSE"
  },
  {
    "symbol": "NTPC",
    "name": "NTPC",
    "category": "Stocks",
    "sample": 342.0,
    "change": -4.11,
    "source": "Backlash",
    "exchange": "NSE"
  },
  {
    "symbol": "COALINDIA",
    "name": "COALINDIA",
    "category": "Stocks",
    "sample": 410.0,
    "change": -3.76,
    "source": "Backlash",
    "exchange": "NSE"
  },
  {
    "symbol": "AXISBANK",
    "name": "AXISBANK",
    "category": "Stocks",
    "sample": 1080.0,
    "change": -3.95,
    "source": "Backlash",
    "exchange": "NSE"
  },
  {
    "symbol": "HDFCBANK",
    "name": "HDFCBANK",
    "category": "Stocks",
    "sample": 1740.0,
    "change": -2.84,
    "source": "Backlash",
    "exchange": "NSE"
  },
  {
    "symbol": "ICICIBANK",
    "name": "ICICIBANK",
    "category": "Stocks",
    "sample": 1240.0,
    "change": -2.11,
    "source": "Backlash",
    "exchange": "NSE"
  },
  {
    "symbol": "RELIANCE",
    "name": "RELIANCE",
    "category": "Stocks",
    "sample": 2840.0,
    "change": -1.92,
    "source": "Backlash",
    "exchange": "NSE"
  },
  {
    "symbol": "INFY",
    "name": "INFY",
    "category": "Stocks",
    "sample": 1920.0,
    "change": -1.95,
    "source": "Backlash",
    "exchange": "NSE"
  },
  {
    "symbol": "TCS",
    "name": "TCS",
    "category": "Stocks",
    "sample": 4210.0,
    "change": -1.42,
    "source": "Backlash",
    "exchange": "NSE"
  },
  {
    "symbol": "NIFTY50",
    "name": "NIFTY 50",
    "category": "Indices",
    "sample": 23634.0,
    "change": 0.68,
    "source": "Backlash",
    "exchange": "NSE"
  },
  {
    "symbol": "BANKNIFTY",
    "name": "BANK NIFTY",
    "category": "Indices",
    "sample": 56320.0,
    "change": -0.42,
    "source": "Backlash",
    "exchange": "NSE"
  },
  {
    "symbol": "FINNIFTY",
    "name": "FINNIFTY",
    "category": "Indices",
    "sample": 26880.0,
    "change": -0.18,
    "source": "Backlash",
    "exchange": "NSE"
  },
  {
    "symbol": "MIDCAP 100",
    "name": "MIDCAP 100",
    "category": "Indices",
    "sample": 55340.0,
    "change": 0.92,
    "source": "Backlash",
    "exchange": "NSE"
  },
  {
    "symbol": "INDIA VIX",
    "name": "INDIA VIX",
    "category": "Indices",
    "sample": 14.86,
    "change": 2.31,
    "source": "Backlash",
    "exchange": "NSE"
  },
  {
    "symbol": "GOLD",
    "name": "GOLD",
    "category": "Metals",
    "sample": 71245.0,
    "change": 0.38,
    "source": "Backlash",
    "exchange": "MCX"
  },
  {
    "symbol": "SILVER",
    "name": "SILVER",
    "category": "Metals",
    "sample": 82410.0,
    "change": -0.74,
    "source": "Backlash",
    "exchange": "MCX"
  },
  {
    "symbol": "CRUDE OIL",
    "name": "CRUDE OIL",
    "category": "Commodities",
    "sample": 5842.0,
    "change": -1.12,
    "source": "Backlash",
    "exchange": "MCX"
  },
  {
    "symbol": "COPPER",
    "name": "COPPER",
    "category": "Metals",
    "sample": 812.0,
    "change": 0.56,
    "source": "Backlash",
    "exchange": "MCX"
  },
  {
    "symbol": "NATURAL GAS",
    "name": "NATURAL GAS",
    "category": "Commodities",
    "sample": 286.0,
    "change": -2.08,
    "source": "Backlash",
    "exchange": "INR"
  },
  {
    "symbol": "USD/INR",
    "name": "USD/INR",
    "category": "Forex",
    "sample": 83.42,
    "change": 0.09,
    "source": "Backlash",
    "exchange": "NSE"
  },
  {
    "symbol": "EUR/INR",
    "name": "EUR/INR",
    "category": "Forex",
    "sample": 90.61,
    "change": -0.12,
    "source": "Backlash",
    "exchange": "NSE"
  },
  {
    "symbol": "GBP/INR",
    "name": "GBP/INR",
    "category": "Forex",
    "sample": 106.42,
    "change": 0.21,
    "source": "Backlash",
    "exchange": "NSE"
  },
  {
    "symbol": "JPY/INR",
    "name": "JPY/INR",
    "category": "Forex",
    "sample": 0.58,
    "change": -0.06,
    "source": "Backlash",
    "exchange": "NSE"
  },
  {
    "symbol": "BTC/USDT",
    "name": "BTC/USDT",
    "category": "Crypto",
    "sample": 104820.0,
    "change": 1.84,
    "source": "Backlash",
    "exchange": "GLOBAL"
  },
  {
    "symbol": "ETH/USDT",
    "name": "ETH/USDT",
    "category": "Crypto",
    "sample": 3820.0,
    "change": 0.92,
    "source": "Backlash",
    "exchange": "GLOBAL"
  },
  {
    "symbol": "SOL/USDT",
    "name": "SOL/USDT",
    "category": "Crypto",
    "sample": 218.0,
    "change": -0.38,
    "source": "Backlash",
    "exchange": "GLOBAL"
  },
  {
    "symbol": "XRP/USDT",
    "name": "XRP/USDT",
    "category": "Crypto",
    "sample": 2.14,
    "change": -1.12,
    "source": "Backlash",
    "exchange": "GLOBAL"
  },
  {
    "symbol": "BNB/USDT",
    "name": "BNB/USDT",
    "category": "Crypto",
    "sample": 693.0,
    "change": 0.27,
    "source": "Backlash",
    "exchange": "GLOBAL"
  },
  {
    "symbol": "EUR/USD",
    "name": "EUR / USD",
    "category": "Forex",
    "sample": 1.08462,
    "change": 0.42,
    "source": "Mwase / Phoenix",
    "exchange": "GLOBAL"
  },
  {
    "symbol": "GBP/USD",
    "name": "GBP / USD",
    "category": "Forex",
    "sample": 1.27184,
    "change": -0.18,
    "source": "Mwase / Phoenix",
    "exchange": "GLOBAL"
  },
  {
    "symbol": "USD/JPY",
    "name": "USD / JPY",
    "category": "Forex",
    "sample": 156.842,
    "change": 0.27,
    "source": "Mwase / Phoenix",
    "exchange": "GLOBAL"
  },
  {
    "symbol": "AUD/USD",
    "name": "AUD / USD",
    "category": "Forex",
    "sample": 0.65124,
    "change": -0.36,
    "source": "Mwase / Phoenix",
    "exchange": "GLOBAL"
  },
  {
    "symbol": "NZD/USD",
    "name": "NZD / USD",
    "category": "Forex",
    "sample": 1.1880000000000002,
    "change": 0.42,
    "source": "Mwase / Phoenix",
    "exchange": "GLOBAL"
  },
  {
    "symbol": "USD/CAD",
    "name": "USD / CAD",
    "category": "Forex",
    "sample": 1.215,
    "change": -0.18,
    "source": "Mwase / Phoenix",
    "exchange": "GLOBAL"
  },
  {
    "symbol": "USD/CHF",
    "name": "USD / CHF",
    "category": "Forex",
    "sample": 1.242,
    "change": 0.27,
    "source": "Mwase / Phoenix",
    "exchange": "GLOBAL"
  },
  {
    "symbol": "EUR/GBP",
    "name": "EUR / GBP",
    "category": "Forex",
    "sample": 1.2690000000000001,
    "change": -0.36,
    "source": "Mwase / Phoenix",
    "exchange": "GLOBAL"
  },
  {
    "symbol": "EUR/JPY",
    "name": "EUR / JPY",
    "category": "Forex",
    "sample": 150,
    "change": 0.42,
    "source": "Mwase / Phoenix",
    "exchange": "GLOBAL"
  },
  {
    "symbol": "GBP/JPY",
    "name": "GBP / JPY",
    "category": "Forex",
    "sample": 169.62,
    "change": -0.18,
    "source": "Mwase / Phoenix",
    "exchange": "GLOBAL"
  },
  {
    "symbol": "AUD/JPY",
    "name": "AUD / JPY",
    "category": "Forex",
    "sample": 150,
    "change": 0.27,
    "source": "Mwase / Phoenix",
    "exchange": "GLOBAL"
  },
  {
    "symbol": "NZD/JPY",
    "name": "NZD / JPY",
    "category": "Forex",
    "sample": 150,
    "change": -0.36,
    "source": "Mwase / Phoenix",
    "exchange": "GLOBAL"
  },
  {
    "symbol": "CAD/JPY",
    "name": "CAD / JPY",
    "category": "Forex",
    "sample": 150,
    "change": 0.42,
    "source": "Mwase / Phoenix",
    "exchange": "GLOBAL"
  },
  {
    "symbol": "CHF/JPY",
    "name": "CHF / JPY",
    "category": "Forex",
    "sample": 150,
    "change": -0.18,
    "source": "Mwase / Phoenix",
    "exchange": "GLOBAL"
  },
  {
    "symbol": "EUR/CHF",
    "name": "EUR / CHF",
    "category": "Forex",
    "sample": 1.4580000000000002,
    "change": 0.27,
    "source": "Mwase / Phoenix",
    "exchange": "GLOBAL"
  },
  {
    "symbol": "EUR/AUD",
    "name": "EUR / AUD",
    "category": "Forex",
    "sample": 1.485,
    "change": -0.36,
    "source": "Mwase / Phoenix",
    "exchange": "GLOBAL"
  },
  {
    "symbol": "EUR/CAD",
    "name": "EUR / CAD",
    "category": "Forex",
    "sample": 1.512,
    "change": 0.42,
    "source": "Mwase / Phoenix",
    "exchange": "GLOBAL"
  },
  {
    "symbol": "EUR/NZD",
    "name": "EUR / NZD",
    "category": "Forex",
    "sample": 1.5390000000000001,
    "change": -0.18,
    "source": "Mwase / Phoenix",
    "exchange": "GLOBAL"
  },
  {
    "symbol": "GBP/CHF",
    "name": "GBP / CHF",
    "category": "Forex",
    "sample": 1.566,
    "change": 0.27,
    "source": "Mwase / Phoenix",
    "exchange": "GLOBAL"
  },
  {
    "symbol": "GBP/AUD",
    "name": "GBP / AUD",
    "category": "Forex",
    "sample": 1.593,
    "change": -0.36,
    "source": "Mwase / Phoenix",
    "exchange": "GLOBAL"
  },
  {
    "symbol": "GBP/CAD",
    "name": "GBP / CAD",
    "category": "Forex",
    "sample": 1.62,
    "change": 0.42,
    "source": "Mwase / Phoenix",
    "exchange": "GLOBAL"
  },
  {
    "symbol": "GBP/NZD",
    "name": "GBP / NZD",
    "category": "Forex",
    "sample": 1.647,
    "change": -0.18,
    "source": "Mwase / Phoenix",
    "exchange": "GLOBAL"
  },
  {
    "symbol": "AUD/CAD",
    "name": "AUD / CAD",
    "category": "Forex",
    "sample": 1.674,
    "change": 0.27,
    "source": "Mwase / Phoenix",
    "exchange": "GLOBAL"
  },
  {
    "symbol": "AUD/CHF",
    "name": "AUD / CHF",
    "category": "Forex",
    "sample": 1.701,
    "change": -0.36,
    "source": "Mwase / Phoenix",
    "exchange": "GLOBAL"
  },
  {
    "symbol": "AUD/NZD",
    "name": "AUD / NZD",
    "category": "Forex",
    "sample": 1.7280000000000002,
    "change": 0.42,
    "source": "Mwase / Phoenix",
    "exchange": "GLOBAL"
  },
  {
    "symbol": "NZD/CAD",
    "name": "NZD / CAD",
    "category": "Forex",
    "sample": 1.7550000000000001,
    "change": -0.18,
    "source": "Mwase / Phoenix",
    "exchange": "GLOBAL"
  },
  {
    "symbol": "NZD/CHF",
    "name": "NZD / CHF",
    "category": "Forex",
    "sample": 1.782,
    "change": 0.27,
    "source": "Mwase / Phoenix",
    "exchange": "GLOBAL"
  },
  {
    "symbol": "CAD/CHF",
    "name": "CAD / CHF",
    "category": "Forex",
    "sample": 1.8090000000000002,
    "change": -0.36,
    "source": "Mwase / Phoenix",
    "exchange": "GLOBAL"
  },
  {
    "symbol": "USD/ZAR",
    "name": "USD / ZAR",
    "category": "Forex",
    "sample": 18.4,
    "change": 0.42,
    "source": "Mwase / Phoenix",
    "exchange": "GLOBAL"
  },
  {
    "symbol": "USD/MXN",
    "name": "USD / MXN",
    "category": "Forex",
    "sample": 17.5,
    "change": -0.18,
    "source": "Mwase / Phoenix",
    "exchange": "GLOBAL"
  },
  {
    "symbol": "USD/SGD",
    "name": "USD / SGD",
    "category": "Forex",
    "sample": 1.34,
    "change": 0.27,
    "source": "Mwase / Phoenix",
    "exchange": "GLOBAL"
  },
  {
    "symbol": "USD/CNH",
    "name": "USD / CNH",
    "category": "Forex",
    "sample": 7.25,
    "change": -0.36,
    "source": "Mwase / Phoenix",
    "exchange": "GLOBAL"
  },
  {
    "symbol": "XAU/USD",
    "name": "Gold / US Dollar",
    "category": "Metals",
    "sample": 2324.58,
    "change": 1.16,
    "source": "Mwase / Phoenix",
    "exchange": "GLOBAL"
  },
  {
    "symbol": "XAG/USD",
    "name": "Silver / US Dollar",
    "category": "Metals",
    "sample": 29.481,
    "change": 0.74,
    "source": "Mwase / Phoenix",
    "exchange": "GLOBAL"
  },
  {
    "symbol": "XPT/USD",
    "name": "Platinum / US Dollar",
    "category": "Metals",
    "sample": 987.3,
    "change": -0.2,
    "source": "Mwase / Phoenix",
    "exchange": "GLOBAL"
  },
  {
    "symbol": "XPD/USD",
    "name": "Palladium / US Dollar",
    "category": "Metals",
    "sample": 952.7,
    "change": 0.8,
    "source": "Mwase / Phoenix",
    "exchange": "GLOBAL"
  },
  {
    "symbol": "US30",
    "name": "Dow Jones 30",
    "category": "Indices",
    "sample": 39184.2,
    "change": 0.49,
    "source": "Mwase / Phoenix",
    "exchange": "GLOBAL"
  },
  {
    "symbol": "NAS100",
    "name": "Nasdaq 100",
    "category": "Indices",
    "sample": 18462.75,
    "change": 0.49,
    "source": "Mwase / Phoenix",
    "exchange": "GLOBAL"
  },
  {
    "symbol": "SPX500",
    "name": "S&P 500",
    "category": "Indices",
    "sample": 5321.41,
    "change": 0.49,
    "source": "Mwase / Phoenix",
    "exchange": "GLOBAL"
  },
  {
    "symbol": "GER40",
    "name": "DAX 40",
    "category": "Indices",
    "sample": 18483,
    "change": 0.49,
    "source": "Mwase / Phoenix",
    "exchange": "GLOBAL"
  },
  {
    "symbol": "UK100",
    "name": "FTSE 100",
    "category": "Indices",
    "sample": 8275,
    "change": 0.49,
    "source": "Mwase / Phoenix",
    "exchange": "GLOBAL"
  },
  {
    "symbol": "FRA40",
    "name": "CAC 40",
    "category": "Indices",
    "sample": 7618,
    "change": 0.49,
    "source": "Mwase / Phoenix",
    "exchange": "GLOBAL"
  },
  {
    "symbol": "JPN225",
    "name": "Nikkei 225",
    "category": "Indices",
    "sample": 38680,
    "change": 0.49,
    "source": "Mwase / Phoenix",
    "exchange": "GLOBAL"
  },
  {
    "symbol": "HK50",
    "name": "Hang Seng",
    "category": "Indices",
    "sample": 18200,
    "change": 0.49,
    "source": "Mwase / Phoenix",
    "exchange": "GLOBAL"
  },
  {
    "symbol": "AUS200",
    "name": "ASX 200",
    "category": "Indices",
    "sample": 7794,
    "change": 0.49,
    "source": "Mwase / Phoenix",
    "exchange": "GLOBAL"
  },
  {
    "symbol": "SENSEX",
    "name": "BSE Sensex",
    "category": "Indices",
    "sample": 82179.2,
    "change": 0.49,
    "source": "Mwase / Phoenix",
    "exchange": "GLOBAL"
  },
  {
    "symbol": "BTC/USD",
    "name": "Bitcoin",
    "category": "Crypto",
    "sample": 68412.6,
    "change": 1.82,
    "source": "Mwase / Phoenix",
    "exchange": "GLOBAL"
  },
  {
    "symbol": "ETH/USD",
    "name": "Ethereum",
    "category": "Crypto",
    "sample": 3764.92,
    "change": 1.82,
    "source": "Mwase / Phoenix",
    "exchange": "GLOBAL"
  },
  {
    "symbol": "SOL/USD",
    "name": "Solana",
    "category": "Crypto",
    "sample": 148.5,
    "change": 1.82,
    "source": "Mwase / Phoenix",
    "exchange": "GLOBAL"
  },
  {
    "symbol": "XRP/USD",
    "name": "XRP",
    "category": "Crypto",
    "sample": 0.52,
    "change": 1.82,
    "source": "Mwase / Phoenix",
    "exchange": "GLOBAL"
  },
  {
    "symbol": "ADA/USD",
    "name": "Cardano",
    "category": "Crypto",
    "sample": 0.45,
    "change": 1.82,
    "source": "Mwase / Phoenix",
    "exchange": "GLOBAL"
  },
  {
    "symbol": "DOGE/USD",
    "name": "Dogecoin",
    "category": "Crypto",
    "sample": 0.14,
    "change": 1.82,
    "source": "Mwase / Phoenix",
    "exchange": "GLOBAL"
  },
  {
    "symbol": "DOT/USD",
    "name": "Polkadot",
    "category": "Crypto",
    "sample": 6.8,
    "change": 1.82,
    "source": "Mwase / Phoenix",
    "exchange": "GLOBAL"
  },
  {
    "symbol": "LINK/USD",
    "name": "Chainlink",
    "category": "Crypto",
    "sample": 15.7,
    "change": 1.82,
    "source": "Mwase / Phoenix",
    "exchange": "GLOBAL"
  },
  {
    "symbol": "AVAX/USD",
    "name": "Avalanche",
    "category": "Crypto",
    "sample": 34.8,
    "change": 1.82,
    "source": "Mwase / Phoenix",
    "exchange": "GLOBAL"
  },
  {
    "symbol": "LTC/USD",
    "name": "Litecoin",
    "category": "Crypto",
    "sample": 83.5,
    "change": 1.82,
    "source": "Mwase / Phoenix",
    "exchange": "GLOBAL"
  },
  {
    "symbol": "BCH/USD",
    "name": "Bitcoin Cash",
    "category": "Crypto",
    "sample": 430,
    "change": 1.82,
    "source": "Mwase / Phoenix",
    "exchange": "GLOBAL"
  },
  {
    "symbol": "USOIL",
    "name": "WTI Crude Oil",
    "category": "Commodities",
    "sample": 78.36,
    "change": -0.58,
    "source": "Mwase / Phoenix",
    "exchange": "GLOBAL"
  },
  {
    "symbol": "UKOIL",
    "name": "Brent Crude Oil",
    "category": "Commodities",
    "sample": 82.1,
    "change": -0.58,
    "source": "Mwase / Phoenix",
    "exchange": "GLOBAL"
  },
  {
    "symbol": "NATGAS",
    "name": "Natural Gas",
    "category": "Commodities",
    "sample": 2.7,
    "change": -0.58,
    "source": "Mwase / Phoenix",
    "exchange": "GLOBAL"
  },
  {
    "symbol": "WHEAT",
    "name": "Wheat",
    "category": "Commodities",
    "sample": 615,
    "change": -0.58,
    "source": "Mwase / Phoenix",
    "exchange": "GLOBAL"
  },
  {
    "symbol": "CORN",
    "name": "Corn",
    "category": "Commodities",
    "sample": 450,
    "change": -0.58,
    "source": "Mwase / Phoenix",
    "exchange": "GLOBAL"
  },
  {
    "symbol": "COFFEE",
    "name": "Coffee",
    "category": "Commodities",
    "sample": 230,
    "change": -0.58,
    "source": "Mwase / Phoenix",
    "exchange": "GLOBAL"
  },
  {
    "symbol": "SUGAR",
    "name": "Sugar",
    "category": "Commodities",
    "sample": 19.5,
    "change": -0.58,
    "source": "Mwase / Phoenix",
    "exchange": "GLOBAL"
  },
  {
    "symbol": "AAPL",
    "name": "Apple",
    "category": "Stocks",
    "sample": 255.1,
    "change": 0.82,
    "source": "Mwase / Phoenix",
    "exchange": "GLOBAL"
  },
  {
    "symbol": "MSFT",
    "name": "Microsoft",
    "category": "Stocks",
    "sample": 430,
    "change": 0.82,
    "source": "Mwase / Phoenix",
    "exchange": "GLOBAL"
  },
  {
    "symbol": "NVDA",
    "name": "NVIDIA",
    "category": "Stocks",
    "sample": 140,
    "change": 0.82,
    "source": "Mwase / Phoenix",
    "exchange": "GLOBAL"
  },
  {
    "symbol": "AMZN",
    "name": "Amazon",
    "category": "Stocks",
    "sample": 220,
    "change": 0.82,
    "source": "Mwase / Phoenix",
    "exchange": "GLOBAL"
  },
  {
    "symbol": "GOOGL",
    "name": "Alphabet",
    "category": "Stocks",
    "sample": 193,
    "change": 0.82,
    "source": "Mwase / Phoenix",
    "exchange": "GLOBAL"
  },
  {
    "symbol": "META",
    "name": "Meta Platforms",
    "category": "Stocks",
    "sample": 600,
    "change": 0.82,
    "source": "Mwase / Phoenix",
    "exchange": "GLOBAL"
  },
  {
    "symbol": "TSLA",
    "name": "Tesla",
    "category": "Stocks",
    "sample": 420,
    "change": 0.82,
    "source": "Mwase / Phoenix",
    "exchange": "GLOBAL"
  }
];
export function filterInstruments(query:string, category:string) { const q=query.trim().toLowerCase().replaceAll("/","").replaceAll(" ",""); return INSTRUMENTS.filter(i => (category === "all" || category === i.category) && `${i.symbol}${i.name}`.toLowerCase().replaceAll("/","").replaceAll(" ","").includes(q)); }
