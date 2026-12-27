import { createFileRoute } from "@tanstack/react-router";
import { Workspace } from "@/components/market/workspace";
import { marketQuery, providerQuery, workspaceSearch } from "@/lib/workspace-data";

export const Route = createFileRoute("/signals")({
  validateSearch: workspaceSearch,
  loaderDeps: ({ search }) => ({ symbol: search.symbol, interval: search.interval, mode: search.mode }),
  loader: async ({ context, deps }) => {
    await Promise.all([context.queryClient.ensureQueryData(providerQuery), context.queryClient.ensureQueryData(marketQuery(deps.symbol, deps.interval, deps.mode))]);
  },
  head: () => ({ meta: [
    { title: "Historical Signal Study — Phoenix / Pulse" },
    { name: "description", content: "Historical Signal Study in the Phoenix / Pulse market research workspace. Explore market data with clarity." },
    { property: "og:title", content: "Historical Signal Study — Phoenix / Pulse" },
    { property: "og:description", content: "Explore market data with clarity in the Phoenix / Pulse research workspace." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: () => <Workspace view="signals" />,
  errorComponent: () => <div className="market-error"><h1>Workspace could not load</h1><p>Refresh the page to try again.</p></div>,
  notFoundComponent: () => <div>Workspace not found.</div>,
});
