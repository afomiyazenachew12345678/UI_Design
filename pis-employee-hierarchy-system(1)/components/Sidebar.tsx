
import React from 'react';
import { ViewType, UserRole } from '../types';
import { ICONS } from '../constants';

interface SidebarProps {
  activeView: ViewType;
  setActiveView: (view: ViewType) => void;
  userRole?: UserRole;
}

const Sidebar: React.FC<SidebarProps> = ({ activeView, setActiveView, userRole }) => {
  const isAdmin = userRole === UserRole.ADMIN;
  
  const navItems = [
    { id: ViewType.DASHBOARD, label: 'Intelligence', icon: ICONS.Dashboard, color: '#fbbf24' },
    { id: ViewType.DIRECTORY, label: 'Personnel', icon: ICONS.Directory, color: '#3b82f6' },
    { id: ViewType.DEPARTMENTS, label: 'Divisions', icon: ICONS.Departments, color: '#22c55e' },
    { id: ViewType.HIERARCHY, label: 'Architecture', icon: ICONS.Hierarchy, color: '#a855f7' },
  ];

  return (
    <aside className="w-72 bg-black flex flex-col shrink-0 border-r border-white/5 relative z-30">
      <div className="p-10">
        <div className="flex items-center gap-4 mb-16">
          <div className="w-12 h-12 bg-white text-black rounded-2xl flex items-center justify-center font-black text-2xl rotate-3 shadow-[4px_4px_0_rgba(251,191,36,1)]">
            P
          </div>
          <div>
            <span className="text-2xl font-black tracking-tighter text-white block">PIS_PRO</span>
            <span className="text-[8px] font-bold text-slate-500 tracking-[0.4em] uppercase">Enterprise Layer</span>
          </div>
        </div>

        <nav className="space-y-3">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveView(item.id)}
              className={`w-full group relative flex items-center gap-4 px-6 py-4 rounded-2xl transition-all duration-300 ${
                activeView === item.id 
                  ? 'bg-white/5 text-white' 
                  : 'text-slate-500 hover:text-slate-200 hover:bg-white/5'
              }`}
            >
              <div 
                className="transition-transform duration-300 group-hover:scale-125 group-hover:rotate-12"
                style={{ color: activeView === item.id ? item.color : 'inherit' }}
              >
                <item.icon />
              </div>
              <span className="font-bold text-sm tracking-wide">{item.label}</span>
              {activeView === item.id && (
                <div 
                  className="ml-auto w-1.5 h-6 rounded-full" 
                  style={{ backgroundColor: item.color, boxShadow: `0 0 10px ${item.color}80` }}
                />
              )}
            </button>
          ))}
        </nav>
      </div>

      <div className="mt-auto p-10">
        <div className="p-6 rounded-3xl bg-[#0a0a0a] border border-white/5 relative overflow-hidden group">
          <div className="absolute top-[-50%] right-[-50%] w-32 h-32 bg-green-500/10 blur-3xl group-hover:bg-green-500/20 transition-all" />
          <p className="text-[10px] font-bold uppercase tracking-widest text-slate-600 mb-3">Clearance Status</p>
          <div className="flex items-center gap-2">
            <div className={`w-2 h-2 rounded-full animate-pulse ${isAdmin ? 'bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]' : 'bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.6)]'}`} />
            <span className="text-xs font-bold text-slate-300">
              {isAdmin ? 'ADMIN ACCESS' : 'VIEWER MODE'}
            </span>
          </div>
          <p className="text-[9px] text-slate-700 mt-4 font-mono">NODE_PIS_OS_8.2.0</p>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
