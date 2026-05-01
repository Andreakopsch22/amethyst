import React from 'react';

const Portfolio: React.FC = () => {
  const stats = [
    { label: 'Total Equity', value: '$1,280,000', change: '+2.4% (24h)', icon: 'account_balance' },
    { label: 'Unrealized P/L', value: '+$84,120', sub: 'Open Positions Only', icon: 'trending_up', positive: true },
    { label: 'Sharpe Ratio', value: '2.84', sub: 'Risk-Adjusted Return', icon: 'show_chart' },
    { label: 'Volatility (Ann.)', value: '1.2%', sub: 'Historical 30D', icon: 'vibration' },
  ];

  const assets = [
    { ticker: 'AAPL', holdings: '2,500', buy: '$150.25', current: '$175.40', pnl: '+$62,875.00', icon: 'A' },
    { ticker: 'MSFT', holdings: '1,200', buy: '$310.50', current: '$335.20', pnl: '+$29,640.00', icon: 'M' },
    { ticker: 'NVDA', holdings: '500', buy: '$450.00', current: '$430.15', pnl: '-$9,925.00', icon: 'N', error: true },
    { ticker: 'TSLA', holdings: '800', buy: '$210.30', current: '$212.20', pnl: '+$1,520.00', icon: 'T' },
  ];

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 gap-4">
        <div>
          <h1 className="font-h1 text-h1 text-on-surface mb-1">Portfolio Performance</h1>
          <p className="font-body-md text-body-md text-outline">Real-time aggregate view of deployed capital and alpha generation.</p>
        </div>
        <div className="flex gap-3">
          <button className="bg-[#F4F6EE] border border-[#6E3E90]/20 text-[#6E3E90] font-label-caps text-label-caps uppercase py-2 px-4 rounded-full flex items-center gap-2 hover:bg-[#6E3E90]/5 transition-colors">
            <span className="material-symbols-outlined text-[16px]">download</span>
            Export Data
          </button>
          <button className="bg-[#F4F6EE] border border-[#6E3E90]/20 text-[#6E3E90] font-label-caps text-label-caps uppercase py-2 px-4 rounded-full flex items-center gap-2 hover:bg-[#6E3E90]/5 transition-colors">
            <span className="material-symbols-outlined text-[16px]">tune</span>
            Filters
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {stats.map((s, i) => (
          <div key={i} className="bg-surface-container-lowest border border-[#6E3E90]/10 rounded-xl p-md flex flex-col justify-between hover:border-[#6E3E90]/30 transition-colors">
            <div className="flex justify-between items-start mb-4">
              <span className="font-label-caps text-label-caps text-outline uppercase tracking-wider">{s.label}</span>
              <span className="material-symbols-outlined text-outline/50 text-[20px]">{s.icon}</span>
            </div>
            <div>
              <div className={`font-display text-display ${s.positive ? 'text-[#355b4d]' : 'text-primary-container'}`}>{s.value}</div>
              <div className={`font-data-mono text-data-mono mt-1 flex items-center gap-1 ${s.positive ? 'text-outline' : s.change ? 'text-[#355b4d]' : 'text-outline'}`}>
                {s.change && <span className="material-symbols-outlined text-[14px]">arrow_upward</span>}
                {s.change || s.sub}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <div className="lg:col-span-2 bg-surface-container-lowest border border-[#6E3E90]/10 rounded-xl flex flex-col h-[400px]">
          <div className="p-md border-b border-[#6E3E90]/10 flex justify-between items-center bg-surface-container-low/50 rounded-t-xl">
            <h2 className="font-h2 text-h2 text-primary-container">ROI vs Benchmark</h2>
            <div className="flex gap-2">
              <button className="font-label-caps text-label-caps px-3 py-1 rounded bg-[#6E3E90]/10 text-primary-container">1W</button>
              <button className="font-label-caps text-label-caps px-3 py-1 rounded text-outline hover:bg-[#6E3E90]/5">1M</button>
              <button className="font-label-caps text-label-caps px-3 py-1 rounded text-outline hover:bg-[#6E3E90]/5">YTD</button>
              <button className="font-label-caps text-label-caps px-3 py-1 rounded text-outline hover:bg-[#6E3E90]/5">ALL</button>
            </div>
          </div>
          <div className="flex-1 p-md relative overflow-hidden flex items-end">
            <div className="absolute inset-0 bg-[linear-gradient(rgba(110,62,144,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(110,62,144,0.03)_1px,transparent_1px)] bg-[size:20px_20px]"></div>
            <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none" viewBox="0 0 100 100">
              <path d="M0,80 Q20,75 40,70 T80,60 T100,55" fill="none" opacity="0.6" stroke="#7d7480" strokeDasharray="2,2" strokeWidth="0.5"></path>
              <path d="M0,80 C10,70 20,60 30,50 S50,45 60,30 S80,20 100,10" fill="none" stroke="#6e3e90" strokeWidth="2"></path>
              <path d="M0,80 C10,70 20,60 30,50 S50,45 60,30 S80,20 100,10 L100,100 L0,100 Z" fill="url(#alphaGrad)" opacity="0.1"></path>
              <defs>
                <linearGradient id="alphaGrad" x1="0%" x2="0%" y1="0%" y2="100%">
                  <stop offset="0%" stopColor="#6e3e90"></stop>
                  <stop offset="100%" stopColor="transparent"></stop>
                </linearGradient>
              </defs>
            </svg>
            <div className="absolute top-4 left-4 bg-surface-container-lowest/80 backdrop-blur border border-[#6E3E90]/10 p-3 rounded shadow-sm z-10 flex flex-col gap-2">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-[#6e3e90]"></div>
                <span className="font-data-mono text-data-mono text-primary-container">Amethyst Alpha (+34.2%)</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-0.5 bg-outline"></div>
                <span className="font-data-mono text-data-mono text-outline">S&P 500 Index (+12.8%)</span>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-surface-container-lowest border border-[#6E3E90]/10 rounded-xl flex flex-col h-[400px]">
          <div className="p-md border-b border-[#6E3E90]/10 bg-surface-container-low/50 rounded-t-xl">
            <h2 className="font-h2 text-h2 text-primary-container">Capital Allocation</h2>
          </div>
          <div className="flex-1 p-md flex flex-col justify-center gap-6">
            <div className="relative w-40 h-40 mx-auto rounded-full border-[16px] border-[#6e3e90] flex items-center justify-center before:content-[''] before:absolute before:inset-[-16px] before:rounded-full before:border-[16px] before:border-[#DCE3B3] before:clip-path-[polygon(50%_50%,100%_0,100%_100%)] after:content-[''] after:absolute after:inset-[-16px] after:rounded-full after:border-[16px] after:border-[#a6cfbe] after:clip-path-[polygon(50%_50%,0_100%,100%_100%)]">
              <div className="font-display text-[20px] text-primary-container font-bold z-10 bg-surface-container-lowest w-24 h-24 rounded-full flex items-center justify-center absolute shadow-[inset_0_2px_10px_rgba(110,62,144,0.05)]">
                100%
              </div>
            </div>
            <div className="space-y-3 px-2">
              {[
                { label: 'Equities (HFT)', val: '65%', color: 'bg-[#6e3e90]' },
                { label: 'Options', val: '20%', color: 'bg-[#DCE3B3]' },
                { label: 'Cash/Equiv', val: '15%', color: 'bg-[#a6cfbe]' },
              ].map((item, i) => (
                <div key={i} className="flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <div className={`w-2 h-2 rounded ${item.color}`}></div>
                    <span className="font-data-mono text-data-mono text-on-surface">{item.label}</span>
                  </div>
                  <span className="font-data-mono text-data-mono font-bold text-primary-container">{item.val}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="bg-surface-container-lowest border border-[#6E3E90]/10 rounded-xl overflow-hidden mb-8">
        <div className="p-md border-b border-[#6E3E90]/10 bg-surface-container-low/50 flex justify-between items-center">
          <h2 className="font-h2 text-h2 text-primary-container">Individual Asset Analysis</h2>
          <div className="relative">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline/50 text-[18px]">search</span>
            <input
              className="pl-9 pr-4 py-1.5 text-sm font-data-mono border-[#A2CBBA] focus:border-[#6E3E90] focus:ring-0 rounded-[16px] w-48 text-on-surface bg-white placeholder-outline/50 transition-colors"
              placeholder="Filter ticker..."
              type="text"
            />
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-surface-container-lowest border-b border-[#6E3E90]/10">
                <th className="py-3 px-4 font-label-caps text-label-caps text-[#6E3E90]/50 uppercase tracking-wider">Asset/Ticker</th>
                <th className="py-3 px-4 font-label-caps text-label-caps text-[#6E3E90]/50 uppercase tracking-wider">Holdings</th>
                <th className="py-3 px-4 font-label-caps text-label-caps text-[#6E3E90]/50 uppercase tracking-wider">Avg Buy Price</th>
                <th className="py-3 px-4 font-label-caps text-label-caps text-[#6E3E90]/50 uppercase tracking-wider">Current Price</th>
                <th className="py-3 px-4 font-label-caps text-label-caps text-[#6E3E90]/50 uppercase tracking-wider">Unrealized P/L</th>
                <th className="py-3 px-4 font-label-caps text-label-caps text-[#6E3E90]/50 uppercase tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="font-data-mono text-data-mono">
              {assets.map((a, i) => (
                <tr key={i} className={`border-b border-[#6E3E90]/5 ${i % 2 === 1 ? 'bg-[#6E3E90]/[0.01]' : ''} hover:bg-[#6E3E90]/[0.02] transition-colors h-[40px]`}>
                  <td className="py-2 px-4 flex items-center gap-2">
                    <div className="w-6 h-6 rounded bg-[#6E3E90]/10 flex items-center justify-center text-primary-container text-xs font-bold">{a.icon}</div>
                    <span className="text-primary-container font-bold">{a.ticker}</span>
                  </td>
                  <td className="py-2 px-4 text-on-surface">{a.holdings}</td>
                  <td className="py-2 px-4 text-outline">{a.buy}</td>
                  <td className="py-2 px-4 text-on-surface">{a.current}</td>
                  <td className={`py-2 px-4 font-bold ${a.error ? 'text-error' : 'text-[#355b4d]'}`}>{a.pnl}</td>
                  <td className="py-2 px-4 text-right">
                    <button className="bg-[#DCE3B3] text-[#2D2631] font-label-caps text-label-caps px-3 py-1 rounded-full uppercase hover:opacity-90">Trade</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Portfolio;
