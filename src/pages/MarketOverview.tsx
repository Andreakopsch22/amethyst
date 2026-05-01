import React from 'react';

const MarketOverview: React.FC = () => {
  const assets = [
    { pair: 'BTC/USDT', price: '$64,230.50', change: '+2.4%', cap: '$1.2T', trend: 'up' },
    { pair: 'ETH/USDT', price: '$3,450.12', change: '-0.8%', cap: '$415B', trend: 'down' },
    { pair: 'SOL/USDT', price: '$145.80', change: '+5.2%', cap: '$65B', trend: 'up' },
    { pair: 'DOT/USDT', price: '$7.20', change: '+1.1%', cap: '$10B', trend: 'up' },
  ];

  return (
    <div className="max-w-7xl mx-auto grid grid-cols-12 gap-lg">
      <div className="col-span-12 lg:col-span-8 flex flex-col gap-lg">
        <div className="flex items-center justify-between">
          <div className="flex space-x-sm bg-surface-variant p-base rounded-full">
            <button className="px-md py-xs rounded-full bg-white text-primary font-label-caps text-label-caps shadow-sm">SPOT</button>
            <button className="px-md py-xs rounded-full text-on-surface-variant hover:text-primary font-label-caps text-label-caps">FUTURES</button>
            <button className="px-md py-xs rounded-full text-on-surface-variant hover:text-primary font-label-caps text-label-caps">OPTIONS</button>
          </div>
          <div className="flex gap-sm">
            <div className="relative">
              <span className="material-symbols-outlined absolute left-sm top-1/2 -translate-y-1/2 text-slate-400 text-sm">search</span>
              <input
                className="pl-xl pr-md py-xs rounded-full border border-[#A2CBBA] bg-white text-on-surface font-data-mono text-data-mono focus:border-[#6E3E90] focus:ring-0 outline-none w-64"
                placeholder="Search Markets..."
                type="text"
              />
            </div>
            <button className="p-xs rounded border border-outline-variant text-on-surface-variant hover:text-primary">
              <span className="material-symbols-outlined text-sm">filter_list</span>
            </button>
          </div>
        </div>

        <div className="bg-surface rounded border border-[#6E3E90]/10 overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#6E3E90]/10 bg-surface-container-highest/30">
                <th className="py-sm px-md font-label-caps text-label-caps text-primary/50 uppercase tracking-wider">Pair</th>
                <th className="py-sm px-md font-label-caps text-label-caps text-primary/50 uppercase tracking-wider text-right">Price</th>
                <th className="py-sm px-md font-label-caps text-label-caps text-primary/50 uppercase tracking-wider text-right">24h Change</th>
                <th className="py-sm px-md font-label-caps text-label-caps text-primary/50 uppercase tracking-wider text-right">Market Cap</th>
                <th className="py-sm px-md font-label-caps text-label-caps text-primary/50 uppercase tracking-wider text-right">7d Trend</th>
                <th className="py-sm px-md font-label-caps text-label-caps text-primary/50 uppercase tracking-wider text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#6E3E90]/5">
              {assets.map((a, i) => (
                <tr key={i} className={`${i % 2 === 1 ? 'bg-primary/[0.02]' : ''} hover:bg-primary/5 transition-colors h-[40px]`}>
                  <td className="py-xs px-md font-body-md text-body-md font-semibold text-primary">{a.pair}</td>
                  <td className="py-xs px-md font-data-mono text-data-mono text-right">{a.price}</td>
                  <td className={`py-xs px-md font-data-mono text-data-mono text-right ${a.change.startsWith('+') ? 'text-[#355b4d]' : 'text-[#ba1a1a]'}`}>{a.change}</td>
                  <td className="py-xs px-md font-data-mono text-data-mono text-right text-on-surface-variant">{a.cap}</td>
                  <td className="py-xs px-md text-right">
                    <div className={`w-16 h-4 rounded inline-block ${a.trend === 'up' ? 'bg-gradient-to-r from-[#DCE3B3]/20 to-[#DCE3B3]' : 'bg-gradient-to-r from-[#BC7BA4]/20 to-[#BC7BA4]'}`}></div>
                  </td>
                  <td className="py-xs px-md text-center">
                    <button className="text-xs px-sm py-base rounded bg-[#DCE3B3] text-[#2D2631] font-label-caps uppercase mr-1">Buy</button>
                    <button className="text-xs px-sm py-base rounded bg-[#BC7BA4] text-white font-label-caps uppercase">Sell</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="col-span-12 lg:col-span-4 flex flex-col gap-lg">
        <div className="bg-surface rounded border border-[#6E3E90]/10 p-md flex flex-col gap-sm">
          <div className="flex justify-between items-center">
            <h3 className="font-h2 text-h2 text-primary">Portfolio Value</h3>
            <span className="material-symbols-outlined text-outline-variant text-sm">visibility</span>
          </div>
          <div className="font-display text-display text-on-surface">$1,245,098.50</div>
          <div className="flex items-center gap-xs text-sm">
            <span className="text-[#355b4d] font-data-mono flex items-center">
              <span className="material-symbols-outlined text-xs">trending_up</span> +$12,450 (1.01%)
            </span>
            <span className="text-on-surface-variant ml-2 font-body-md text-xs">Today</span>
          </div>
          <div className="mt-sm grid grid-cols-2 gap-sm">
            <div className="bg-surface-container p-sm rounded border border-outline-variant/30">
              <div className="font-label-caps text-label-caps text-on-surface-variant uppercase">Available Cash</div>
              <div className="font-data-mono text-sm text-primary mt-xs">$345,000.00</div>
            </div>
            <div className="bg-surface-container p-sm rounded border border-outline-variant/30">
              <div className="font-label-caps text-label-caps text-on-surface-variant uppercase">Active Margin</div>
              <div className="font-data-mono text-sm text-primary mt-xs">$120,500.00</div>
            </div>
          </div>
        </div>

        <div className="relative bg-surface rounded border border-[#6E3E90]/10 overflow-hidden h-64 flex flex-col justify-end">
          <div
            className="absolute inset-0 bg-cover bg-center opacity-80"
            style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida/ADBb0ugDuGC1gu-1GLZLBujgDnrFjXEx3T0Wsc7WWDfeaWYBTCYo86we_nd9S_WR4ZlLUid7oIONgGwbd2xtw_OjE4-VT3pO2LEUc8mJ9jNJVlkv37TERl28Vc2dMdYd8uAmLmStRmXss4RbB7YJS7Cl6xdOSrFReZ2V6bbkWr_gzng5o4JXvc8qXIN-bmg3pwxkCQcl3ZaT145pzKVsrTYgXFd0woBSnN8o30qEOuZm7axLP1YYXPdqDU2Af1hf7thZRaoFrK8lP4PC')" }}
          ></div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
          <div className="relative z-10 p-md text-white">
            <div className="inline-block px-sm py-xs bg-[#6E3E90]/80 rounded-full font-label-caps text-[10px] uppercase mb-sm backdrop-blur-sm">New Insight</div>
            <h4 className="font-h2 text-body-lg font-bold leading-tight">Mean Reversion Strategy Optimization</h4>
            <p className="font-body-md text-xs mt-xs text-white/80">Analysis of recent volatility spikes in ETH/USDT suggests parameter adjustments.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MarketOverview;
