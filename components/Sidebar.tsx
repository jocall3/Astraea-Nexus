
import React, { useContext } from 'react';
import { View } from '../types';
import { DataContext } from '../DataContext';

interface SidebarProps {
  activeView: View;
  onViewChange: (view: View) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeView, onViewChange }) => {
  const context = useContext(DataContext);
  if (!context) return null;

  const menuItems = [
    { view: View.Dashboard, icon: '🏠', label: 'Overview' },
    { view: View.PersonalFinance, icon: '💰', label: 'Personal' },
    { view: View.CorporateFinance, icon: '🏢', label: 'Corporate' },
    { view: View.Web3Hub, icon: '⛓️', label: 'Web3' },
    { view: View.Marketplace, icon: '🛒', label: 'Marketplace' },
    { view: View.AIAssistant, icon: '✨', label: 'Nexus AI' },
  ];

  return (
    <aside className="w-20 md:w-64 glass border-r border-white/5 flex flex-col h-full transition-all duration-300">
      <div className="p-6 flex items-center space-x-3">
        <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center neon-glow">
          <span className="text-xl font-bold">A</span>
        </div>
        <h1 className="hidden md:block text-xl font-bold tracking-tight">Astraea</h1>
      </div>

      <nav className="flex-1 px-3 space-y-1">
        {menuItems.map((item) => (
          <button
            key={item.view}
            onClick={() => onViewChange(item.view)}
            className={`w-full flex items-center p-3 rounded-xl transition-all duration-200 group ${
              activeView === item.view 
                ? 'bg-indigo-600/20 text-indigo-400 border border-indigo-500/30' 
                : 'text-slate-400 hover:bg-white/5 hover:text-white'
            }`}
          >
            <span className="text-xl md:mr-3">{item.icon}</span>
            <span className="hidden md:block font-medium">{item.label}</span>
            {activeView === item.view && (
              <div className="hidden md:block ml-auto w-1.5 h-1.5 bg-indigo-500 rounded-full" />
            )}
          </button>
        ))}
      </nav>

      <div className="p-4 mt-auto">
        <div className="p-4 rounded-2xl bg-gradient-to-br from-indigo-500/10 to-purple-500/10 border border-white/5 hidden md:block">
          <p className="text-xs font-semibold text-indigo-400 uppercase tracking-wider mb-1">Visionary Tier</p>
          <div className="w-full bg-white/10 h-1 rounded-full overflow-hidden">
            <div className="w-3/4 h-full bg-indigo-500"></div>
          </div>
          <p className="text-[10px] text-slate-500 mt-2">750 XP to Level 43</p>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
