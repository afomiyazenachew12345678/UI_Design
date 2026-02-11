
import React, { useState, useEffect } from 'react';
import { Employee, Department } from '../types';

interface EmployeeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (employee: Employee) => void;
  employees: Employee[];
  editingEmployee?: Employee;
}

const EmployeeModal: React.FC<EmployeeModalProps> = ({ 
  isOpen, 
  onClose, 
  onSubmit, 
  employees,
  editingEmployee 
}) => {
  const [formData, setFormData] = useState<Partial<Employee>>({
    name: '',
    role: '',
    department: Department.ENGINEERING,
    managerId: '',
    email: '',
    joinDate: new Date().toISOString().split('T')[0],
  });

  useEffect(() => {
    if (editingEmployee) {
      setFormData(editingEmployee);
    }
  }, [editingEmployee]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const employee: Employee = {
      id: editingEmployee?.id || Math.random().toString(36).substr(2, 9),
      name: formData.name!,
      role: formData.role!,
      department: formData.department!,
      managerId: formData.managerId || null,
      email: formData.email!,
      avatar: formData.avatar || `https://picsum.photos/seed/${formData.name}/400`,
      joinDate: formData.joinDate!,
      bio: formData.bio,
    };
    onSubmit(employee);
  };

  const inputClass = "w-full px-6 py-4 bg-[#1a1a1a] border border-white/10 rounded-2xl text-white focus:outline-none transition-all font-medium placeholder-slate-700";
  const labelClass = "block text-[9px] font-black text-slate-500 uppercase tracking-[0.3em] mb-3 ml-2";

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/90 backdrop-blur-xl animate-in fade-in duration-300">
      <div className="bg-[#0a0a0a] w-full max-w-2xl rounded-[3rem] border border-white/5 shadow-[0_0_100px_rgba(0,0,0,1)] overflow-hidden relative">
        <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
          <svg className="w-64 h-64 text-yellow-400" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z" /></svg>
        </div>

        <div className="px-12 py-10 border-b border-white/5 flex justify-between items-center relative z-10">
          <div>
            <h2 className="text-3xl font-black text-white tracking-tighter">
              {editingEmployee ? 'REMAP_RECORD' : 'DEPLOY_ENTRY'}
            </h2>
            <p className="text-[10px] text-yellow-400 font-mono mt-1">ID: {editingEmployee?.id || 'NEW_ID_PENDING'}</p>
          </div>
          <button onClick={onClose} className="p-4 bg-white/5 hover:bg-white/10 text-slate-500 hover:text-white rounded-2xl transition-all">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-12 space-y-8 relative z-10 overflow-y-auto max-h-[70vh] scrollbar-hide">
          <div className="grid grid-cols-2 gap-8">
            <div className="col-span-2">
              <label className={labelClass}>Subject Full Name</label>
              <input required type="text" className={`${inputClass} focus:ring-2 focus:ring-yellow-400/30`} placeholder="EX: ELON TUSK" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} />
            </div>

            <div>
              <label className={labelClass}>Functional Role</label>
              <input required type="text" className={`${inputClass} focus:ring-2 focus:ring-blue-400/30`} placeholder="EX: SECTOR LEAD" value={formData.role} onChange={e => setFormData({ ...formData, role: e.target.value })} />
            </div>

            <div>
              <label className={labelClass}>Operating Sector</label>
              <select className={`${inputClass} focus:ring-2 focus:ring-green-400/30 appearance-none`} value={formData.department} onChange={e => setFormData({ ...formData, department: e.target.value as Department })}>
                {Object.values(Department).map(dept => (
                  <option key={dept} value={dept} className="bg-[#0a0a0a]">{dept}</option>
                ))}
              </select>
            </div>

            <div className="col-span-2">
              <label className={labelClass}>Reporting Authority</label>
              <select className={`${inputClass} focus:ring-2 focus:ring-purple-400/30 appearance-none`} value={formData.managerId || ''} onChange={e => setFormData({ ...formData, managerId: e.target.value })}>
                <option value="" className="bg-[#0a0a0a]">ROOT_LEVEL (NO MANAGER)</option>
                {employees.filter(e => e.id !== editingEmployee?.id).map(emp => (
                  <option key={emp.id} value={emp.id} className="bg-[#0a0a0a]">{emp.name} | {emp.role}</option>
                ))}
              </select>
            </div>

            <div className="col-span-2">
              <label className={labelClass}>Secure Communication Index</label>
              <input required type="email" className={`${inputClass} focus:ring-2 focus:ring-white/30`} placeholder="COMM@SECTOR.PRO" value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })} />
            </div>
          </div>

          <div className="flex gap-6 pt-10">
            <button type="button" onClick={onClose} className="flex-1 px-8 py-5 bg-white/5 hover:bg-white/10 text-slate-400 font-black rounded-3xl transition-all uppercase tracking-widest text-xs">
              Abort
            </button>
            <button type="submit" className="flex-1 px-8 py-5 bg-yellow-400 hover:bg-yellow-300 text-black font-black rounded-3xl shadow-[0_10px_40px_rgba(251,191,36,0.2)] transition-all active:scale-95 uppercase tracking-widest text-xs">
              Execute Command
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EmployeeModal;
