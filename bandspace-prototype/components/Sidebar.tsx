import React from 'react';
import { LayoutDashboard, Calendar, Music, Users, DollarSign, Settings, Folder } from 'lucide-react';
import { NavItem } from '../types';

interface SidebarProps {
  activeItem: NavItem;
  setActiveItem: (item: NavItem) => void;
  isOpen: boolean;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeItem, setActiveItem, isOpen }) => {
  const menuItems: { id: NavItem; label: string; icon: React.ReactNode }[] = [
    { id: 'pulpit', label: 'Pulpit', icon: <LayoutDashboard size={20} /> },
    { id: 'kalendarz', label: 'Kalendarz', icon: <Calendar size={20} /> },
    { id: 'muzyka', label: 'Muzyka', icon: <Music size={20} /> },
    { id: 'zespol', label: 'Zespół', icon: <Users size={20} /> },
    { id: 'pliki', label: 'Pliki', icon: <Folder size={20} /> },
    { id: 'finanse', label: 'Finanse', icon: <DollarSign size={20} /> },
  ];

  const baseClasses = "fixed inset-y-0 left-0 z-50 w-64 bg-[#0B1120] border-r border-slate-800 transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0";
  const mobileClasses = isOpen ? "translate-x-0" : "-translate-x-full";

  return (
    <aside className={`${baseClasses} ${mobileClasses}`}>
      <div className="flex flex-col h-full">
        {/* Header */}
        <div className="p-8">
          <h1 className="text-2xl font-bold text-white tracking-tight">
            Band<span className="text-slate-400">Space</span>
          </h1>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-4 space-y-2">
          {menuItems.map((item) => {
            const isActive = activeItem === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveItem(item.id)}
                className={`w-full flex items-center gap-4 px-4 py-3 rounded-r-lg transition-all duration-200 group text-sm font-medium
                  ${isActive 
                    ? 'bg-white/5 border-l-2 border-cyan-400 text-white' 
                    : 'text-slate-400 hover:text-white hover:bg-white/5 border-l-2 border-transparent'
                  }`}
              >
                <span className={`${isActive ? 'text-cyan-400' : 'text-slate-500 group-hover:text-slate-300'}`}>
                  {item.icon}
                </span>
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Footer/User Profile */}
        <div className="p-4 border-t border-slate-800">
          <div className="flex items-center justify-between mb-4 px-2">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-xs font-bold text-cyan-400">
                ZP
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-medium text-white">Zenek Paliwoda</span>
                <span className="text-[10px] text-slate-500">Admin</span>
              </div>
            </div>
            <button className="text-slate-500 hover:text-white transition-colors">
              <Settings size={20} />
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
};