
import React from 'react';
import { Employee, Department } from '../types';

interface DepartmentsViewProps {
  employees: Employee[];
}

const PIE_COLORS = ['#3b82f6', '#fbbf24', '#22c55e', '#a855f7', '#6366f1', '#f43f5e'];

const DepartmentsView: React.FC<DepartmentsViewProps> = ({ employees }) => {
  const departments = Object.values(Department).map((dept, index) => {
    const members = employees.filter(e => e.department === dept);
    return {
      name: dept,
      count: members.length,
      members,
      color: PIE_COLORS[index % PIE_COLORS.length]
    };
  });

  return (
    <div className="space-y-10 animate-in fade-in duration-700">
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
        {departments.map((dept, idx) => (
          <div 
            key={dept.name} 
            className="bg-[#121212] rounded-[2.5rem] border border-white/5 p-10 relative overflow-hidden group hover:border-white/10 transition-all"
          >
            {/* Background Accent */}
            <div className="absolute top-0 right-0 w-32 h-32 blur-[60px] opacity-10 group-hover:opacity-20 transition-opacity" style={{ backgroundColor: dept.color }} />
            
            <div className="flex justify-between items-start mb-8 relative z-10">
              <div>
                <h3 className="text-2xl font-black text-white tracking-tighter mb-1">{dept.name}</h3>
                <p className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">Active Division</p>
              </div>
              <div 
                className="w-12 h-12 rounded-2xl flex items-center justify-center font-black text-xl border border-white/10"
                style={{ color: dept.color, backgroundColor: `${dept.color}10` }}
              >
                {dept.count}
              </div>
            </div>

            <div className="space-y-6 relative z-10">
              <div className="flex -space-x-3 overflow-hidden">
                {dept.members.slice(0, 5).map((member, i) => (
                  <img 
                    key={member.id} 
                    src={member.avatar} 
                    className="inline-block h-10 w-10 rounded-full ring-2 ring-[#121212] object-cover grayscale opacity-80" 
                    alt={member.name} 
                  />
                ))}
                {dept.count > 5 && (
                  <div className="flex items-center justify-center h-10 w-10 rounded-full ring-2 ring-[#121212] bg-[#1a1a1a] text-[10px] font-bold text-slate-400">
                    +{dept.count - 5}
                  </div>
                )}
              </div>

              <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                <div 
                  className="h-full transition-all duration-1000" 
                  style={{ width: `${(dept.count / employees.length) * 100}%`, backgroundColor: dept.color }} 
                />
              </div>

              <div className="flex justify-between items-center text-[10px] font-bold uppercase tracking-widest text-slate-500">
                <span>Total Personnel</span>
                <span className="text-slate-300">{Math.round((dept.count / employees.length) * 100)}% Usage</span>
              </div>
            </div>

            <button className="mt-8 w-full py-4 bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all">
              Inspect Operational Units
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DepartmentsView;
