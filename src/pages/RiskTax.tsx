import React from 'react';

const RiskTax: React.FC = () => {
  const constraints = [
    { class: 'Equities (US)', lev: '2.0x', slip: '0.05%', status: 'Compliant', color: 'bg-[#6E3E90]' },
    { class: 'Forex (Majors)', lev: '10.0x', slip: '0.02%', status: 'Compliant', color: 'bg-[#A2CBBA]' },
    { class: 'Crypto', lev: '1.0x', slip: '0.20%', status: 'Restricted', color: 'bg-[#BC7BA4]', restricted: true },
  ];

  return (
    <div className="grid grid-cols-12 gap-gutter max-w-7xl mx-auto">
      <div className="col-span-12 lg:col-span-8 flex flex-col gap-gutter">
        <section className="bg-white rounded-default border border-[#6E3E90]/10 p-md flex flex-col gap-md">
          <div className="flex items-center justify-between border-b border-[#6E3E90]/10 pb-sm">
            <h3 className="font-h2 text-h2 text-primary flex items-center gap-sm">
              <span className="material-symbols-outlined">tune</span>
              Global Risk Parameters
            </h3>
            <span className="bg-[#DCE3B3]/20 text-[#355b4d] font-label-caps text-label-caps px-sm py-xs rounded-full uppercase">Active</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-lg pt-sm">
            <div className="flex flex-col gap-sm">
              <div className="flex justify-between items-end">
                <label className="font-body-md text-body-md text-on-surface-variant">Maximum Daily Drawdown</label>
                <span className="font-data-mono text-data-mono text-primary">2.5%</span>
              </div>
              <div className="relative w-full h-2 bg-surface-variant rounded-full mt-sm">
                <div className="absolute top-0 left-0 h-full bg-[#BC7BA4] rounded-full" style={{ width: '25%' }}></div>
                <div className="absolute top-1/2 left-1/4 w-4 h-4 bg-[#6E3E90] rounded-full -translate-y-1/2 -translate-x-1/2 shadow-[0px_2px_4px_rgba(110,62,144,0.2)] cursor-pointer"></div>
              </div>
              <div className="flex justify-between font-data-mono text-[10px] text-outline mt-xs">
                <span>0%</span>
                <span>5%</span>
                <span>10%</span>
              </div>
            </div>
            <div className="flex flex-col gap-sm">
              <div className="flex justify-between items-end">
                <label className="font-body-md text-body-md text-on-surface-variant">Global Stop-Loss (Portfolio)</label>
                <span className="font-data-mono text-data-mono text-primary">-5.0%</span>
              </div>
              <div className="relative w-full h-2 bg-surface-variant rounded-full mt-sm">
                <div className="absolute top-0 left-0 h-full bg-error rounded-full opacity-60" style={{ width: '50%' }}></div>
                <div className="absolute top-1/2 left-1/2 w-4 h-4 bg-[#6E3E90] rounded-full -translate-y-1/2 -translate-x-1/2 shadow-[0px_2px_4px_rgba(110,62,144,0.2)] cursor-pointer"></div>
              </div>
              <div className="flex justify-between font-data-mono text-[10px] text-outline mt-xs">
                <span>0%</span>
                <span>-10%</span>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-white rounded-default border border-[#6E3E90]/10 p-md flex flex-col gap-md">
          <div className="flex items-center justify-between border-b border-[#6E3E90]/10 pb-sm">
            <h3 className="font-h2 text-h2 text-primary flex items-center gap-sm">
              <span className="material-symbols-outlined">rule_folder</span>
              Asset Constraints
            </h3>
            <button className="text-xs font-body-md text-[#6E3E90] hover:underline">Edit Limits</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#6E3E90]/10">
                  <th className="py-sm px-sm font-label-caps text-label-caps text-primary/50 uppercase tracking-wider">Asset Class</th>
                  <th className="py-sm px-sm font-label-caps text-label-caps text-primary/50 uppercase tracking-wider text-right">Max Leverage</th>
                  <th className="py-sm px-sm font-label-caps text-label-caps text-primary/50 uppercase tracking-wider text-right">Slippage Limit</th>
                  <th className="py-sm px-sm font-label-caps text-label-caps text-primary/50 uppercase tracking-wider text-center">Status</th>
                </tr>
              </thead>
              <tbody className="font-data-mono text-data-mono text-on-surface">
                {constraints.map((c, i) => (
                  <tr key={i} className={`h-[32px] ${i % 2 === 1 ? 'bg-primary/[0.02]' : ''} hover:bg-primary/5 transition-colors`}>
                    <td className="px-sm py-xs border-b border-[#6E3E90]/5 flex items-center gap-xs">
                      <span className={`w-2 h-2 rounded-full ${c.color}`}></span> {c.class}
                    </td>
                    <td className={`px-sm py-xs border-b border-[#6E3E90]/5 text-right ${c.restricted ? 'text-[#BC7BA4]' : ''}`}>{c.lev}</td>
                    <td className="px-sm py-xs border-b border-[#6E3E90]/5 text-right">{c.slip}</td>
                    <td className="px-sm py-xs border-b border-[#6E3E90]/5 text-center">
                      <span className={`${c.restricted ? 'bg-error/10 text-error' : 'bg-[#DCE3B3]/20 text-[#355b4d]'} px-2 py-[2px] rounded-full text-[10px] uppercase`}>
                        {c.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="bg-white rounded-default border border-[#6E3E90]/10 p-md flex flex-col gap-md">
          <div className="flex items-center justify-between border-b border-[#6E3E90]/10 pb-sm">
            <h3 className="font-h2 text-h2 text-primary flex items-center gap-sm">
              <span className="material-symbols-outlined">account_balance</span>
              Estimated Tax Liability
            </h3>
            <span className="font-data-mono text-data-mono text-outline">YTD 2024</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-md">
            <div className="col-span-1 md:col-span-1 flex flex-col gap-sm">
              <div className="p-sm bg-surface-variant/30 rounded-default border border-surface-variant">
                <p className="font-label-caps text-label-caps text-on-surface-variant uppercase mb-xs">Short-Term Gains</p>
                <p className="font-data-mono text-[20px] font-bold text-primary">$124,500</p>
              </div>
              <div className="p-sm bg-surface-variant/30 rounded-default border border-surface-variant">
                <p className="font-label-caps text-label-caps text-on-surface-variant uppercase mb-xs">Long-Term Gains</p>
                <p className="font-data-mono text-[20px] font-bold text-primary">$45,200</p>
              </div>
              <div className="p-sm bg-[#A2CBBA]/10 rounded-default border border-[#A2CBBA]/30 mt-sm">
                <p className="font-label-caps text-label-caps text-tertiary-container uppercase mb-xs">Est. Liability</p>
                <p className="font-data-mono text-[24px] font-bold text-tertiary-container">~$48,930</p>
              </div>
            </div>
            <div className="col-span-1 md:col-span-2 relative h-full min-h-[150px] bg-surface-variant/10 rounded-default border border-[#6E3E90]/10 overflow-hidden flex flex-col justify-end p-sm">
              <div className="flex items-end gap-1 h-3/4 w-full opacity-70">
                {[20, 35, 30, 50, 65, 60, 80].map((h, i) => (
                  <div key={i} className={`w-full ${i === 6 ? 'bg-primary' : 'bg-[#A2CBBA]'} rounded-t-sm relative`} style={{ height: `${h}%` }}>
                    {i === 6 && <div className="absolute -top-6 left-1/2 -translate-x-1/2 font-data-mono text-[10px] bg-white px-1 border border-primary/20 rounded shadow-sm">Jul</div>}
                  </div>
                ))}
              </div>
              <div className="absolute inset-0 pointer-events-none">
                <div className="w-full h-px bg-[#6E3E90]/5 absolute top-1/4"></div>
                <div className="w-full h-px bg-[#6E3E90]/5 absolute top-2/4"></div>
                <div className="w-full h-px bg-[#6E3E90]/5 absolute top-3/4"></div>
              </div>
            </div>
          </div>
          <div className="mt-sm flex justify-end">
            <button className="bg-[#DCE3B3] text-[#2D2631] px-md py-sm rounded-full font-body-md text-body-md hover:bg-[#c8d19a] transition-colors flex items-center gap-sm">
              <span className="material-symbols-outlined text-[18px]">agriculture</span>
              Initiate Tax Loss Harvesting
            </button>
          </div>
        </section>
      </div>

      <div className="col-span-12 lg:col-span-4 flex flex-col gap-gutter">
        <aside className="bg-white rounded-default border border-[#6E3E90]/10 flex flex-col h-full max-h-[800px]">
          <div className="p-md border-b border-[#6E3E90]/10 bg-surface/50 rounded-t-default flex justify-between items-center">
            <h3 className="font-h2 text-h2 text-primary flex items-center gap-sm">
              <span className="material-symbols-outlined text-error">warning</span>
              Risk Alerts
            </h3>
            <span className="bg-error/10 text-error font-data-mono text-[11px] px-2 py-1 rounded-full">2 Active</span>
          </div>
          <div className="flex-1 overflow-y-auto p-sm space-y-sm">
            <div className="p-sm border border-[#BC7BA4]/30 bg-[#BC7BA4]/5 rounded-md flex gap-sm items-start">
              <span className="material-symbols-outlined text-[#BC7BA4] text-[20px] mt-xs shrink-0">trending_down</span>
              <div>
                <p className="font-body-md text-body-md font-semibold text-on-surface">Drawdown Warning</p>
                <p className="font-body-md text-[12px] text-on-surface-variant mt-xs">Algorithmic strategy 'Alpha-Q' has reached 80% of its daily drawdown limit.</p>
                <p className="font-data-mono text-[10px] text-outline mt-sm">10:42 AM UTC</p>
              </div>
            </div>
            <div className="p-sm border border-surface-variant bg-surface rounded-md flex gap-sm items-start">
              <span className="material-symbols-outlined text-[#A2CBBA] text-[20px] mt-xs shrink-0">info</span>
              <div>
                <p className="font-body-md text-body-md font-semibold text-on-surface">Slippage Tolerance</p>
                <p className="font-body-md text-[12px] text-on-surface-variant mt-xs">Execution on pair USD/JPY experienced higher than expected slippage (0.015%).</p>
                <p className="font-data-mono text-[10px] text-outline mt-sm">09:15 AM UTC</p>
              </div>
            </div>
            <div className="mt-md rounded-md overflow-hidden border border-[#6E3E90]/10 h-40 relative">
              <img
                alt="Risk Dashboard Analytics Chart"
                className="w-full h-full object-cover grayscale opacity-80 mix-blend-multiply"
                src="https://lh3.googleusercontent.com/aida/ADBb0uim2Q2WTDRHdk1_RPChQFvaFpzosvfE9149NVI-HzbqCzorprAAHcTfItDvXJYhlpbwz5aSEzslyfLDc_fli7V6MNSl9FRuxZ09sp232yhd25PslMR8bU3m_Pxz9tQi406plr-sWaamnYz6lJLxDwLHFs2nRBhwZYY3IqqIgyljPrgox3YNUb8KpaxmbyfRP303n9bpLLM8xg2MXXqw39jk63o9iJr4HCnWswyYwUtCN-URmwMCuV3_UcEVDdnqSRp1LwGCWVs"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-white/80 to-transparent flex items-end p-sm">
                <p className="font-label-caps text-label-caps text-primary uppercase">Volatility Index</p>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default RiskTax;
