import { createFileRoute } from "@tanstack/react-router";
import { Workspace } from "@/components/market/workspace";
import { marketQuery, providerQuery, workspaceSearch } from "@/lib/workspace-data";

export const Route = createFileRoute("/flow")({
  validateSearch: workspaceSearch,
  loaderDeps: ({ search }) => ({ symbol: search.symbol, interval: search.interval, mode: search.mode }),
  loader: async ({ context, deps }) => {
    await Promise.all([context.queryClient.ensureQueryData(providerQuery), context.queryClient.ensureQueryData(marketQuery(deps.symbol, deps.interval, deps.mode))]);
  },
  head: () => ({ meta: [
    { title: "Today's Flow — Phoenix / Pulse" },
    { name: "description", content: "Explore intraday stock paths, sector momentum and ranked setup tiles in Phoenix / Pulse. Clearly labeled illustrative NSE research." },
    { property: "og:title", content: "Today's Flow — Phoenix / Pulse" },
    { property: "og:description", content: "Intraday stock paths and ranked setups in the Phoenix / Pulse research workspace." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: () => <Workspace view="flow" />,
  errorComponent: () => <div className="market-error"><h1>Flow could not load</h1><p>Refresh the page to try again.</p></div>,
  notFoundComponent: () => <div>Flow not found.</div>,
});