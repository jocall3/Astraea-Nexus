
import React, { useContext } from 'react';
import { View } from '../types';
import { DataContext } from '../DataContext';

interface HeaderProps {
  activeView: View;
}

const Header: React.FC<HeaderProps> = ({ activeView }) => {
  const context = useContext(DataContext);
  if (!context) return null;
  const { notifications } = context;

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <header className="h-20 glass border-b border-white/5 px-8 flex items-center justify-between sticky top-0 z-20">
      <div className="flex items-center space-x-2">
        <span className="text-slate-500">Nexus</span>
        <span className="text-slate-400">/</span>
        <span className="font-semibold text-white">{activeView}</span>
      </div>

      <div className="flex items-center space-x-6">
        <div className="relative cursor-pointer group">
          <span className="text-xl">🔔</span>
          {unreadCount > 0 && (
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-[10px] font-bold flex items-center justify-center rounded-full border-2 border-[#030712]">
              {unreadCount}
            </span>
          )}
        </div>

        <div className="flex items-center space-x-3 cursor-pointer group">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-semibold text-white">The Visionary</p>
            <p className="text-xs text-indigo-400">Platinum Member</p>
          </div>
          <div className="w-10 h-10 rounded-full border border-indigo-500/50 p-0.5 overflow-hidden transition-transform duration-300 group-hover:scale-110">
            <img src="https://picsum.photos/100/100?random=visionary" alt="User" className="w-full h-full rounded-full object-cover" />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
