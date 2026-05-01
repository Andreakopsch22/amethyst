import React from 'react';

const Algorithms: React.FC = () => {
  const bots = [
    { name: 'ETH-USDT', type: 'Grid Master', uptime: '14d 08h', win: '68.4%', pnl: '+$4,250.00', status: 'Active' },
    { name: 'BTC-Arb', type: 'Sniper', uptime: '--', win: '52.1%', pnl: '-$120.50', status: 'Paused' },
  ];

  const logs = [
    { time: '10:42:15', asset: 'ETH/USDT', action: 'BUY', size: '2.50', price: '3,105.20', color: 'text-[#355b4d]' },
    { time: '10:38:02', asset: 'SOL/USDC', action: 'SELL', size: '150.00', price: '142.80', color: 'text-[#BC7BA4]' },
    { time: '10:15:44', asset: 'ETH/USDT', action: 'BUY', size: '1.25', price: '3,102.90', color: 'text-[#355b4d]' },
  ];

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <header className="mb-lg">
        <h2 className="font-h1 text-h1 text-on-surface mb-1">Algorithms Management</h2>
        <p className="font-body-md text-body-md text-on-surface-variant">Monitor and deploy automated trading strategies.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-md mb-lg">
        {bots.map((bot, i) => (
          <article key={i} className="bg-surface-container-lowest border border-primary/10 rounded-xl p-md flex flex-col relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div className="flex justify-between items-start mb-md relative z-10">
              <div>
                <h3 className="font-h2 text-h2 text-on-surface">{bot.name}</h3>
                <p className="font-label-caps text-label-caps text-on-surface-variant mt-1">{bot.type}</p>
              </div>
              <span className={`inline-flex items-center px-2 py-1 rounded-full font-label-caps text-[10px] uppercase tracking-wider ${bot.status === 'Active' ? 'bg-[#A2CBBA]/20 text-[#1d4337]' : 'bg-surface-variant text-on-surface-variant'}`}>
                <span className={`w-1.5 h-1.5 rounded-full mr-1.5 ${bot.status === 'Active' ? 'bg-[#1d4337]' : 'bg-outline'}`}></span>
                {bot.status}
              </span>
            </div>
            <div className={`grid grid-cols-2 gap-sm mb-md relative z-10 ${bot.status === 'Paused' ? 'opacity-70' : ''}`}>
              <div>
                <p className="font-label-caps text-label-caps text-outline uppercase">Uptime</p>
                <p className="font-data-mono text-data-mono text-on-surface mt-0.5">{bot.uptime}</p>
              </div>
              <div>
                <p className="font-label-caps text-label-caps text-outline uppercase">Win Rate</p>
                <p className="font-data-mono text-data-mono text-on-surface mt-0.5">{bot.win}</p>
              </div>
            </div>
            <div className="mt-auto pt-sm border-t border-primary/10 relative z-10 flex justify-between items-end">
              <div className={bot.status === 'Paused' ? 'opacity-70' : ''}>
                <p className="font-label-caps text-label-caps text-outline uppercase mb-1">Total P&L</p>
                <p className={`font-data-mono text-data-mono font-bold ${bot.pnl.startsWith('+') ? 'text-[#355b4d]' : 'text-on-surface'}`}>{bot.pnl}</p>
              </div>
              <button className={`w-8 h-8 rounded-full border flex justify-center items-center transition-colors ${bot.status === 'Active' ? 'border-primary text-primary hover:bg-primary/5' : 'border-outline text-outline hover:bg-surface-variant'}`}>
                <span className="material-symbols-outlined text-[18px]">{bot.status === 'Active' ? 'settings' : 'play_arrow'}</span>
              </button>
            </div>
          </article>
        ))}

        <article className="bg-surface-container border border-dashed border-primary/30 rounded-xl p-md flex flex-col justify-center items-center text-center hover:border-primary transition-colors cursor-pointer group min-h-[180px]">
          <div className="w-12 h-12 rounded-full bg-primary/10 flex justify-center items-center mb-sm group-hover:bg-primary/20 transition-colors">
            <span className="material-symbols-outlined text-primary text-[24px]">add</span>
          </div>
          <h3 className="font-h2 text-h2 text-primary">Deploy New Bot</h3>
          <p className="font-body-md text-body-md text-on-surface-variant mt-1 text-sm">Select from pre-built strategies</p>
        </article>
      </div>

      <section className="bg-surface-container-lowest border border-primary/10 rounded-xl overflow-hidden">
        <div className="px-md py-sm border-b border-primary/10 flex justify-between items-center bg-surface/50">
          <h3 className="font-label-caps text-label-caps text-primary uppercase tracking-widest">Execution Logs</h3>
          <button className="text-primary hover:opacity-80 transition-opacity">
            <span className="material-symbols-outlined text-[18px]">filter_list</span>
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-primary/5 bg-surface/30">
                <th className="py-2 px-md font-label-caps text-label-caps text-primary/50 uppercase">Time</th>
                <th className="py-2 px-md font-label-caps text-label-caps text-primary/50 uppercase">Asset</th>
                <th className="py-2 px-md font-label-caps text-label-caps text-primary/50 uppercase">Action</th>
                <th className="py-2 px-md font-label-caps text-label-caps text-primary/50 uppercase text-right">Size</th>
                <th className="py-2 px-md font-label-caps text-label-caps text-primary/50 uppercase text-right">Price</th>
              </tr>
            </thead>
            <tbody className="font-data-mono text-data-mono text-on-surface">
              {logs.map((log, i) => (
                <tr key={i} className={`border-b border-primary/5 hover:bg-primary/2 transition-colors ${i % 2 === 1 ? 'bg-primary/[0.02]' : ''}`}>
                  <td className="py-2 px-md text-outline">{log.time}</td>
                  <td className="py-2 px-md font-bold">{log.asset}</td>
                  <td className="py-2 px-md"><span className={log.color}>{log.action}</span></td>
                  <td className="py-2 px-md text-right">{log.size}</td>
                  <td className="py-2 px-md text-right">{log.price}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};

export default Algorithms;
