import { z } from 'zod';
import { createFileRoute } from '@tanstack/react-router';
import { MobileTerminal } from '@/components/market/mobile-terminal';
import { providerQuery, workspaceSearch } from '@/lib/workspace-data';
export const Route=createFileRoute('/')({
 validateSearch:workspaceSearch.extend({layout:z.string().default('light').catch('light')}),
 loader:({context})=>context.queryClient.ensureQueryData(providerQuery),
 head:()=>({meta:[{title:'Phoenix / Pulse — Follow the Money'},{name:'description',content:'Live Deriv market analysis, global instrument quotes and sector money-flow reference views.'},{property:'og:title',content:'Phoenix / Pulse — Follow the Money'},{property:'og:description',content:'Live market analysis and global instruments in one connected workspace.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]}),
 component:MobileTerminal,
 errorComponent:()=> <div className="market-error"><h1>Market workspace could not load</h1><p>Refresh to reconnect.</p></div>,
 notFoundComponent:()=> <div>Workspace not found.</div>,
});
