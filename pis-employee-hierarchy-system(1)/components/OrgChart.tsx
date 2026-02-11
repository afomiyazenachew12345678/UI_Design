
import React, { useMemo } from 'react';
import { Employee, HierarchyNode } from '../types';

interface OrgChartProps {
  employees: Employee[];
  onViewDetail: (emp: Employee) => void;
}

const OrgChart: React.FC<OrgChartProps> = ({ employees, onViewDetail }) => {
  const buildHierarchy = (parentId: string | null): HierarchyNode[] => {
    return employees
      .filter(emp => emp.managerId === parentId)
      .map(emp => ({
        ...emp,
        subordinates: buildHierarchy(emp.id)
      }));
  };

  const hierarchy = useMemo(() => buildHierarchy(null), [employees]);

  const NodeCard: React.FC<{ node: HierarchyNode, level: number }> = ({ node, level }) => {
    const colors = ['#fbbf24', '#3b82f6', '#a855f7', '#22c55e'];
    const color = colors[level % colors.length];

    return (
      <div className="flex flex-col items-center">
        <div 
          onClick={() => onViewDetail(node)}
          className="relative p-6 rounded-[2rem] border transition-all hover:scale-105 hover:z-10 group bg-[#121212] min-w-[240px] text-center overflow-hidden cursor-pointer"
          style={{ 
            borderColor: `${color}40`,
            boxShadow: `0 0 30px ${color}10`,
          }}
        >
          <div className="absolute top-0 left-0 right-0 h-1" style={{ backgroundColor: color }} />
          
          <div className="relative mb-4">
            <img src={node.avatar} className="w-16 h-16 rounded-2xl mx-auto border-2 border-white/10 group-hover:border-white/30 transition-all object-cover grayscale group-hover:grayscale-0" alt="" />
            <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 px-3 py-1 bg-black text-white text-[9px] font-black border border-white/20 rounded-full uppercase tracking-widest whitespace-nowrap">
              LVL_0{level}
            </div>
          </div>
          
          <h4 className="text-base font-black text-white group-hover:text-yellow-400 transition-colors uppercase tracking-tight">{node.name}</h4>
          <p className="text-[10px] text-slate-500 font-mono mb-3 uppercase tracking-widest">{node.role}</p>
          
          <div 
            className="inline-block px-4 py-1 rounded-full text-[9px] font-black uppercase tracking-tighter"
            style={{ backgroundColor: `${color}15`, color: color }}
          >
            {node.department}
          </div>
        </div>

        {node.subordinates.length > 0 && (
          <div className="flex flex-col items-center mt-12">
            <div className="w-[2px] h-12 bg-gradient-to-b from-white/20 to-white/10" />
            <div className="flex gap-12 items-start relative px-12">
              {node.subordinates.length > 1 && (
                <div className="absolute top-0 left-[50%] right-[50%] -translate-x-1/2 w-full h-[2px] bg-white/10" style={{ left: '20%', right: '20%', width: 'auto' }} />
              )}
              {node.subordinates.map(sub => (
                <div key={sub.id} className="relative flex flex-col items-center pt-8">
                  <div className="absolute top-0 left-1/2 w-[2px] h-8 bg-white/10 -translate-x-1/2" />
                  <NodeCard node={sub} level={level + 1} />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="bg-[#080808] rounded-[3rem] border border-white/5 overflow-auto min-h-[800px] p-24 custom-scrollbar relative shadow-inner">
      <div className="absolute inset-0 opacity-5 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
      <div className="inline-flex min-w-full justify-center relative z-10">
        {hierarchy.length > 0 ? (
          <div className="flex gap-20">
            {hierarchy.map(root => <NodeCard key={root.id} node={root} level={0} />)}
          </div>
        ) : (
          <div className="flex flex-col items-center text-slate-700 py-40">
            <svg className="w-20 h-20 mb-6 opacity-20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>
            <p className="text-xl font-black uppercase tracking-[0.5em]">No Cluster Detected</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default OrgChart;
