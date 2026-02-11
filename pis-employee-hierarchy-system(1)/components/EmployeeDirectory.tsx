
import React, { useState, useMemo } from 'react';
import { Employee, Department } from '../types';
import { ICONS } from '../constants';

interface EmployeeDirectoryProps {
  employees: Employee[];
  onEdit: (employee: Employee) => void;
  onDelete: (id: string) => void;
  onViewDetail: (employee: Employee) => void;
  canModify: boolean;
}

const EmployeeDirectory: React.FC<EmployeeDirectoryProps> = ({ employees, onEdit, onDelete, onViewDetail, canModify }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [deptFilter, setDeptFilter] = useState<string>('All');

  const filteredEmployees = useMemo(() => {
    return employees.filter(emp => {
      const matchesSearch = emp.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            emp.role.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesDept = deptFilter === 'All' || emp.department === deptFilter;
      return matchesSearch && matchesDept;
    });
  }, [employees, searchTerm, deptFilter]);

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between mb-8">
        <div className="relative flex-1 max-w-xl group">
          <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none text-slate-500 group-focus-within:text-yellow-400 transition-colors">
            <ICONS.Search />
          </div>
          <input
            type="text"
            className="block w-full pl-14 pr-6 py-4 border border-white/5 rounded-2xl bg-[#121212] text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-yellow-400/30 transition-all font-medium"
            placeholder="Search index by name or role ID..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <select
          className="block w-full md:w-64 px-6 py-4 border border-white/5 rounded-2xl bg-[#121212] text-white focus:outline-none focus:ring-2 focus:ring-blue-400/30 transition-all font-bold cursor-pointer appearance-none text-sm"
          value={deptFilter}
          onChange={(e) => setDeptFilter(e.target.value)}
        >
          <option value="All">All Operations</option>
          {Object.values(Department).map(dept => (
            <option key={dept} value={dept}>{dept}</option>
          ))}
        </select>
      </div>

      <div className="bg-[#121212] rounded-[2.5rem] border border-white/5 overflow-hidden shadow-2xl">
        <div className="overflow-x-auto scrollbar-hide">
          <table className="min-w-full divide-y divide-white/5">
            <thead>
              <tr className="bg-white/[0.02]">
                <th className="px-10 py-6 text-left text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">Personnel</th>
                <th className="px-10 py-6 text-left text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">Division</th>
                <th className="px-10 py-6 text-left text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">Reporting</th>
                <th className="px-10 py-6 text-left text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">Tenure</th>
                <th className="px-10 py-6 text-right text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {filteredEmployees.length > 0 ? filteredEmployees.map((emp) => {
                const manager = employees.find(m => m.id === emp.managerId);
                return (
                  <tr key={emp.id} className="hover:bg-white/[0.03] transition-all group">
                    <td className="px-10 py-7 whitespace-nowrap">
                      <div className="flex items-center cursor-pointer" onClick={() => onViewDetail(emp)}>
                        <div className="h-12 w-12 rounded-2xl overflow-hidden border-2 border-white/5 group-hover:border-yellow-400/30 transition-all group-hover:scale-105">
                          <img className="h-full w-full object-cover grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100" src={emp.avatar} alt="" />
                        </div>
                        <div className="ml-5">
                          <div className="text-base font-bold text-white group-hover:text-yellow-400 transition-colors">{emp.name}</div>
                          <div className="text-[11px] text-slate-500 font-mono uppercase tracking-widest">{emp.role}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-10 py-7 whitespace-nowrap">
                      <span className="px-4 py-1.5 inline-flex text-[10px] font-black rounded-lg bg-blue-500/10 text-blue-400 border border-blue-500/20 uppercase tracking-tighter">
                        {emp.department}
                      </span>
                    </td>
                    <td className="px-10 py-7 whitespace-nowrap">
                      {manager ? (
                        <div className="flex items-center gap-3">
                          <img src={manager.avatar} className="w-6 h-6 rounded-lg opacity-60" alt="" />
                          <span className="text-sm font-medium text-slate-400">{manager.name}</span>
                        </div>
                      ) : (
                        <span className="text-[10px] font-mono text-slate-700 italic">SYSTEM_ROOT</span>
                      )}
                    </td>
                    <td className="px-10 py-7 whitespace-nowrap text-sm font-mono text-slate-500">
                      {new Date(emp.joinDate).getFullYear()}
                    </td>
                    <td className="px-10 py-7 whitespace-nowrap text-right">
                      <div className="flex items-center justify-end gap-3">
                        <button 
                          onClick={(e) => { e.stopPropagation(); onViewDetail(emp); }}
                          className={`flex items-center gap-2 px-4 py-2 text-[10px] font-black uppercase tracking-widest rounded-xl transition-all ${canModify ? 'bg-white/5 text-slate-400 hover:text-blue-400 hover:bg-blue-400/10' : 'bg-blue-500/10 text-blue-400 hover:bg-blue-500 hover:text-white'}`}
                        >
                           {canModify ? <ICONS.Search /> : <span>Profile</span>}
                        </button>
                        {canModify && (
                          <>
                            <button 
                              onClick={(e) => { e.stopPropagation(); onEdit(emp); }}
                              className="p-3 bg-white/5 text-slate-400 hover:text-white hover:bg-white/10 rounded-xl transition-all"
                              title="Edit Personnel"
                            >
                              <ICONS.Edit />
                            </button>
                            <button 
                              onClick={(e) => { e.stopPropagation(); onDelete(emp.id); }}
                              className="p-3 bg-white/5 text-slate-400 hover:text-red-400 hover:bg-red-400/10 rounded-xl transition-all"
                              title="Purge Record"
                            >
                              <ICONS.Delete />
                            </button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              }) : (
                <tr>
                  <td colSpan={5} className="px-10 py-24 text-center">
                    <p className="text-slate-500 font-bold tracking-widest uppercase text-xs">No matching personnel records found</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default EmployeeDirectory;
