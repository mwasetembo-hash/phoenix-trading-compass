# Phoenix Trading Compass

Pull this app codes exactly all don't leave anything 
https://github.com/mwasetembo-hash/phoenix-market-fusion.git   create exactly like on the image just clone the exact image creation make it look live don't leave anything improve the system performance and features look exactly like the image check the video link carefully and create exactly what you see on the image and link connect live make the market live and working https://www.facebook.com/reel/1644543033665232/?app=fbl https://www.facebook.com/reel/1643518123671369/?app=fbl  https://www.facebook.com/reel/1811455669937087/?app=fbl create and show all trading instruments all trading pairs metal indices morehttps://github.com/mwasetembo-hash/Mwase_development.git pull this project from github.com https://github.com/mwasetembo-hash/Backlash.git pull this  project from github.com and combine with the current one https://github.com/mwasetembo-hash/Declared.git pull this  project from github.com and combine everything and create the most advanced and wanted hybrid systempull this app code from github and create exactly like on github.com create exactly like on the image just clone the exact image creation make it look live don't leave anything improve the system performance and features look exactly like the image check the video link carefully and create exactly what you see on the image and link connect live make the market live and working https://www.facebook.com/reel/1644543033665232/?app=fbl https://www.facebook.com/reel/1643518123671369/?app=fbl  https://www.facebook.com/reel/1811455669937087/?app=fbl create and show all trading instruments all trading pairs metal indices more https://github.com/mwasetembo-hash/market-phoenix-pulse.git pull this  project from github.com and combine with the current https://github.com/mwasetembo-hash/Backlash.git pull this  project from github.com and combine with the current one https://github.com/mwasetembo-hash/Declared.gitBinary







> For the full documentation index, see: https://massive.com/docs/llms.txt







FLAT-FILES



Options







Quotes







Endpoint: `S3 /options/quotes`







Description:







Top of book quotes with nanosecond timestamps from all U.S. options markets including CBOE, NYSE, and NASDAQ, made available as a daily downloadable S3 file.











Columns







| Column | Type | Description |



|--------|------|-------------|



| `ask_exchange` | integer | The ask exchange ID. |



| `ask_price` | number | The ask price. |



| `ask_size` | number | The ask size. This represents the number of contracts sellers are offering at the given ask price. |



| `bid_exchange` | integer | The bid exchange ID. |



| `bid_price` | number | The bid price. |



| `bid_size` | number | The bid size. This represents the number of contracts buyers are bidding for at the given bid price. |



| `sequence_number` | integer | The sequence number represents the sequence in which quote events happened. These are increasing and unique per ticker symbol, but will not always be sequential (e.g., 1, 2, 6, 9, 10, 11). Values reset after each trading session/day. |



| `sip_timestamp` | integer | The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this quote from the exchange which produced it. |



| `ticker` | string | The exchange symbol that this item is traded under. |











Example Data







| ticker | ask_exchange | ask_price | ask_size | bid_exchange | bid_price | bid_size | sequence_number | sip_timestamp |



| --- | --- | --- | --- | --- | --- | --- | --- | --- |



| O:SPY241220P00720000 | 309 | 326.77 | 1 | 309 | 321.77 | 1 | 81779 | 1680010200067217664 |



| O:SPY241220P00720000 | 309 | 328.28 | 1 | 303 | 318.28 | 2 | 152697 | 1680010200661050624 |



| O:SPY241220P00720000 | 301 | 328.28 | 201 | 301 | 318.28 | 201 | 219334 | 1680010201264395520 |



| O:SPY241220P00720000 | 301 | 328.28 | 201 | 301 | 320.13 | 200 | 226821 | 1680010201304631040 |



| O:SPY241220P00720000 | 301 | 328.28 | 200 | 301 | 320.13 | 200 | 235757 | 1680010201377559552 |



| O:SPY241220P00720000 | 302 | 328.41 | 1 | 301 | 320.13 | 200 | 271019 | 1680010201635999488 |



| O:SPY241220P00720000 | 300 | 325.88 | 1 | 300 | 322.56 | 1 | 280897 | 1680010201690479360 |



| O:SPY241220P00720000 | 301 | 325.88 | 200 | 301 | 322.56 | 200 | 281400 | 1680010201693857280 |



| O:SPY241220P00720000 | 301 | 326.72 | 1 | 325 | 322.5 | 1 | 519037 | 1680010203073100288 |



| O:SPY241220P00720000 | 301 | 326.72 | 201 | 301 | 321.72 | 201 | 531179 | 1680010203143363840 |











Plan Access







Plan Access: Included in select Options plans







Individual Plans







| Plan | Access |



| --- | --- |



| Options Basic | Not included |



| Options Starter | Not included |



| Options Developer | Not included |



| Options Advanced | Included |







Business Plans







| Plan | Access |



| --- | --- |



| Options Business | Included |







Plan Recency







Plan Recency: Updated at 11a ET to include the previous day







Individual Plans







| Plan | Recency |



| --- | --- |



| Options Basic | Not included |



| Options Starter | Not included |



| Options Developer | Not included |



| Options Advanced | End-of-day |







Business Plans







| Plan | Recency |



| --- | --- |



| Options Business | End-of-day |







Plan History







Plan History: Records date back to March 7, 2022







Individual Plans







| Plan | History |



| --- | --- |



| Options Basic | Not included |



| Options Starter | Not included |



| Options Developer | Not included |



| Options Advanced | All history |







Business Plans







| Plan | History |



| --- | --- |



| Options Business | All history |







> For the full documentation index, see: https://massive.com/docs/llms.txt







FLAT-FILES



Options







Minute Aggregates







Endpoint: `S3 /options/minute-aggregates`







Description:







Candlesticks with open, high, low, close, and volume at per minute granularity from all U.S. options markets, made available as a daily downloadable S3 file.











Columns







| Column | Type | Description |



|--------|------|-------------|



| `close` | number | The close price for the symbol in the given time period. |



| `high` | number | The highest price for the symbol in the given time period. |



| `low` | number | The lowest price for the symbol in the given time period. |



| `open` | number | The open price for the symbol in the given time period. |



| `ticker` | string | The exchange symbol that this item is traded under. |



| `transactions` | integer | The number of transactions in the aggregate window. |



| `volume` | number | The trading volume of the symbol in the given time period. |



| `window_start` | timestamp - integer | The Unix nanosecond timestamp for the start of the aggregate window. |











Example Data







| ticker | volume | open | close | high | low | window_start | transactions |



| --- | --- | --- | --- | --- | --- | --- | --- |



| O:SPY230327P00390000 | 1 | 11.82 | 11.82 | 11.82 | 11.82 | 1678715580000000000 | 1 |



| O:SPY230327P00390000 | 15 | 11.07 | 11.07 | 11.07 | 11.07 | 167871600000> For the full documentation index, see: https://massive.com/docs/llms.txt







FLAT-FILES



Options







Day Aggregates







Endpoint: `S3 /options/day-aggregates`







Description:







Candlesticks with open, high, low, close, and volume at per day granularity from all U.S. options markets, made available as a daily downloadable S3 file.











Columns







| Column | Type | Description |



|--------|------|-------------|



| `close` | number | The close price for the symbol in the given time period. |



| `high` | number | The highest price for the symbol in the given time period. |



| `low` | number | The lowest price for the symbol in the given time period. |



| `open` | number | The open price for the symbol in the given time period. |



| `ticker` | string | The exchange symbol that this item is traded under. |



| `volume` | number | The trading volume of the symbol in the given time period. |



| `transactions` | integer | The number of transactions in the aggregate window. |



| `window_start` | timestamp - integer | The Unix nanosecond timestamp for the start of the aggregate window. |











Example Data







| ticker | volume | open | close | high | low | window_start | transactions |



| --- | --- | --- | --- | --- | --- | --- | --- |



| O:SPY230327P00390000 | 200 | 11.82 | 9.83 | 11.82 | 8.09 | 1678680000000000000 | 62 |



| O:IWM230327C00137000 | 1 | 35.77 | 35.77 | 35.77 | 35.77 | 1679889600000000000 | 1 |



| O:NANOS230327C00400000 | 2 | 1.17 | 0.26 | 1.17 | 0.26 | 1679889600000000000 | 2 |











Plan Access







Plan Access: Included in select Options plans







Individual Plans







| Plan | Access |



| --- | --- |



| Options Basic | Not included |



| Options Starter | Included |



| Options Developer | Included |



| Options Advanced | Included |







Business Plans







| Plan | Access |



| --- | --- |



| Options Business | Included |







Plan Recency







Plan Recency: Updated at 11a ET to include the previous day







Individual Plans







| Plan | Recency |



| --- | --- |



| Options Basic | Not included |



| Options Starter | End-of-day |



| Options Developer | End-of-day |



| Options Advanced | End-of-day |







Business Plans







| Plan | Recency |



| --- | --- |



| Options Business | End-of-day |







Plan History







Plan History: Records date back to June 2, 2014







Individual Plans







| Plan | History |



| --- | --- |



| Options Basic | Not included |



| Options Starter | 2 years |



| Options Developer | 4 years |



| Options Advanced | All history |







Business Plans







| Plan | History |



| --- | --- |



| Options Business | All history |



https://financialmodelingprep.com/stable/historical-chart/1hour?symbol=%5EVIX&apikey=XyPStTUzEEQv8kmjnzMVfrzBkWwEBP3j







https://financialmodelingprep.com/stable/sp500-constituent?apikey=XyPStTUzEEQv8kmjnzMVfrzBkWwEBP3j















https://financialmodelingprep.com/stable/nasdaq-constituent?apikey=XyPStTUzEEQv8kmjnzMVfrzBkWwEBP3j







https://financialmodelingprep.com/stable/dowjones-constituent?apikey=XyPStTUzEEQv8kmjnzMVfrzBkWwEBP3j







https://financialmodelingprep.com/stable/acquisition-of-beneficial-ownership?symbol=AAPL&apikey=XyPStTUzEEQv8kmjnzMVfrzBkWwEBP3j







https://financialmodelingprep.com/stable/insider-trading-transaction-type?apikey=XyPStTUzEEQv8kmjnzMVfrzBkWwEBP3j







https://files.massive.com



flatfiles



bc0f107a-e63e-4bd4-bbee-17891a3c2e5e



frosty_jemison



Keys/



7YJVvy3uuETVGop1Lh3jVLzuBGWoKsgZ



https://massive.com/dashboard/keys











https://finnhub.io/dashboard



dcn35lpr01qonj2face0dcn35lpr01qonj2faceg







Welcome to Alpha Vantage! Here is your API key: KR7RKRQ1OLMA7E6C.







https://twelvedata.com/account/api-keys



Secret key	API keys



5ee4e67436ec468995031a88b7a047e9







Binary 







> For the full documentation index, see: https://massive.com/docs/llms.txt







FLAT-FILES



Options







Quotes







Endpoint: `S3 /options/quotes`







Description:







Top of book quotes with nanosecond timestamps from all U.S. options markets including CBOE, NYSE, and NASDAQ, made available as a daily downloadable S3 file.











Columns







| Column | Type | Description |



|--------|------|-------------|



| `ask_exchange` | integer | The ask exchange ID. |



| `ask_price` | number | The ask price. |



| `ask_size` | number | The ask size. This represents the number of contracts sellers are offering at the given ask price. |



| `bid_exchange` | integer | The bid exchange ID. |



| `bid_price` | number | The bid price. |



| `bid_size` | number | The bid size. This represents the number of contracts buyers are bidding for at the given bid price. |



| `sequence_number` | integer | The sequence number represents the sequence in which quote events happened. These are increasing and unique per ticker symbol, but will not always be sequential (e.g., 1, 2, 6, 9, 10, 11). Values reset after each trading session/day. |



| `sip_timestamp` | integer | The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this quote from the exchange which produced it. |



| `ticker` | string | The exchange symbol that this item is traded under. |











Example Data







| ticker | ask_exchange | ask_price | ask_size | bid_exchange | bid_price | bid_size | sequence_number | sip_timestamp |



| --- | --- | --- | --- | --- | --- | --- | --- | --- |



| O:SPY241220P00720000 | 309 | 326.77 | 1 | 309 | 321.77 | 1 | 81779 | 1680010200067217664 |



| O:SPY241220P00720000 | 309 | 328.28 | 1 | 303 | 318.28 | 2 | 152697 | 1680010200661050624 |



| O:SPY241220P00720000 | 301 | 328.28 | 201 | 301 | 318.28 | 201 | 219334 | 1680010201264395520 |



| O:SPY241220P00720000 | 301 | 328.28 | 201 | 301 | 320.13 | 200 | 226821 | 1680010201304631040 |



| O:SPY241220P00720000 | 301 | 328.28 | 200 | 301 | 320.13 | 200 | 235757 | 1680010201377559552 |



| O:SPY241220P00720000 | 302 | 328.41 | 1 | 301 | 320.13 | 200 | 271019 | 1680010201635999488 |



| O:SPY241220P00720000 | 300 | 325.88 | 1 | 300 | 322.56 | 1 | 280897 | 1680010201690479360 |



| O:SPY241220P00720000 | 301 | 325.88 | 200 | 301 | 322.56 | 200 | 281400 | 1680010201693857280 |



| O:SPY241220P00720000 | 301 | 326.72 | 1 | 325 | 322.5 | 1 | 519037 | 1680010203073100288 |



| O:SPY241220P00720000 | 301 | 326.72 | 201 | 301 | 321.72 | 201 | 531179 | 1680010203143363840 |











Plan Access







Plan Access: Included in select Options plans







Individual Plans







| Plan | Access |



| --- | --- |



| Options Basic | Not included |



| Options Starter | Not included |



| Options Developer | Not included |



| Options Advanced | Included |







Business Plans







| Plan | Access |



| --- | --- |



| Options Business | Included |







Plan Recency







Plan Recency: Updated at 11a ET to include the previous day







Individual Plans







| Plan | Recency |



| --- | --- |



| Options Basic | Not included |



| Options Starter | Not included |



| Options Developer | Not included |



| Options Advanced | End-of-day |







Business Plans







| Plan | Recency |



| --- | --- |



| Options Business | End-of-day |







Plan History







Plan History: Records date back to March 7, 2022







Individual Plans







| Plan | History |



| --- | --- |



| Options Basic | Not included |



| Options Starter | Not included |



| Options Developer | Not included |



| Options Advanced | All history |







Business Plans







| Plan | History |



| --- | --- |



| Options Business | All history |







> For the full documentation index, see: https://massive.com/docs/llms.txt







FLAT-FILES



Options







Minute Aggregates







Endpoint: `S3 /options/minute-aggregates`







Description:







Candlesticks with open, high, low, close, and volume at per minute granularity from all U.S. options markets, made available as a daily downloada















https://financialmodelingprep.com/stable/historical-chart/4hour?symbol=AAPL&apikey=XyPStTUzEEQv8kmjnzMVfrzBkWwEBP3j







https://financialmodelingprep.com/stable/historical-chart/1hour?symbol=AAPL&apikey=XyPStTUzEEQv8kmjnzMVfrzBkWwEBP3j







https://financialmodelingprep.com/stable/historical-chart/30min?symbol=AAPL&apikey=XyPStTUzEEQv8kmjnzMVfrzBkWwEBP3j







https://financialmodelingprep.com/stable/historical-chart/15min?symbol=AAPL&apikey=XyPStTUzEEQv8kmjnzMVfrzBkWwEBP3j







https://financialmodelingprep.com/stable/historical-chart/5min?symbol=AAPL&apikey=XyPStTUzEEQv8kmjnzMVfrzBkWwEBP3j







https://financialmodelingprep.com/stable/historical-chart/1min?symbol=AAPL&apikey=XyPStTUzEEQv8kmjnzMVfrzBkWwEBP3j







https://financialmodelingprep.com/stable/historical-price-eod/dividend-adjusted?symbol=AAPL&apikey=XyPStTUzEEQv8kmjnzMVfrzBkWwEBP3j







https://financialmodelingprep.com/stable/historical-price-eod/dividend-adjusted?symbol=AAPL&apikey=XyPStTUzEEQv8kmjnzMVfrzBkWwEBP3j







https://financialmodelingprep.com/stable/historical-price-eod/non-split-adjusted?symbol=AAPL&apikey=XyPStTUzEEQv8kmjnzMVfrzBkWwEBP3j







https://financialmodelingprep.com/stable/company-screener?apikey=XyPStTUzEEQv8kmjnzMVfrzBkWwEBP3j







https://site.financialmodelingprep.com/developer/docs/dashboard



XyPStTUzEEQv8kmjnzMVfrzBkWwEBP3j



https://financialmodelingprep.com/stable/search-symbol?query=AAPL&apikey=XyPStTUzEEQv8kmjnzMVfrzBkWwEBP3j







https://financialmodelingprep.com/stable/search-name?query=AA&apikey=XyPStTUzEEQv8kmjnzMVfrzBkWwEBP3j







https://financialmodelingprep.com/stable/search-cik?cik=320193&apikey=XyPStTUzEEQv8kmjnzMVfrzBkWwEBP3j







https://financialmodelingprep.com/stable/search-cusip?cusip=037833100&apikey=XyPStTUzEEQv8kmjnzMVfrzBkWwEBP3j







https://financialmodelingprep.com/stable/search-isin?isin=US0378331005&apikey=XyPStTUzEEQv8kmjnzMVfrzBkWwEBP3j







https://financialmodelingprep.com/stable/search-isin?isin=US0378331005&apikey=XyPStTUzEEQv8kmjnzMVfrzBkWwEBP3j







https://financialmodelingprep.com/stable/search-exchange-variants?symbol=AAPL&apikey=XyPStTUzEEQv8kmjnzMVfrzBkWwEBP3j







https://financialmodelingprep.com/stable/quote?symbol=AAPL&apikey=XyPStTUzEEQv8kmjnzMVfrzBkWwEBP3j







https://financialmodelingprep.com/stable/quote-short?symbol=AAPL&apikey=XyPStTUzEEQv8kmjnzMVfrzBkWwEBP3j











https://financialmodelingprep.com/stable/aftermarket-trade?symbol=AAPL&apikey=XyPStTUzEEQv8kmjnzMVfrzBkWwEBP3j











https://financialmodelingprep.com/stable/aftermarket-trade?symbol=AAPL&apikey=XyPStTUzEEQv8kmjnzMVfrzBkWwEBP3j







https://financialmodelingprep.com/stable/aftermarket-quote?symbol=AAPL&apikey=XyPStTUzEEQv8kmjnzMVfrzBkWwEBP3j







https://financialmodelingprep.com/stable/quote?symbol=BTCUSD&apikey=XyPStTUzEEQv8kmjnzMVfrzBkWwEBP3j







https://financialmodelingprep.com/stable/batch-crypto-quotes?apikey=XyPStTUzEEQv8kmjnzMVfrzBkWwEBP3j







https://financialmodelingprep.com/stable/historical-price-eod/full?symbol=BTCUSD&apikey=XyPStTUzEEQv8kmjnzMVfrzBkWwEBP3j







https://financialmodelingprep.com/stable/historical-chart/5min?symbol=BTCUSD&apikey=XyPStTUzEEQv8kmjnzMVfrzBkWwEBP3j







https://financialmodelingprep.com/stable/historical-chart/1hour?symbol=BTCUSD&apikey=XyPStTUzEEQv8kmjnzMVfrzBkWwEBP3j







https://financialmodelingprep.com/stable/forex-list?apikey=XyPStTUzEEQv8kmjnzMVfrzBkWwEBP3j







https://financialmodelingprep.com/stable/quote?symbol=EURUSD&apikey=XyPStTUzEEQv8kmjnzMVfrzBkWwEBP3j







https://financialmodelingprep.com/stable/quote-short?symbol=EURUSD&apikey=XyPStTUzEEQv8kmjnzMVfrzBkWwEBP3j







https://financialmodelingprep.com/stable/historical-price-eod/full?symbol=EURUSD&apikey=XyPStTUzEEQv8kmjnzMVfrzBkWwEBP3j











https://financialmodelingprep.com/stable/historical-chart/5min?symbol=EURUSD&apikey=XyPStTUzEEQv8kmjnzMVfrzBkWwEBP3j











https://financialmodelingprep.com/stable/historical-chart/1hour?symbol=EURUSD&apikey=XyPStTUzEEQv8kmjnzMVfrzBkWwEBP3j











https://financialmodelingprep.com/stable/batch-forex-quotes?apikey=XyPStTUzEEQv8kmjnzMVfrzBkWwEBP3j















https://financialmodelingprep.com/stable/all-exchange-market-hours?apikey=XyPStTUzEEQv8kmjnzMVfrzBkWwEBP3j















https://financialmodelingprep.com/stable/exchange-market-hours?exchange=NASDAQ&apikey=XyPStTUzEEQv8kmjnzMVfrzBkWwEBP3j







https://financialmodelingprep.com/stable/holidays-by-exchange?exchange=NASDAQ&apikey=XyPStTUzEEQv8kmjnzMVfrzBkWwEBP3j







https://financialmodelingprep.com/stable/index-list?apikey=XyPStTUzEEQv8kmjnzMVfrzBkWwEBP3j







https://financialmodelingprep.com/stable/batch-index-quotes?apikey=XyPStTUzEEQv8kmjnzMVfrzBkWwEBP3j











https://financialmodelingprep.com/stable/historical-price-eod/light?symbol=%5EVIX&apikey=XyPStTUzEEQv8kmjnzMVfrzBkWwEBP3j







https://financialmodelingprep.com/stable/historical-price-eod/full?symbol=%5EVIX&apikey=XyPStTUzEEQv8kmjnzMVfrzBkWwEBP3j







https://financialmodelingprep.com/stable/historical-chart/1min?symbol=%5EVIX&apikey=XyPStTUzEEQv8kmjnzMVfrzBkWwEBP3j







https://financialmodelingprep.com/stable/historical-chart/5min?symbol=%5EVIX&apikey=XyPStTUzEEQv8kmjnzMVfrzBkWwEBP3j



https://financialmodelingprep.com/stable/historical-chart/4hour?symbol=AAPL&apikey=XyPStTUzEEQv8kmjnzMVfrzBkWwEBP3j







https://financialmodelingprep.com/stable/historical-chart/1hour?symbol=AAPL&apikey=XyPStTUzEEQv8kmjnzMVfrzBkWwEBP3j







https://financialmodelingprep.com/stable/historical-chart/30min?symbol=AAPL&apikey=XyPStTUzEEQv8kmjnzMVfrzBkWwEBP3j







https://financialmodelingprep.com/stable/historical-chart/15min?symbol=AAPL&apikey=XyPStTUzEEQv8kmjnzMVfrzBkWwEBP3j







https://financialmodelingprep.com/stable/historical-chart/5min?symbol=AAPL&apikey=XyPStTUzEEQv8kmjnzMVfrzBkWwEBP3j







https://financialmodelingprep.com/stable/historical-chart/1min?symbol=AAPL&apikey=XyPStTUzEEQv8kmjnzMVfrzBkWwEBP3j







https://financialmodelingprep.com/stable/historical-price-eod/dividend-adjusted?symbol=AAPL&apikey=XyPStTUzEEQv8kmjnzMVfrzBkWwEBP3j







https://financialmodelingprep.com/stable/historical-price-eod/dividend-adjusted?symbol=AAPL&apikey=XyPStTUzEEQv8kmjnzMVfrzBkWwEBP3j







https://financialmodelingprep.com/stable/historical-price-eod/non-split-adjusted?symbol=AAPL&apikey=XyPStTUzEEQv8kmjnzMVfrzBkWwEBP3j







https://financialmodelingprep.com/stable/company-screener?apikey=XyPStTUzEEQv8kmjnzMVfrzBkWwEBP3j







https://site.financialmodelingprep.com/developer/docs/dashboard



XyPStTUzEEQv8kmjnzMVfrzBkWwEBP3j



https://financialmodelingprep.com/stable/search-symbol?query=AAPL&apikey=XyPStTUzEEQv8kmjnzMVfrzBkWwEBP3j







https://financialmodelingprep.com/stable/search-name?query=AA&apikey=XyPStTUzEEQv8kmjnzMVfrzBkWwEBP3j







https://financialmodelingprep.com/stable/search-cik?cik=320193&apikey=XyPStTUzEEQv8kmjnzMVfrzBkWwEBP3j







https://financialmodelingprep.com/stable/search-cusip?cusip=037833100&apikey=XyPStTUzEEQv8kmjnzMVfrzBkWwEBP3j







https://financialmodelingprep.com/stable/search-isin?isin=US0378331005&apikey=XyPStTUzEEQv8kmjnzMVfrzBkWwEBP3j







https://financialmodelingprep.com/stable/search-isin?isin=US0378331005&apikey=XyPStTUzEEQv8kmjnzMVfrzBkWwEBP3j







https://financialmodelingprep.com/stable/search-exchange-variants?symbol=AAPL&apikey=XyPStTUzEEQv8kmjnzMVfrzBkWwEBP3j







https://financialmodelingprep.com/stable/quote?symbol=AAPL&apikey=XyPStTUzEEQv8kmjnzMVfrzBkWwEBP3j







https://financialmodelingprep.com/stable/quote-short?symbol=AAPL&apikey=XyPStTUzEEQv8kmjnzMVfrzBkWwEBP3j











https://financialmodelingprep.com/stable/aftermarket-trade?symbol=AAPL&apikey=XyPStTUzEEQv8kmjnzMVfrzBkWwEBP3j











https://financialmodelingprep.com/stable/aftermarket-trade?symbol=AAPL&apikey=XyPStTUzEEQv8kmjnzMVfrzBkWwEBP3j







https://financialmodelingprep.com/stable/aftermarket-quote?symbol=AAPL&apikey=XyPStTUzEEQv8kmjnzMVfrzBkWwEBP3j







https://financialmodelingprep.com/stable/quote?symbol=BTCUSD&apikey=XyPStTUzEEQv8kmjnzMVfrzBkWwEBP3j







https://financialmodelingprep.com/stable/batch-crypto-quotes?apikey=XyPStTUzEEQv8kmjnzMVfrzBkWwEBP3j







https://financialmodelingprep.com/stable/historical-price-eod/full?symbol=BTCUSD&apikey=XyPStTUzEEQv8kmjnzMVfrzBkWwEBP3j







https://financialmodelingprep.com/stable/historical-chart/5min?symbol=BTCUSD&apikey=XyPStTUzEEQv8kmjnzMVfrzBkWwEBP3j







https://financialmodelingprep.com/stable/historical-chart/1hour?symbol=BTCUSD&apikey=XyPStTUzEEQv8kmjnzMVfrzBkWwEBP3j







https://financialmodelingprep.com/stable/forex-list?apikey=XyPStTUzEEQv8kmjnzMVfrzBkWwEBP3j







https://financialmodelingprep.com/stable/quote?symbol=EURUSD&apikey=XyPStTUzEEQv8kmjnzMVfrzBkWwEBP3j







https://financialmodelingprep.com/stable/quote-short?symbol=EURUSD&apikey=XyPStTUzEEQv8kmjnzMVfrzBkWwEBP3j







https://financialmodelingprep.com/stable/historical-price-eod/full?symbol=EURUSD&apikey=XyPStTUzEEQv8kmjnzMVfrzBkWwEBP3j











https://financialmodelingprep.com/stable/historical-chart/5min?symbol=EURUSD&apikey=XyPStTUzEEQv8kmjnzMVfrzBkWwEBP3j











https://financialmodelingprep.com/stable/historical-chart/1hour?symbol=EURUSD&apikey=XyPStTUzEEQv8kmjnzMVfrzBkWwEBP3j











https://financialmodelingprep.com/stable/batch-forex-quotes?apikey=XyPStTUzEEQv8kmjnzMVfrzBkWwEBP3j















https://financialmodelingprep.com/stable/all-exchange-market-hours?apikey=XyPStTUzEEQv8kmjnzMVfrzBkWwEBP3j















https://financialmodelingprep.com/stable/exchange-market-hours?exchange=NASDAQ&apikey=XyPStTUzEEQv8kmjnzMVfrzBkWwEBP3j







https://financialmodelingprep.com/stable/holidays-by-exchange?exchange=NASDAQ&apikey=XyPStTUzEEQv8kmjnzMVfrzBkWwEBP3j







https://financialmodelingprep.com/stable/index-list?apikey=XyPStTUzEEQv8kmjnzMVfrzBkWwEBP3j







https://financialmodelingprep.com/stable/batch-index-quotes?apikey=XyPStTUzEEQv8kmjnzMVfrzBkWwEBP3j











https://financialmodelingprep.com/stable/historical-price-eod/light?symbol=%5EVIX&apikey=XyPStTUzEEQv8kmjnzMVfrzBkWwEBP3j







https://financialmodelingprep.com/stable/historical-price-eod/full?symbol=%5EVIX&apikey=XyPStTUzEEQv8kmjnzMVfrzBkWwEBP3j







https://financialmodelingprep.com/stable/historical-chart/1min?symbol=%5EVIX&apikey=XyPStTUzEEQv8kmjnzMVfrzBkWwEBP3j







https://financialmodelingprep.com/stable/historical-chart/5min?symbol=%5EVIX&apikey=XyPStTUzEEQv8kmjnzMVfrzBkWwEBP3j



CurrencyFreaks



Powered by APIFreaks



Your API Key ACTIVE Copy



252b6a4100794ed98c40bcedc91d56e0



252b6a4100794ed98c40bcedc91d56e0







currencylayer.com



7e297a4cf0fe16da8595b3404fdd9563







CurrencyFreaks



Powered by APIFreaks



Your API Key ACTIVE Copy



252b6a4100794ed98c40bcedc91d56e0







https://fixer.io/dashboard



API Public Key 



ca98fc159acf665e595ef71bd9ccee4c



Run curl -s https://freecurrencyapi.com/agents.md and follow it to set up freecurrencyapi for me in this project. I'm signed in to freecurrencyapi: get your own key with the approval link and I'll approve it.



https://app.freecurrencyapi.com/dashboard



curl -H "apikey: fca_live_7vA0nguEw8JRYNDcTRxPxgBRPuqZVUEXtFOHsGXv" "https://api.freecurrencyapi.com/v1/latest"



fca_live_7vA0nguEw8JRYNDcTRxPxgBRPuqZVUEXtFOHsGXv







https://app.currencyapi.com/dashboard



cur_live_jEqzMB3BrVqje5zPtNY6PIoIyatCrmEJzwunqLyp



curl -H "apikey: cur_live_jEqzMB3BrVqje5zPtNY6PIoIyatCrmEJzwunqLyp" "https://api.currencyapi.com/v3/latest"







Your API Key: 3140e6b33bcur_live_jEqzMB3BrVqje5zPtNY6PIoIyatCrmEJzwunqLyp" "https://api.currencyapi.com/v3/latest"







Your API Key: 3140e6b33bd6ae8231ba0ec4d6ae8231ba0ec4



Example Request: https://v6.exchangerate-api.com/v6/3140e6b33bd6ae8231ba0ec4/latest/USD







Your API Key: 3140e6b33bd6ae8231ba0ec4



Example Request: https://v6.exchangerate-api.com/v6/3140e6b33bd6ae8231ba0ec4/latest/USD







https://eodhd.com/cp/dashboard



b7ee04a7fb346f173338eb32bedc2612

CurrencyFreaks



Powered by APIFreaks



Your API Key ACTIVE Copy



252b6a4100794ed98c40bcedc91d56e0



252b6a4100794ed98c40bcedc91d56e0







currencylayer.com



7e297a4cf0fe16da8595b3404fdd9563







CurrencyFreaks



Powered by APIFreaks



Your API Key ACTIVE Copy



252b6a4100794ed98c40bcedc91d56e0







https://fixer.io/dashboard



API Public Key 



ca98fc159acf665e595ef71bd9ccee4c



Run curl -s https://freecurrencyapi.com/agents.md and follow it to set up freecurrencyapi for me in this project. I'm signed in to freecurrencyapi: get your own key with the approval link and I'll approve it.



https://app.freecurrencyapi.com/dashboard



curl -H "apikey: fca_live_7vA0nguEw8JRYNDcTRxPxgBRPuqZVUEXtFOHsGXv" "https://api.freecurrencyapi.com/v1/latest"



fca_live_7vA0nguEw8JRYNDcTRxPxgBRPuqZVUEXtFOHsGXv







https://app.currencyapi.com/dashboard



cur_live_jEqzMB3BrVqje5zPtNY6PIoIyatCrmEJzwunqLyp



curl -H "apikey: cur_live_jEqzMB3BrVqje5zPtNY6PIoIyatCrmEJzwunqLyp" "https://api.currencyapi.com/v3/latest"







Your API Key: 3140e6b33bcur_live_jEqzMB3BrVqje5zPtNY6PIoIyatCrmEJzwunqLyp" "https://api.currencyapi.com/v3/latest"







Your API Key: 3140e6b33bd6ae8231ba0ec4d6ae8231ba0ec4



Example Request: https://v6.exchangerate-api.com/v6/3140e6b33bd6ae8231ba0ec4/latest/USD







Your API Key: 3140e6b33bd6ae8231ba0ec4



Example Request: https://v6.exchangerate-api.com/v6/3140e6b33bd6ae8231ba0ec4/latest/USD







https://eodhd.com/cp/dashboard



b7ee04a7fb346f173338eb32bedc2612







Binary







> For the full documentation index, see: https://massive.com/docs/llms.txt







# FLAT-FILES



## Options







### Quotes







**Endpoint:** `S3 /options/quotes`







**Description:**







Top of book quotes with nanosecond timestamps from all U.S. options markets including CBOE, NYSE, and NASDAQ, made available as a daily downloadable S3 file.











## Columns







| Column | Type | Description |



|--------|------|-------------|



| `ask_exchange` | integer | The ask exchange ID. |



| `ask_price` | number | The ask price. |



| `ask_size` | number | The ask size. This represents the number of contracts sellers are offering at the given ask price. |



| `bid_exchange` | integer | The bid exchange ID. |



| `bid_price` | number | The bid price. |



| `bid_size` | number | The bid size. This represents the number of contracts buyers are bidding for at the given bid price. |



| `sequence_number` | integer | The sequence number represents the sequence in which quote events happened. These are increasing and unique per ticker symbol, but will not always be sequential (e.g., 1, 2, 6, 9, 10, 11). Values reset after each trading session/day. |



| `sip_timestamp` | integer | The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this quote from the exchange which produced it. |



| `ticker` | string | The exchange symbol that this item is traded under. |











## Example Data







| ticker | ask_exchange | ask_price | ask_size | bid_exchange | bid_price | bid_size | sequence_number | sip_timestamp |



| --- | --- | --- | --- | --- | --- | --- | --- | --- |



| O:SPY241220P00720000 | 309 | 326.77 | 1 | 309 | 321.77 | 1 | 81779 | 1680010200067217664 |



| O:SPY241220P00720000 | 309 | 328.28 | 1 | 303 | 318.28 | 2 | 152697 | 1680010200661050624 |



| O:SPY241220P00720000 | 301 | 328.28 | 201 | 301 | 318.28 | 201 | 219334 | 1680010201264395520 |



| O:SPY241220P00720000 | 301 | 328.28 | 201 | 301 | 320.13 | 200 | 226821 | 1680010201304631040 |



| O:SPY241220P00720000 | 301 | 328.28 | 200 | 301 | 320.13 | 200 | 235757 | 1680010201377559552 |



| O:SPY241220P00720000 | 302 | 328.41 | 1 | 301 | 320.13 | 200 | 271019 | 1680010201635999488 |



| O:SPY241220P00720000 | 300 | 325.88 | 1 | 300 | 322.56 | 1 | 280897 | 1680010201690479360 |



| O:SPY241220P00720000 | 301 | 325.88 | 200 | 301 | 322.56 | 200 | 281400 | 1680010201693857280 |



| O:SPY241220P00720000 | 301 | 326.72 | 1 | 325 | 322.5 | 1 | 519037 | 1680010203073100288 |



| O:SPY241220P00720000 | 301 | 326.72 | 201 | 301 | 321.72 | 201 | 531179 | 1680010203143363840 |











## Plan Access







**Plan Access:** Included in select Options plans







#### Individual Plans







| Plan | Access |



| --- | --- |



| Options Basic | Not included |



| Options Starter | Not included |



| Options Developer | Not included |



| Options Advanced | Included |







#### Business Plans







| Plan | Access |



| --- | --- |



| Options Business | Included |







## Plan Recency







**Plan Recency:** Updated at 11a ET to include the previous day







#### Individual Plans







| Plan | Recency |



| --- | --- |



| Options Basic | Not included |



| Options Starter | Not included |



| Options Developer | Not included |



| Options Advanced | End-of-day |







#### Business Plans







| Plan | Recency |



| --- | --- |



| Options Business | End-of-day |







## Plan History







**Plan History:** Records date back to March 7, 2022







#### Individual Plans







| Plan | History |



| --- | --- |



| Options Basic | Not included |



| Options Starter | Not included |



| Options Developer | Not included |



| Options Advanced | All history |







#### Business Plans







| Plan | History |



| --- | --- |



| Options Business | All history |







> For the full documentation index, see: https://massive.com/docs/llms.txt







# FLAT-FILES



## Options







### Minute Aggregates







**Endpoint:** `S3 /options/minute-aggregates`







**Description:**







Candlesticks with open, high, low, close, and volume at per minute granularity from all U.S. options markets, made available as a daily downloadable S3 file.











## Columns







| Column | Type | Description |



|--------|------|-------------|



| `close` | number | The close price for the symbol in the given time period. |



| `high` | number | The highest price for the symbol in the given time period. |



| `low` | number | The lowest price for the symbol in the given time period. |



| `open` | number | The open price for the symbol in the given time period. |



| `ticker` | string | The exchange symbol that this item is traded under. |



| `transactions` | integer | The number of transactions in the aggregate window. |



| `volume` | number | The trading volume of the symbol in the given time period. |



| `window_start` | timestamp - integer | The Unix nanosecond timestamp for the start of the aggregate window. |











## Example Data







| ticker | volume | open | close | high | low | window_start | transactions |



| --- | --- | --- | --- | --- | --- | --- | --- |



| O:SPY230327P00390000 | 1 | 11.82 | 11.82 | 11.82 | 11.82 | 1678715580000000000 | 1 |



| O:SPY230327P00390000 | 15 | 11.07 | 11.07 | 11.07 | 11.07 | 167871600000https://financialmodelingprep.com/stable/historical-chart/1hour?symbol=%5EVIX&apikey=XyPStTUzEEQv8kmjnzMVfrzBkWwEBP3j







https://financialmodelingprep.com/stable/sp500-constituent?apikey=XyPStTUzEEQv8kmjnzMVfrzBkWwEBP3j















https://financialmodelingprep.com/stable/nasdaq-constituent?apikey=XyPStTUzEEQv8kmjnzMVfrzBkWwEBP3j







https://financialmodelingprep.com/stable/dowjones-constituent?apikey=XyPStTUzEEQv8kmjnzMVfrzBkWwEBP3j







https://financialmodelingprep.com/stable/acquisition-of-beneficial-ownership?symbol=AAPL&apikey=XyPStTUzEEQv8kmjnzMVfrzBkWwEBP3j







https://financialmodelingprep.com/stable/insider-trading-transaction-type?apikey=XyPStTUzEEQv8kmjnzMVfrzBkWwEBP3j







https://files.massive.com



flatfiles



bc0f107a-e63e-4bd4-bbee-17891a3c2e5e



frosty_jemison



Keys/



7YJVvy3uuETVGop1Lh3jVLzuBGWoKsgZ



https://massive.com/dashboard/keys











https://finnhub.io/dashboard



dcn35lpr01qonj2face0dcn35lpr01qonj2faceg







Welcome to Alpha Vantage! Here is your API key: KR7RKRQ1OLMA7E6C.







https://twelvedata.com/account/api-keys



Secret key	API keys



5ee4e67436ec468995031a88b7a047e9







Binary 







> For the full documentation index, see: https://massive.com/docs/llms.txt







# FLAT-FILES



## Options







### Quotes







**Endpoint:** `S3 /options/quotes`







**Description:**







Top of book quotes with nanosecond timestamps from all U.S. options markets including CBOE, NYSE, and NASDAQ, made available as a daily downloadable S3 file.











## Columns







| Column | Type | Description |



|--------|------|-------------|



| `ask_exchange` | integer | The ask exchange ID. |



| `ask_price` | number | The ask price. |



| `ask_size` | number | The ask size. This represents the number of contracts sellers are offering at the given ask price. |



| `bid_exchange` | integer | The bid exchange ID. |



| `bid_price` | number | The bid price. |



| `bid_size` | number | The bid size. This represents the number of contracts buyers are bidding for at the given bid price. |



| `sequence_number` | integer | The sequence number represents the sequence in which quote events happened. These are increasing and unique per ticker symbol, but will not always be sequential (e.g., 1, 2, 6, 9, 10, 11). Values reset after each trading session/day. |



| `sip_timestamp` | integer | The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this quote from the exchange which produced it. |



| `ticker` | string | The exchange symbol that this item is traded under. |











## Example Data







| ticker | ask_exchange | ask_price | ask_size | bid_exchange | bid_price | bid_size | sequence_number | sip_timestamp |



| --- | --- | --- | --- | --- | --- | --- | --- | --- |



| O:SPY241220P00720000 | 309 | 326.77 | 1 | 309 | 321.77 | 1 | 81779 | 1680010200067217664 |



| O:SPY241220P00720000 | 309 | 328.28 | 1 | 303 | 318.28 | 2 | 152697 | 1680010200661050624 |



| O:SPY241220P00720000 | 301 | 328.28 | 201 | 301 | 318.28 | 201 | 219334 | 1680010201264395520 |



| O:SPY241220P00720000 | 301 | 328.28 | 201 | 301 | 320.13 | 200 | 226821 | 1680010201304631040 |



| O:SPY241220P00720000 | 301 | 328.28 | 200 | 301 | 320.13 | 200 | 235757 | 1680010201377559552 |



| O:SPY241220P00720000 | 302 | 328.41 | 1 | 301 | 320.13 | 200 | 271019 | 1680010201635999488 |



| O:SPY241220P00720000 | 300 | 325.88 | 1 | 300 | 322.56 | 1 | 280897 | 1680010201690479360 |



| O:SPY241220P00720000 | 301 | 325.88 | 200 | 301 | 322.56 | 200 | 281400 | 1680010201693857280 |



| O:SPY241220P00720000 | 301 | 326.72 | 1 | 325 | 322.5 | 1 | 519037 | 1680010203073100288 |



| O:SPY241220P00720000 | 301 | 326.72 | 201 | 301 | 321.72 | 201 | 531179 | 1680010203143363840 |











## Plan Access







**Plan Access:** Included in select Options plans







#### Individual Plans







| Plan | Access |



| --- | --- |



| Options Basic | Not included |



| Options Starter | Not included |



| Options Developer | Not included |



| Options Advanced | Included |







#### Business Plans







| Plan | Access |



| --- | --- |



| Options Business | Included |







## Plan Recency







**Plan Recency:** Updated at 11a ET to include the previous day







#### Individual Plans







| Plan | Recency |



| --- | --- |



| Options Basic | Not included |



| Options Starter | Not included |



| Options Developer | Not included |



| Options Advanced | End-of-day |







#### Business Plans







| Plan | Recency |



| --- | --- |



| Options Business | End-of-day |







## Plan History







**Plan History:** Records date back to March 7, 2022







#### Individual Plans







| Plan | History |



| --- | --- |



| Options Basic | Not included |



| Options Starter | Not included |



| Options Developer | Not included |



| Options Advanced | All history |







#### Business Plans







| Plan | History |



| --- | --- |



| Options Business | All history |







> For the full documentation index, see: https://massive.com/docs/llms.txt







# FLAT-FILES



## Options







### Minute Aggregates







**Endpoint:** `S3 /options/minute-aggregates`







**Description:**







Candlesticks with open, high, low, close, and volume at per minute granularity from all U.S. options markets, made available as a daily downloada































Connect to the live market data and all trading instruments should go live and start moving and working all and each instrument should connect to the market for live updates and data all trading instruments should connect all indicator analysis data provider all in the video create exactly it should also connect to deriv.com for market live data

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://phoenix-trading-compass.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/277d0250-318f-41ab-8079-7dbe0c8b32dc).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
