import React from 'react';

const Dashboard: React.FC = () => {
  const metrics = [
    { title: 'Total Invested', value: '$1.24M', sub: 'Active Capital', icon: 'account_balance' },
    { title: 'Daily Revenue', value: '+$14,290', sub: '+1.15% vs yesterday', icon: 'trending_up', subIcon: 'arrow_upward' },
    { title: 'Total Return', value: '24.52%', sub: 'YTD Performance', icon: 'bar_chart', highlight: true },
  ];

  const logs = [
    { time: '10:42:01', type: 'INFO', msg: 'Arbitrage Engine initialized on pair ETH/USDC. Spreads within tolerance.' },
    { time: '10:42:15', type: 'EXEC', msg: 'Order filled: BUY 14.5 ETH @ 3,421.50 USDC.', color: 'text-[#DCE3B3]' },
    { time: '10:45:33', type: 'DEBUG', msg: 'Latency spike detected on exchange API (45ms). Compensating...' },
    { time: '10:50:11', type: 'WARN', msg: 'Momentum Scalp hitting soft stop-loss limits on SOL/USDT. Monitoring.', color: 'text-[#BC7BA4]' },
    { time: '10:55:00', type: 'INFO', msg: 'Hourly state snapshot saved successfully to distributed ledger.' },
    { time: '10:58:22', type: 'EXEC', msg: 'Order filled: SELL 14.5 ETH @ 3,428.10 USDC. Trade closed. Profit: +95.70 USDC.', color: 'text-[#DCE3B3]' },
  ];

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-8">
        <div>
          <h2 className="font-h2 text-h2 text-primary mb-1">Overview Dashboard</h2>
          <p className="font-body-md text-body-md text-outline">Real-time performance metrics across all active models.</p>
        </div>
        <div className="flex gap-3">
          <button className="bg-[#DCE3B3] text-[#2D2631] px-4 py-2 rounded-full font-body-md text-body-md flex items-center gap-2 hover:opacity-90 transition-opacity">
            <span className="material-symbols-outlined text-[18px]">download</span>
            Export Data
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {metrics.map((m, i) => (
          <div key={i} className="bg-surface p-6 rounded-lg border border-[#6E3E90]/10 hover:border-[#552577] transition-all relative overflow-hidden">
            {m.highlight && <div className="absolute -right-6 -top-6 w-24 h-24 bg-primary/5 rounded-full blur-xl"></div>}
            <div className="relative z-10">
              <div className="flex justify-between items-center mb-4">
                <span className="font-label-caps text-label-caps text-outline uppercase">{m.title}</span>
                <span className={`material-symbols-outlined ${i === 1 ? 'text-[#DCE3B3]' : i === 2 ? 'text-primary' : 'text-outline'}`}>{m.icon}</span>
              </div>
              <div className={`font-display text-display ${m.highlight ? 'text-primary' : 'text-on-surface'}`}>{m.value}</div>
              <div className={`mt-2 font-data-mono text-data-mono flex items-center gap-1 ${i === 1 ? 'text-[#355b4d]' : i === 0 ? 'text-tertiary-container bg-tertiary-fixed inline-block px-2 py-1 rounded-full opacity-80' : 'text-outline'}`}>
                {m.subIcon && <span className="material-symbols-outlined text-[14px]">{m.subIcon}</span>}
                {m.sub}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-surface p-6 rounded-lg border border-[#6E3E90]/10 flex flex-col">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-h2 text-h2 text-on-surface">Daily Revenue Growth</h3>
            <div className="flex gap-2">
              <button className="px-3 py-1 rounded-full bg-primary/10 text-primary font-label-caps text-label-caps">7D</button>
              <button className="px-3 py-1 rounded-full text-outline font-label-caps text-label-caps hover:bg-surface-variant">30D</button>
            </div>
          </div>
          <div className="flex-1 relative min-h-[250px] flex items-end justify-between gap-2 px-2 pb-6 border-b border-primary/10">
            {[40, 55, 20, 70, 85, 60, 95].map((h, i) => (
              <div
                key={i}
                className={`w-full rounded-t-sm ${i === 6 ? 'bg-primary opacity-80' : i === 2 ? 'bg-[#BC7BA4]' : 'bg-[#DCE3B3]'}`}
                style={{ height: `${h}%` }}
              ></div>
            ))}
          </div>
          <div className="flex justify-between px-2 pt-2 text-outline font-data-mono text-[10px]">
            {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(d => <span key={d}>{d}</span>)}
          </div>
        </div>

        <div className="bg-surface p-6 rounded-lg border border-[#6E3E90]/10 flex flex-col">
          <h3 className="font-h2 text-h2 text-on-surface mb-6">Capital Allocation</h3>
          <div className="relative w-48 h-48 mx-auto mb-6 flex items-center justify-center">
            <div className="absolute inset-0 rounded-full border-[16px] border-[#F4F6EE]"></div>
            <div className="absolute inset-0 rounded-full" style={{ background: 'conic-gradient(#552577 0% 45.2%, #BC7BA4 45.2% 68%, #DCE3B3 68% 86.5%, #a6cfbe 86.5% 100%)', clipPath: 'circle(50%)' }}></div>
            <div className="absolute inset-[16px] bg-surface rounded-full"></div>
            <div className="relative z-10 text-center">
              <div className="font-data-mono text-data-mono text-outline">Total Assets</div>
              <div className="font-h2 text-h2 text-on-surface">4</div>
            </div>
          </div>
          <div className="space-y-3 mt-auto">
            {[
              { label: 'Arbitrage Engine', val: '45.2%', color: 'bg-primary' },
              { label: 'Momentum Scalp', val: '22.8%', color: 'bg-[#BC7BA4]' },
              { label: 'Mean Reversion', val: '18.5%', color: 'bg-[#DCE3B3]' },
              { label: 'Liquid Staking', val: '13.5%', color: 'bg-tertiary-fixed-dim' },
            ].map((item, i) => (
              <div key={i} className="flex justify-between items-center text-sm">
                <div className="flex items-center gap-2">
                  <div className={`w-3 h-3 rounded-full ${item.color}`}></div>
                  <span className="font-body-md text-body-md text-on-surface">{item.label}</span>
                </div>
                <span className="font-data-mono text-data-mono text-on-surface">{item.val}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-surface rounded-lg border border-[#6E3E90]/10 overflow-hidden flex flex-col h-64">
        <div className="px-4 py-3 border-b border-primary/10 flex justify-between items-center bg-surface-container-low">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[18px] text-outline">terminal</span>
            <h3 className="font-label-caps text-label-caps text-on-surface uppercase">System Logs</h3>
          </div>
          <div className="flex gap-2">
            <div className="w-2 h-2 rounded-full bg-[#DCE3B3] animate-pulse"></div>
            <span className="font-data-mono text-[10px] text-outline">Live</span>
          </div>
        </div>
        <div className="p-4 flex-1 overflow-y-auto bg-surface-container-lowest font-data-mono text-data-mono text-xs space-y-2">
          {logs.map((log, i) => (
            <div key={i} className="flex gap-4">
              <span className="text-outline w-20">{log.time}</span>
              <span className={log.color || 'text-primary'}>[{log.type}]</span>
              <span className="text-on-surface-variant">{log.msg}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
