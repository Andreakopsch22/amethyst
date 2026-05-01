import React from 'react';

const TradingLogs: React.FC = () => {
  const stream = [
    { time: '14:32:01.001', type: 'HEARTBEAT', msg: 'Connection verified to FIX Gateway A. Latency: 12ms.' },
    { time: '14:32:05.412', type: 'ANALYSIS', msg: 'Alpha_Model_v3 triggered. Signal: STRONG_BUY. Asset: ETH/USD. Confidence: 0.89.' },
    { time: '14:32:05.415', type: 'EXECUTION', msg: 'Routing Order #9982. SIDE: BUY. QTY: 15.4. TYPE: LIMIT. LMT_PRICE: 3450.20.', color: 'text-[#DCE3B3]' },
    { time: '14:32:05.450', type: 'GATEWAY', msg: 'Order #9982 Acknowledged by Exchange.' },
    { time: '14:32:06.110', type: 'EXECUTION', msg: 'Order #9982 FILLED. AvgPx: 3450.15. Slippage: -0.05.', color: 'text-secondary-container' },
    { time: '14:33:00.000', type: 'HEARTBEAT', msg: 'Connection verified to FIX Gateway A. Latency: 11ms.' },
    { time: '14:34:12.888', type: 'ANALYSIS', msg: 'Risk_Manager_v1 evaluating portfolio delta. Current Delta: +0.45. Limit: +1.0. OK.' },
    { time: '14:36:44.221', type: 'ANALYSIS', msg: 'Alpha_Model_v2 triggered. Signal: SELL. Asset: BTC/USD. Confidence: 0.72.' },
    { time: '14:36:44.225', type: 'EXECUTION', msg: 'Routing Order #9983. SIDE: SELL. QTY: 0.5. TYPE: MARKET.', color: 'text-[#BC7BA4]' },
    { time: '14:36:44.290', type: 'EXECUTION', msg: 'Order #9983 FILLED. AvgPx: 64200.50.', color: 'text-secondary-container' },
  ];

  const history = [
    { time: '14:36:44', asset: 'BTC/USD', side: 'SELL', pnl: '+$120.50', sideColor: 'text-[#BC7BA4]', pnlColor: 'text-tertiary' },
    { time: '14:32:06', asset: 'ETH/USD', side: 'BUY', pnl: '--', sideColor: 'text-[#DCE3B3]', pnlColor: 'text-outline' },
    { time: '14:15:22', asset: 'SOL/USD', side: 'SELL', pnl: '-$45.20', sideColor: 'text-[#BC7BA4]', pnlColor: 'text-error' },
    { time: '13:45:10', asset: 'ARB/USD', side: 'BUY', pnl: '--', sideColor: 'text-[#DCE3B3]', pnlColor: 'text-outline' },
    { time: '13:10:05', asset: 'BTC/USD', side: 'SELL', pnl: '+$890.00', sideColor: 'text-[#BC7BA4]', pnlColor: 'text-tertiary' },
    { time: '12:30:00', asset: 'ETH/USD', side: 'SELL', pnl: '+$45.80', sideColor: 'text-[#BC7BA4]', pnlColor: 'text-tertiary' },
  ];

  return (
    <div className="flex-1 p-lg grid grid-cols-1 lg:grid-cols-12 gap-lg overflow-y-auto custom-scrollbar">
      <div className="lg:col-span-7 flex flex-col gap-md">
        <div className="flex justify-between items-end border-b border-primary/10 pb-sm">
          <div>
            <h1 className="font-h1 text-h1 text-primary">Algorithmic Stream</h1>
            <p className="font-body-md text-body-md text-on-surface-variant">Real-time execution logs and heartbeat monitor.</p>
          </div>
          <div className="flex items-center gap-sm">
            <span className="flex h-3 w-3 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-tertiary-container opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-tertiary"></span>
            </span>
            <span className="font-label-caps text-label-caps text-tertiary">SYSTEM NOMINAL</span>
          </div>
        </div>

        <div className="flex-1 bg-inverse-surface rounded-lg border border-primary/20 overflow-hidden flex flex-col min-h-[500px]">
          <div className="bg-surface-container-highest px-md py-sm flex gap-sm border-b border-primary/10">
            <div className="w-3 h-3 rounded-full bg-error"></div>
            <div className="w-3 h-3 rounded-full bg-[#DCE3B3]"></div>
            <div className="w-3 h-3 rounded-full bg-[#A2CBBA]"></div>
          </div>
          <div className="flex-1 p-md font-data-mono text-data-mono text-inverse-on-surface overflow-y-auto custom-scrollbar flex flex-col gap-xs">
            {stream.map((log, i) => (
              <div key={i} className={log.color || 'opacity-70'}>
                [{log.time}] [{log.type}] {log.msg}
              </div>
            ))}
            <div className="animate-pulse text-tertiary-fixed">_</div>
          </div>
        </div>
      </div>

      <div className="lg:col-span-5 flex flex-col gap-lg">
        <div className="grid grid-cols-2 gap-md">
          <div className="bg-surface-container rounded-lg border border-primary/10 p-md flex flex-col justify-between hover:border-primary/50 transition-colors">
            <span className="font-label-caps text-label-caps text-primary/70 uppercase">Session P&L</span>
            <div className="mt-sm">
              <span className="font-display text-display text-tertiary">+$4,250.00</span>
            </div>
            <div className="mt-sm flex items-center gap-xs">
              <span className="material-symbols-outlined text-tertiary text-sm">trending_up</span>
              <span className="font-data-mono text-data-mono text-tertiary">+1.24% today</span>
            </div>
          </div>
          <div className="bg-surface-container rounded-lg border border-primary/10 p-md flex flex-col justify-between hover:border-primary/50 transition-colors">
            <span className="font-label-caps text-label-caps text-primary/70 uppercase">Trades (24h)</span>
            <div className="mt-sm flex items-baseline gap-xs">
              <span className="font-display text-display text-primary">142</span>
              <span className="font-body-md text-body-md text-outline">Executions</span>
            </div>
            <div className="mt-sm flex gap-sm font-data-mono text-data-mono">
              <span className="text-tertiary">84 W</span>
              <span className="text-outline-variant">|</span>
              <span className="text-error">58 L</span>
            </div>
          </div>
        </div>

        <div className="bg-surface-container rounded-lg border border-primary/10 flex flex-col flex-1 overflow-hidden">
          <div className="p-md border-b border-primary/10 flex justify-between items-center">
            <span className="font-h2 text-h2 text-primary">Transaction History</span>
            <button className="font-label-caps text-label-caps text-primary border border-primary/20 px-sm py-xs rounded-full hover:bg-primary hover:text-white transition-colors">EXPORT CSV</button>
          </div>
          <div className="overflow-x-auto flex-1 custom-scrollbar">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr>
                  <th className="font-label-caps text-label-caps text-primary/50 p-sm border-b border-primary/10 uppercase">Time</th>
                  <th className="font-label-caps text-label-caps text-primary/50 p-sm border-b border-primary/10 uppercase">Asset</th>
                  <th className="font-label-caps text-label-caps text-primary/50 p-sm border-b border-primary/10 uppercase">Side</th>
                  <th className="font-label-caps text-label-caps text-primary/50 p-sm border-b border-primary/10 uppercase text-right">PNL</th>
                </tr>
              </thead>
              <tbody className="font-data-mono text-data-mono">
                {history.map((h, i) => (
                  <tr key={i} className={`${i % 2 === 1 ? 'bg-primary/[0.02]' : ''} hover:bg-primary/5 transition-colors border-b border-primary/5 h-[32px]`}>
                    <td className="p-sm text-outline">{h.time}</td>
                    <td className="p-sm text-on-surface">{h.asset}</td>
                    <td className={`p-sm ${h.sideColor}`}>{h.side}</td>
                    <td className={`p-sm text-right ${h.pnlColor}`}>{h.pnl}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TradingLogs;
