import { ClientOnly, Link } from "@tanstack/react-router";
import { lazy, Suspense, useEffect, useState } from "react";
import { ArrowRight, Info, Pause, Play, Waves } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { changeHistogram, DEMO_FLOW, sectorFlows, setupScore, summarizeFlow, type FlowStock } from "@/lib/money-flow";

const Zoom = lazy(() => import("./flow-zoom"));
const pct = (value: number) => `${value >= 0 ? "+" : ""}${value.toFixed(2)}%`;
const cr = (value: number) => `₹${value.toLocaleString("en-IN")} Cr`;
const direction = (value: number) => value >= 0 ? "positive" : "negative";

function Profile({ stock }: { stock: FlowStock }) {
  return <svg className="stock-profile" viewBox="0 0 130 70" role="img" aria-label={`${stock.symbol} illustrative volume profile`}>
    {stock.profile.map((v, i) => <g key={i}><rect x="4" y={i * 4.8} width={v * 0.7} height="3.7" className="profile-buy" /><rect x={4 + v * 0.7} y={i * 4.8} width={v * 0.4} height="3.7" className="profile-sell" /></g>)}
    <path d={`M4 62 ${stock.path.map((v, i) => `L${4 + i * 4.5} ${36 - v * 7}`).join(" ")}`} className="profile-price" />
  </svg>;
}

function Zoomable({ children }: { children: React.ReactNode }) {
  return <ClientOnly fallback={<div className="flow-diagram-static">{children}</div>}><Suspense fallback={<div className="flow-diagram-static">{children}</div>}><Zoom>{children}</Zoom></Suspense></ClientOnly>;
}

export function MoneyFlow({ kind, mode, q, filter, sort, onChange }: {
  kind: "flow" | "money-flow"; mode: string; q: string; filter: string; sort: string;
  onChange: (patch: Partial<{ filter: string; sort: string; q: string }>) => void;
}) {
  const [animated, setAnimated] = useState(false);
  const [method, setMethod] = useState(false);
  const [selected, setSelected] = useState<FlowStock | null>(null);
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    setAnimated(!preference.matches);
    const update = () => setAnimated(!preference.matches);
    preference.addEventListener("change", update);
    return () => preference.removeEventListener("change", update);
  }, []);
  const rows = DEMO_FLOW.filter((s) => (!q || `${s.symbol} ${s.sector}`.toLowerCase().includes(q.toLowerCase())) &&
    (filter === "all" || filter === "bullish" && s.change > 0 || filter === "bearish" && s.change < 0 || s.sector === filter))
    .sort((a, b) => sort === "change" ? b.change - a.change : setupScore(b.flowChecks, b.blockQuality) - setupScore(a.flowChecks, a.blockQuality));
  const summary = summarizeFlow(rows);
  const sectors = sectorFlows(DEMO_FLOW);
  const visibleSectors = sectorFlows(rows);
  const histogram = changeHistogram(rows);
  const diagram = kind === "flow" ? <svg viewBox="0 0 1000 490" className="session-flow-svg" role="img" aria-label={`Intraday paths for ${rows.length} illustrative stocks from 09:15 to 15:30 IST`}>
    <text x="35" y="24" className="flow-svg-caption">SESSION DISTRIBUTION</text>
    {histogram.map((b, i) => <rect key={i} x={38 + i * 24} y={98 - b.count * 9} width="20" height={b.count * 9} className={b.start >= 0 ? "profile-buy" : "profile-sell"} />)}
    <text x="37" y="115">−5%</text><text x="265" y="115">0%</text><text x="485" y="115">+5%</text>
    {[-4, -2, 0, 2].map((v) => <g key={v}><line x1="35" y1={210 - v * 43} x2="670" y2={210 - v * 43} className="flow-grid-line" /><text x="5" y={213 - v * 43}>{v}%</text></g>)}
    {["09:15", "11:00", "13:00", "15:30"].map((t, i) => <g key={t}><line x1={35 + i * 210} y1="130" x2={35 + i * 210} y2="440" className="flow-grid-line" /><text x={25 + i * 210} y="468">{t}</text></g>)}
    {rows.map((s, i) => {
      const endpoint = s.change > 0 ? 155 + i % 10 * 3 : 300 + i % 20 * 3;
      return <g key={s.symbol} className={`flow-path-group ${direction(s.change)}`}><path d={`M${s.path.map((v, j) => `${35 + j * 25.2},${210 - v * 43}`).join(" L")} C720,${210 - s.change * 43} 730,${endpoint} 830,${endpoint}`} className="stock-flow-path"><title>{`${s.symbol}: ${pct(s.change)}`}</title></path><path d={`M${s.path.map((v, j) => `${35 + j * 25.2},${210 - v * 43}`).join(" L")}`} className="flow-particles" style={{ animationDelay: `${-i * 0.23}s` }} /></g>;
    })}
    <rect x="830" y="130" width="150" height="74" rx="12" className="flow-node node-positive" /><text x="848" y="157" className="flow-node-title">BULLISH</text><text x="848" y="185" className="flow-node-number">{summary.bullish} stocks</text>
    <rect x="830" y="280" width="150" height="90" rx="12" className="flow-node node-negative" /><text x="848" y="308" className="flow-node-title">BEARISH</text><text x="848" y="339" className="flow-node-number">{summary.bearish} stocks</text>
    <text x="840" y="425">Open-relative change</text><text x="840" y="444">Illustrative · IST</text>
  </svg> : <svg viewBox="0 0 1000 650" className="sector-flow-svg" role="group" aria-label="NSE market to sector flow diagram">
    <defs><radialGradient id="nse-node-glow"><stop offset="0%" stopColor="var(--primary)" stopOpacity="0.16" /><stop offset="100%" stopColor="var(--primary)" stopOpacity="0.02" /></radialGradient></defs>
    <circle cx="170" cy="300" r="127" fill="url(#nse-node-glow)" /><circle cx="170" cy="300" r="102" className="market-core" />
    <text x="170" y="282" textAnchor="middle" className="market-core-title">NSE</text><text x="170" y="312" textAnchor="middle" className="flow-node-title">MARKET</text><text x="170" y="338" textAnchor="middle">{rows.length} sample stocks</text>
    <text x="170" y="454" textAnchor="middle" className="svg-positive">{summary.bullish} buy-direction proxy</text><text x="170" y="477" textAnchor="middle" className="svg-negative">{summary.bearish} sell-direction proxy</text>
    {visibleSectors.map((s, i) => {
      const y = 35 + i * 38;
      const d = `M272 300 C420 300 490 ${y + 15} 640 ${y + 15}`;
      const activate = () => onChange({ filter: filter === s.name ? "all" : s.name });
      return <g key={s.name} className={direction(s.net)}><path d={d} className="sector-stream" style={{ strokeWidth: Math.min(12, 2 + s.count * 1.2) }} /><path d={d} className="flow-particles" style={{ animationDelay: `${-i * 0.4}s` }} /><g role="button" tabIndex={0} aria-label={`Filter ${s.name} sector`} onClick={activate} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); activate(); } }} className="sector-node-button"><rect x="640" y={y} width="300" height="30" rx="6" className={`flow-node ${s.net >= 0 ? "node-positive" : "node-negative"}`} /><text x="655" y={y + 20} className="flow-node-title">{s.name}</text><text x="920" y={y + 20} textAnchor="end">{s.count} stocks · {pct(s.change)}</text></g></g>;
    })}
    <text x="350" y="625" className="flow-svg-caption">MARKET → SECTORS → STOCKS · SELECT A SECTOR TO EXPLORE</text>
  </svg>;

  return <div className={`money-workspace ${animated ? "flow-playing" : "flow-paused"}`}>
    <div className="flow-page-tabs"><Link to="/flow" search={(prev) => prev} className={kind === "flow" ? "active" : ""}><Waves size={15} /> Today's flow</Link><Link to="/money-flow" search={(prev) => prev} className={kind === "money-flow" ? "active" : ""}>NSE money flow <ArrowRight size={14} /></Link><span className="flow-demo-badge">ILLUSTRATIVE SESSION</span></div>
    <div className="flow-feed-notice"><Info size={16} /><p><b>{mode === "live" ? "Live NSE flow is not connected." : "A sample session, not today's live market."}</b> These 30 stocks demonstrate the views; they are not the complete F&O universe. Licensed intraday NSE coverage and validated volume data are required for live flow. <Link to="/connections">View provider connections</Link></p></div>
    <div className="flow-summary-grid"><section className="panel"><small>TRACKED SAMPLE</small><b>{rows.length}<span> / 30 stocks</span></b><p>Filtered view · 09:15–15:30 IST</p></section><section className="panel"><small>BULLISH / BEARISH</small><b><em className="positive">{summary.bullish}</em><span> / </span><em className="negative">{summary.bearish}</em></b><p>Measured against the sample open</p></section><section className="panel"><small>IN / OUT TURNOVER PROXY</small><b className="flow-money-numbers"><em className="positive">{cr(summary.incoming)}</em><em className="negative">{cr(summary.outgoing)}</em></b><p>Not actual money entering / leaving</p></section><section className="panel"><small>SECTOR NET DIRECTION</small><b><em className="positive">{visibleSectors.filter((s) => s.net > 0).length}</em><span> in / </span><em className="negative">{visibleSectors.filter((s) => s.net < 0).length}</em><span> out</span></b><p>Signed sample turnover, not fund flow</p></section></div>
    <div className="flow-control-row"><div className="filter-tabs">{["all", "bullish", "bearish"].map((f) => <button key={f} aria-pressed={filter === f} className={filter === f ? "active" : ""} onClick={() => onChange({ filter: f })}>{f === "all" ? "All stocks" : f === "bullish" ? "Bullish" : "Bearish"}</button>)}</div><Select value={sectors.some((s) => s.name === filter) ? filter : "all"} onValueChange={(v) => onChange({ filter: v })}><SelectTrigger aria-label="Filter flow sector" className="flow-sector-select"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="all">All sectors</SelectItem>{sectors.map((s) => <SelectItem key={s.name} value={s.name}>{s.name}</SelectItem>)}</SelectContent></Select><button className="outline-button" onClick={() => setMethod(true)}><Info size={13} /> Methodology</button><button className="outline-button" aria-pressed={animated} onClick={() => setAnimated(!animated)}>{animated ? <Pause size={13} /> : <Play size={13} />}{animated ? "Pause motion" : "Play motion"}</button></div>
    {rows.length === 0 ? <div className="panel flow-empty">No sample stocks match your filters. <button className="outline-button" onClick={() => onChange({ q: "", filter: "all" })}>Clear flow filters</button></div> : <>
      <div className="flow-main-grid"><section className="panel flow-diagram-panel"><div className="panel-title"><div><h2>{kind === "flow" ? "Today's flow" : "Follow the money"}</h2><p>{kind === "flow" ? "Each line is one stock's path from the session open" : "NSE market → sectors → stocks · illustrative pressure streams"}</p></div><span className="mini-label">DEMO · IST</span></div><Zoomable>{diagram}</Zoomable><div className="flow-diagram-footer"><span><i className="positive-fill" /> Bullish <i className="negative-fill" /> Bearish</span><span>Animation shows direction, not new ticks</span></div></section><aside className="panel flow-sectors"><div className="panel-title"><div><h2>Sector pulse</h2><p>Sample mean change from open</p></div></div>{sectors.map((s) => <button key={s.name} aria-label={`Show ${s.name} stocks`} aria-pressed={filter === s.name} onClick={() => onChange({ filter: filter === s.name ? "all" : s.name })}><span>{s.name}</span><b className={direction(s.change)}>{pct(s.change)}</b><div><i className={s.change >= 0 ? "positive-fill" : "negative-fill"} style={{ width: `${Math.min(100, Math.abs(s.change) * 25)}%` }} /></div></button>)}</aside></div>
      <section className="panel flow-tiles-panel"><div className="panel-title"><div><h2>Ranked setups</h2><p>Flow checks + illustrative order-block quality · original Robison weighting</p></div><Select value={sort === "change" ? "change" : "score"} onValueChange={(v) => onChange({ sort: v })}><SelectTrigger aria-label="Sort flow stocks" className="sort-select"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="score">Setup score</SelectItem><SelectItem value="change">Price change</SelectItem></SelectContent></Select></div>{[true, false].map((up) => <div className="flow-stock-group" key={String(up)}><h3 className={up ? "positive" : "negative"}>{up ? "Bullish" : "Bearish"} <span>{rows.filter((s) => (s.change > 0) === up).length} stocks</span></h3><div className="flow-stock-grid">{rows.filter((s) => (s.change > 0) === up).map((s, i) => <button key={s.symbol} aria-label={`Inspect ${s.symbol} setup`} className={`flow-stock-tile ${up ? "bullish-tile" : "bearish-tile"}`} onClick={() => setSelected(s)}><div><b>{s.symbol}</b><span>#{i + 1}</span></div><strong className={direction(s.change)}>{pct(s.change)}</strong><Profile stock={s} /><div className="flow-tile-bottom"><span>{s.sector}</span><b>{setupScore(s.flowChecks, s.blockQuality)}<small> /100</small></b></div></button>)}</div></div>)}</section>
    </>}
    <p className="research-note">All paths, volume profiles, quality values and turnover amounts in these views are made-up examples. Price direction is not a measurement of buyer-initiated or seller-initiated volume. No trades, alerts or forecasts are generated.</p>
    <Dialog open={method} onOpenChange={setMethod}><DialogContent><DialogTitle>How to read money flow</DialogTitle><DialogDescription>Robison's original illustration, not Phoenix's proprietary calculations.</DialogDescription><div className="flow-method"><p><b>Paths:</b> percent change from the sample session open. Above zero is bullish; below zero is bearish.</p><p><b>Setup score:</b> 60 × (flow checks / 4) + 40 × (order-block quality / 100), rounded to a whole number. Both inputs are illustrative fixtures; no live order blocks are detected.</p><p><b>Profiles:</b> synthetic volume distribution. Green/red bars are visual examples, not measured bid/ask or buying/selling volume.</p><p><b>Turnover proxy:</b> sum of sample turnover in up stocks versus down stocks. Net is the difference. Sector change is the unweighted mean of its sample stock changes.</p><p><b>Live prerequisites:</b> licensed NSE intraday data, a verified F&O universe, validated volume and a disclosed pressure-classification method. Existing global provider candles do not supply this view.</p></div></DialogContent></Dialog>
    <Dialog open={selected !== null} onOpenChange={(open) => { if (!open) setSelected(null); }}><DialogContent><DialogTitle>{selected?.symbol} · Sample setup</DialogTitle><DialogDescription>Illustrative session and quality inputs. Not a live recommendation.</DialogDescription>{selected && <div className="flow-detail"><strong className={direction(selected.change)}>{pct(selected.change)}</strong><p>{selected.sector} · Session open-relative change</p><Profile stock={selected} /><dl><div><dt>Setup score</dt><dd>{setupScore(selected.flowChecks, selected.blockQuality)} / 100</dd></div><div><dt>Sample flow checks</dt><dd>{selected.flowChecks} / 4</dd></div><div><dt>Sample block quality</dt><dd>{selected.blockQuality} / 100</dd></div><div><dt>Sample turnover</dt><dd>{cr(selected.turnoverCr)}</dd></div></dl></div>}</DialogContent></Dialog>
  </div>;
}