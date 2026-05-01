import React from 'react';
import { Outlet } from 'react-router-dom';
import SideNavBar from './SideNavBar';

const MainLayout: React.FC = () => {
  return (
    <div className="font-body-md text-on-surface flex h-screen overflow-hidden antialiased bg-[#F4F6EE]">
      <SideNavBar />
      <div className="flex-1 flex flex-col h-screen overflow-hidden">
        <header className="h-14 border-b border-[#6E3E90]/10 flex items-center justify-between px-lg bg-[#F4F6EE] shrink-0">
          <h2 className="font-h1 text-h1 text-primary">Amethyst Terminal</h2>
          <div className="flex gap-md items-center">
            <button className="text-outline hover:text-primary transition-colors">
              <span className="material-symbols-outlined">notifications</span>
            </button>
            <button className="text-outline hover:text-primary transition-colors">
              <span className="material-symbols-outlined">settings</span>
            </button>
            <button className="bg-[#6E3E90] text-white px-md py-xs rounded-full font-body-md text-body-md hover:bg-primary transition-colors">
              Execute Trade
            </button>
          </div>
        </header>
        <main className="flex-1 overflow-y-auto p-gutter bg-[#F4F6EE]">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default MainLayout;
