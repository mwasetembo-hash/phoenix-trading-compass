import { useEffect, useRef, useState } from 'react';
import { z } from 'zod';
import type { Bar } from './market';

export type LiveSymbol = { symbol: string; name: string; market: string; group: string; open: boolean };
export type LiveTick = { price: number; epoch: number; previous: number };
const symbolSchema = z.object({symbol:z.string().optional(),underlying_symbol:z.string().optional(),display_name:z.string().optional(),underlying_symbol_name:z.string().optional(),market:z.string().optional(),market_display_name:z.string().optional(),submarket_display_name:z.string().optional(),subgroup:z.string().optional(),exchange_is_open:z.union([z.number(),z.boolean()]).optional()});
export function normalizeSymbols(raw: unknown): LiveSymbol[] {
  if (!Array.isArray(raw)) return [];
  return raw.flatMap(value => {const p=symbolSchema.safeParse(value);if(!p.success)return [];const v=p.data;const symbol=v.underlying_symbol??v.symbol;return symbol?[{symbol,name:v.underlying_symbol_name??v.display_name??symbol,market:v.market_display_name??v.market??'Other',group:v.submarket_display_name??v.subgroup??v.market??'Other',open:v.exchange_is_open===undefined||Boolean(v.exchange_is_open)}]:[];});
}
export function mergeTick(bars: Bar[], price: number, epoch: number, seconds: number): Bar[] {
  if (!Number.isFinite(price)||price<=0||!Number.isFinite(epoch))return bars;
  const t=new Date(Math.floor(epoch/seconds)*seconds*1000).toISOString(); const last=bars.at(-1);
  if(last?.t===t)return [...bars.slice(0,-1),{...last,h:Math.max(last.h,price),l:Math.min(last.l,price),c:price}];
  return [...bars,{t,o:price,h:price,l:price,c:price,v:0}].slice(-160);
}
const intervals:Record<string,number>={'1min':60,'5min':300,'15min':900,'30min':1800,'1h':3600,'4h':14400,'1day':86400};
export function useDeriv(selected: string, interval: string, running: boolean) {
 const [symbols,setSymbols]=useState<LiveSymbol[]>([]);const [ticks,setTicks]=useState<Record<string,LiveTick>>({});const [bars,setBars]=useState<Bar[]>([]);const [status,setStatus]=useState('Connecting to Deriv');const [historyNote,setHistoryNote]=useState<string|null>(null); const socket=useRef<WebSocket|null>(null);const wanted=useRef(selected); wanted.current=selected;
 useEffect(()=>{
  if(!running){setStatus('Updates paused');return;}
  setBars([]);
  let disposed=false;let attempts=0;let retry:ReturnType<typeof setTimeout>|undefined;let heartbeat:ReturnType<typeof setInterval>|undefined;
  const connect=()=>{if(disposed)return;setStatus('Connecting to Deriv');const ws=new WebSocket('wss://api.derivws.com/trading/v1/options/ws/public');socket.current=ws;
   ws.onopen=()=>{attempts=0;setStatus('Deriv connected');ws.send(JSON.stringify({active_symbols:'brief'}));ws.send(JSON.stringify({ticks:wanted.current,subscribe:1}));ws.send(JSON.stringify({ticks_history:wanted.current,end:'latest',count:100,style:'candles',granularity:intervals[interval]??900}));heartbeat=setInterval(()=>{if(ws.readyState===WebSocket.OPEN)ws.send(JSON.stringify({ping:1}));},30000);};
   ws.onmessage=e=>{let data;try{data=JSON.parse(String(e.data))}catch{return;}
    if(data.error){const message=String(data.error.message??'Instrument unavailable');if(data.echo_req?.ticks_history)setHistoryNote(`Chart history: ${message}`);else if(data.echo_req?.ticks===wanted.current)setStatus(`Deriv: ${message}`);return;}
    if(data.active_symbols){const rows=normalizeSymbols(data.active_symbols);setSymbols(rows);const subset=rows.filter(x=>x.open);for(const s of subset){if(s.symbol!==wanted.current)ws.send(JSON.stringify({ticks:s.symbol,subscribe:1}));}}
    if(data.tick){const t=data.tick;const symbol=String(t.symbol??t.underlying_symbol??wanted.current);const price=Number(t.quote);const epoch=Number(t.epoch);if(!Number.isFinite(price)||!Number.isFinite(epoch))return;setTicks(prev=>({...prev,[symbol]:{price,epoch,previous:prev[symbol]?.price??price}}));if(symbol===wanted.current){setStatus('Deriv live');setBars(prev=>mergeTick(prev,price,epoch,intervals[interval]??900));}}
    if(Array.isArray(data.candles)){setHistoryNote(null);setBars(data.candles.map((c:{epoch:number;open:number;high:number;low:number;close:number})=>({t:new Date(c.epoch*1000).toISOString(),o:Number(c.open),h:Number(c.high),l:Number(c.low),c:Number(c.close),v:0})));}
   };
   ws.onerror=()=>setStatus('Deriv connection interrupted');ws.onclose=()=>{if(heartbeat)clearInterval(heartbeat);if(!disposed){setStatus('Reconnecting to Deriv');retry=setTimeout(connect,Math.min(30000,1000*2**Math.min(attempts++,5)));}};
  };connect();return()=>{disposed=true;if(retry)clearTimeout(retry);if(heartbeat)clearInterval(heartbeat);socket.current?.close();};
 },[running,selected,interval]);
 return {symbols,ticks,bars,status,historyNote};
}
