import { describe,it,expect } from 'vitest';
import {normalizeSymbols,mergeTick} from '@/lib/deriv';
describe('live market analysis',()=>{
 it('shows all instrument entries received from the live provider',()=>{expect(normalizeSymbols([{underlying_symbol:'R_100',underlying_symbol_name:'Volatility 100',market:'synthetic_index'},{symbol:'frxXAUUSD',display_name:'Gold',market:'commodities'},{}])).toHaveLength(2);});
 it('updates the selected candle from the actual tick without inventing volume',()=>{const first=mergeTick([],100,1800000000,60);const next=mergeTick(first,105,1800000001,60);expect(next).toHaveLength(1);expect(next[0]).toMatchObject({o:100,h:105,l:100,c:105,v:0});});
 it('ignores invalid prices rather than fabricating live data',()=>{expect(mergeTick([],NaN,1800000000,60)).toEqual([]);});
});
