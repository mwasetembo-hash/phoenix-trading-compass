import { createFileRoute } from "@tanstack/react-router";
import { Workspace } from "@/components/market/workspace";
import { marketQuery, providerQuery, workspaceSearch } from "@/lib/workspace-data";

export const Route = createFileRoute("/money-flow")({
  validateSearch: workspaceSearch,
  loaderDeps: ({ search }) => ({ symbol: search.symbol, interval: search.interval, mode: search.mode }),
  loader: async ({ context, deps }) => {
    await Promise.all([context.queryClient.ensureQueryData(providerQuery), context.queryClient.ensureQueryData(marketQuery(deps.symbol, deps.interval, deps.mode))]);
  },
  head: () => ({ meta: [
    { title: "NSE Money Flow — Phoenix / Pulse" },
    { name: "description", content: "Follow illustrative market-to-sector-to-stock streams with transparent turnover proxies in Phoenix / Pulse." },
    { property: "og:title", content: "NSE Money Flow — Phoenix / Pulse" },
    { property: "og:description", content: "Explore sector streams and transparent money-flow proxies. Demo research, not measured institutional flow." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: () => <Workspace view="money-flow" />,
  errorComponent: () => <div className="market-error"><h1>Money flow could not load</h1><p>Refresh the page to try again.</p></div>,
  notFoundComponent: () => <div>Money flow not found.</div>,
});