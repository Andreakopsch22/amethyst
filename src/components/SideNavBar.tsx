import React from 'react';
import { NavLink } from 'react-router-dom';

const SideNavBar: React.FC = () => {
  const navItems = [
    { name: 'Dashboard', path: '/', icon: 'dashboard' },
    { name: 'Market', path: '/market', icon: 'monitoring' },
    { name: 'Algorithms', path: '/algorithms', icon: 'memory' },
    { name: 'Portfolio', path: '/portfolio', icon: 'account_balance_wallet' },
    { name: 'Trading Logs', path: '/logs', icon: 'list_alt' },
    { name: 'Risk & Tax', path: '/risk', icon: 'gavel' },
  ];

  return (
    <nav className="docked left-0 h-screen w-64 border-r bg-[#F4F6EE] border-[#6E3E90]/10 flat no shadows flex flex-col sticky top-0 z-50">
      <div className="p-lg border-b border-[#6E3E90]/10">
        <h1 className="font-label-caps text-xl font-black text-[#6E3E90]">Amethyst</h1>
        <p className="font-body-md text-sm tracking-tight text-outline">Terminal v1.0</p>
      </div>
      <div className="flex-1 overflow-y-auto py-md">
        <ul className="space-y-base px-sm">
          {navItems.map((item) => (
            <li key={item.path}>
              <NavLink
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center gap-md px-md py-sm rounded-default transition-colors font-body-md text-body-md ${
                    isActive
                      ? 'text-[#6E3E90] font-bold border-r-2 border-[#6E3E90] bg-[#6E3E90]/5'
                      : 'text-slate-500 font-medium hover:bg-[#6E3E90]/10'
                  }`
                }
              >
                <span className="material-symbols-outlined text-[20px]">{item.icon}</span>
                <span>{item.name}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </div>
      <div className="p-lg border-t border-[#6E3E90]/10">
        <button className="w-full bg-[#6E3E90] text-white rounded-full py-sm font-body-md text-body-md hover:bg-primary transition-colors">
          Deploy Bot
        </button>
        <div className="mt-md flex items-center gap-sm">
          <div className="w-8 h-8 rounded-full bg-surface-variant overflow-hidden">
            <img
              alt="User Profile Avatar"
              className="w-full h-full object-cover"
              src="https://lh3.googleusercontent.com/aida/ADBb0ugDuGC1gu-1GLZLBujgDnrFjXEx3T0Wsc7WWDfeaWYBTCYo86we_nd9S_WR4ZlLUid7oIONgGwbd2xtw_OjE4-VT3pO2LEUc8mJ9jNJVlkv37TERl28Vc2dMdYd8uAmLmStRmXss4RbB7YJS7Cl6xdOSrFReZ2V6bbkWr_gzng5o4JXvc8qXIN-bmg3pwxkCQcl3ZaT145pzKVsrTYgXFd0woBSnN8o30qEOuZm7axLP1YYXPdqDU2Af1hf7thZRaoFrK8lP4PC"
            />
          </div>
          <div>
            <p className="font-body-md text-body-md font-semibold text-primary">Admin User</p>
            <p className="font-data-mono text-data-mono text-outline">Risk Level: 4</p>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default SideNavBar;
