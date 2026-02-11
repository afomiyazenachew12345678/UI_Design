
import React from 'react';
import { Employee, Department, ViewType } from '../types';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

interface DashboardProps {
  employees: Employee[];
  onNavigate: (view: ViewType) => void;
  isAdmin?: boolean;
}

const DASH_COLORS = {
  yellow: '#fbbf24',
  blue: '#3b82f6',
  green: '#22c55e',
  purple: '#a855f7'
};

const PIE_COLORS = ['#3b82f6', '#fbbf24', '#22c55e', '#a855f7', '#6366f1', '#f43f5e'];

const Dashboard: React.FC<DashboardProps> = ({ employees, onNavigate, isAdmin }) => {
  const deptStats = Object.values(Department).map(dept => ({
    name: dept,
    value: employees.filter(e => e.department === dept).length
  })).filter(d => d.value > 0);

  // Find department heads (top level nodes or just senior-sounding roles for visualization)
  const deptLeads = employees.filter(e => e.role.toLowerCase().includes('chief') || e.role.toLowerCase().includes('vp') || e.role.toLowerCase().includes('manager'));

  const metrics = [
    { label: 'Total Personnel', value: employees.length, color: DASH_COLORS.yellow, borderClass: 'neon-border-yellow', id: ViewType.DIRECTORY },
    { label: 'Active Depts', value: deptStats.length, color: DASH_COLORS.blue, borderClass: 'neon-border-blue', id: ViewType.DEPARTMENTS },
    { label: 'Avg Longevity', value: '3.1y', color: DASH_COLORS.green, borderClass: 'neon-border-green', id: null },
    { label: 'Growth Rate', value: '+12%', color: DASH_COLORS.purple, borderClass: 'neon-border-purple', id: null },
  ];

  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
        {metrics.map((stat, i) => (
          <div 
            key={i} 
            onClick={() => stat.id && onNavigate(stat.id)}
            className={`bg-[#121212] p-8 rounded-[2rem] border-l-4 ${stat.borderClass} transition-all hover:translate-y-[-4px] ${stat.id ? 'cursor-pointer hover:bg-white/[0.02]' : ''}`}
          >
            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] mb-3">{stat.label}</p>
            <p className="text-5xl font-bold tracking-tighter flex items-center gap-3" style={{ color: stat.color }}>
              {stat.value}
              {stat.id && <svg className="w-5 h-5 opacity-20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6" /></svg>}
            </p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Distribution Visualization */}
        <div className="lg:col-span-8 bg-[#121212] p-10 rounded-[2.5rem] border border-white/5 relative overflow-hidden group shadow-2xl">
          <div className="absolute top-0 right-0 p-12 opacity-[0.02] pointer-events-none transition-opacity group-hover:opacity-[0.05]">
             <svg className="w-64 h-64 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M11 2v20c-5.07 0-9.25-3.8-9.92-8.68L1 13h10v-2H1l.08-.32C1.75 5.8 5.93 2 11 2zm2 0c5.07 0 9.25 3.8 9.92 8.68l.08.32H13V2zm0 11h10l-.08.32C22.25 18.2 18.07 22 13 22V11z" /></svg>
          </div>
          <h3 className="text-xl font-bold mb-8 text-white flex items-center gap-3">
            <span className="w-2 h-6 bg-blue-500 rounded-full" />
            Segment Allocation Intelligence
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            <div className="h-[320px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={deptStats}
                    cx="50%"
                    cy="50%"
                    innerRadius={90}
                    outerRadius={130}
                    paddingAngle={8}
                    dataKey="value"
                    stroke="none"
                  >
                    {deptStats.map((_, index) => (
                      <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#000', border: 'none', borderRadius: '12px', fontSize: '10px' }}
                    itemStyle={{ color: '#fff' }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="space-y-4">
              {deptStats.map((d, i) => (
                <div key={i} className="flex items-center gap-4 p-4 rounded-2xl bg-white/[0.02] border border-white/5 hover:bg-white/[0.05] transition-all">
                  <div className="w-3 h-3 rounded-full shadow-[0_0_8px_currentcolor]" style={{ backgroundColor: PIE_COLORS[i % PIE_COLORS.length], color: PIE_COLORS[i % PIE_COLORS.length] }} />
                  <div className="flex-1">
                    <span className="text-xs text-slate-400 font-bold uppercase tracking-wider">{d.name}</span>
                    <div className="w-full h-1 bg-white/5 rounded-full mt-1.5 overflow-hidden">
                      <div className="h-full rounded-full" style={{ width: `${(d.value / employees.length) * 100}%`, backgroundColor: PIE_COLORS[i % PIE_COLORS.length] }} />
                    </div>
                  </div>
                  <span className="text-sm text-white font-black">{d.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sector Leadership List (Replaced Neural Analysis) */}
        <div className="lg:col-span-4 bg-[#121212] p-10 rounded-[2.5rem] border border-white/5 flex flex-col relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 w-32 h-32 bg-yellow-400/5 blur-3xl pointer-events-none" />
          <h3 className="text-xl font-bold mb-8 text-white flex items-center gap-3">
            <span className="w-2 h-6 bg-yellow-400 rounded-full" />
            Operating Authorities
          </h3>
          <div className="flex-1 space-y-6 overflow-auto pr-2 custom-scrollbar">
            {deptLeads.length > 0 ? deptLeads.map((lead) => (
              <div key={lead.id} className="flex items-center gap-4 p-4 rounded-2xl bg-white/[0.02] border border-white/5 group hover:border-yellow-400/20 transition-all">
                <img src={lead.avatar} className="w-10 h-10 rounded-xl grayscale group-hover:grayscale-0 transition-all border border-white/10" alt="" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-bold text-white truncate">{lead.name}</p>
                  <p className="text-[10px] text-slate-500 font-mono uppercase tracking-tighter truncate">{lead.role}</p>
                </div>
                <div className="px-2 py-1 bg-white/5 rounded-lg border border-white/10">
                   <p className="text-[8px] font-black text-slate-400 uppercase tracking-tighter">{lead.department.substring(0, 3)}</p>
                </div>
              </div>
            )) : (
              <p className="text-center text-slate-600 font-mono text-xs py-20 uppercase tracking-widest">No authorities listed</p>
            )}
          </div>
          <button 
            onClick={() => onNavigate(ViewType.DIRECTORY)}
            className="mt-8 w-full py-4 bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all"
          >
            Full Personnel Index
          </button>
        </div>
      </div>

      {/* Admin-only Trajectory Section */}
      {isAdmin && (
        <div className="bg-[#121212] rounded-[2.5rem] border border-white/5 overflow-hidden shadow-2xl animate-in slide-in-from-bottom-10">
          <div className="px-10 py-8 border-b border-white/5 flex justify-between items-center bg-[#151515]">
            <h3 className="text-xl font-bold text-white flex items-center gap-3 uppercase tracking-tighter">
              <span className="w-2 h-6 bg-purple-500 rounded-full" />
              Administrative Trajectory
            </h3>
            <span className="text-[9px] font-black text-purple-400 uppercase px-4 py-1.5 bg-purple-500/10 rounded-full border border-purple-500/20">Secure Feed</span>
          </div>
          <div className="p-10">
             <div className="space-y-8">
                {employees.slice(0, 3).map((emp, idx) => (
                  <div key={emp.id} className="flex items-start gap-6 group">
                    <div className="relative pt-1">
                      <div className={`w-3 h-3 rounded-full ${idx === 0 ? 'bg-green-500 shadow-[0_0_12px_rgba(34,197,94,0.5)]' : 'bg-slate-700'}`} />
                      {idx < 2 && <div className="absolute top-5 left-[5px] w-[1px] h-10 bg-gradient-to-b from-slate-700 to-transparent" />}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-3">
                        <img src={emp.avatar} className="w-8 h-8 rounded-full border border-white/10 grayscale group-hover:grayscale-0 transition-all" alt="" />
                        <p className="text-sm font-bold text-slate-300 group-hover:text-white transition-colors">
                          {emp.name} <span className="text-slate-500 font-normal px-2">node updated in</span> <span className="text-purple-400 font-mono text-xs uppercase">{emp.department}</span>
                        </p>
                      </div>
                      <p className="text-[9px] text-slate-600 font-mono mt-1 ml-11 uppercase tracking-tighter">TIMESTAMP: {new Date().toLocaleTimeString()} | SECTOR: PRO_8.2</p>
                    </div>
                  </div>
                ))}
             </div>
          </div>
        </div>
      )}

      {/* Viewer-only Placeholder */}
      {!isAdmin && (
        <div className="p-12 text-center border-2 border-dashed border-white/5 rounded-[2.5rem] bg-white/[0.01]">
           <p className="text-[10px] font-black text-slate-600 uppercase tracking-[0.4em]">Administrative Log Obfuscated</p>
           <p className="text-xs text-slate-700 mt-2 font-medium italic">Trajectory monitoring and system modification logs require SECURE_ADMIN clearance.</p>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
