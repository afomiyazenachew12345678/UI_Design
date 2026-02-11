
import React, { useState, useEffect } from 'react';
import { Employee, ViewType, User, UserRole } from './types';
import { INITIAL_EMPLOYEES, ICONS } from './constants';
import Dashboard from './components/Dashboard';
import EmployeeDirectory from './components/EmployeeDirectory';
import OrgChart from './components/OrgChart';
import DepartmentsView from './components/DepartmentsView';
import EmployeeModal from './components/EmployeeModal';
import Sidebar from './components/Sidebar';
import Login from './components/Login';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [employees, setEmployees] = useState<Employee[]>(INITIAL_EMPLOYEES);
  const [activeView, setActiveView] = useState<ViewType>(ViewType.DASHBOARD);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState<Employee | undefined>(undefined);
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(null);

  useEffect(() => {
    const savedUser = localStorage.getItem('pis_user');
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch (e) {
        localStorage.removeItem('pis_user');
      }
    }
  }, []);

  const handleLogin = (newUser: User) => {
    setUser(newUser);
    localStorage.setItem('pis_user', JSON.stringify(newUser));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('pis_user');
  };

  const handleAddEmployee = (newEmployee: Employee) => {
    if (user?.role !== UserRole.ADMIN) return;
    if (editingEmployee) {
      setEmployees(prev => prev.map(e => e.id === editingEmployee.id ? newEmployee : e));
    } else {
      setEmployees(prev => [...prev, newEmployee]);
    }
    setIsModalOpen(false);
    setEditingEmployee(undefined);
  };

  const handleEdit = (employee: Employee) => {
    if (user?.role !== UserRole.ADMIN) return;
    setEditingEmployee(employee);
    setIsModalOpen(true);
  };

  const handleDelete = (id: string) => {
    if (user?.role !== UserRole.ADMIN) {
      alert("Access Denied: Administrative clearance required for record purging.");
      return;
    }

    // Integrity Check: Can't delete a manager who has active reports
    const hasSubordinates = employees.some(e => e.managerId === id);
    if (hasSubordinates) {
      const managerName = employees.find(e => e.id === id)?.name || "This person";
      alert(`Structural Integrity Alert: Cannot remove ${managerName} because they have active subordinates. Reassign the team first.`);
      return;
    }

    if (window.confirm('CRITICAL: Confirm permanent removal of this personnel record? This action cannot be undone.')) {
      setEmployees(prev => prev.filter(e => e.id !== id));
      // Close the detail view if the deleted employee was being viewed
      if (selectedEmployee?.id === id) {
        setSelectedEmployee(null);
      }
    }
  };

  const renderContent = () => {
    const isAdmin = user?.role === UserRole.ADMIN;
    switch (activeView) {
      case ViewType.DASHBOARD: return <Dashboard employees={employees} onNavigate={setActiveView} isAdmin={isAdmin} />;
      case ViewType.DIRECTORY: return <EmployeeDirectory employees={employees} onEdit={handleEdit} onDelete={handleDelete} canModify={isAdmin} onViewDetail={setSelectedEmployee} />;
      case ViewType.HIERARCHY: return <OrgChart employees={employees} onViewDetail={setSelectedEmployee} />;
      case ViewType.DEPARTMENTS: return <DepartmentsView employees={employees} />;
      default: return <Dashboard employees={employees} onNavigate={setActiveView} isAdmin={isAdmin} />;
    }
  };

  if (!user) {
    return <Login onLogin={handleLogin} />;
  }

  const isAdmin = user.role === UserRole.ADMIN;

  return (
    <div className="flex h-screen bg-[#050505] text-slate-100 selection:bg-yellow-500/30 font-sans">
      <Sidebar activeView={activeView} setActiveView={setActiveView} userRole={user.role} />

      <main className="flex-1 flex flex-col min-w-0 overflow-hidden relative">
        <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-600/10 blur-[120px] rounded-full pointer-events-none" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[30%] h-[30%] bg-purple-600/10 blur-[120px] rounded-full pointer-events-none" />

        <header className="h-20 flex items-center justify-between px-10 glass-panel border-b border-white/5 sticky top-0 z-20">
          <div className="flex items-center gap-6">
            <div>
              <h1 className="text-2xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
                {activeView.replace('_', ' ')}
              </h1>
              <p className="text-xs text-slate-500 font-medium uppercase tracking-[0.2em] mt-0.5">Personnel Intelligence System</p>
            </div>
            <div className={`px-4 py-1.5 rounded-full border text-[9px] font-black uppercase tracking-widest ${isAdmin ? 'bg-green-500/10 text-green-400 border-green-500/20' : 'bg-blue-500/10 text-blue-400 border-blue-500/20'}`}>
              {isAdmin ? 'CLEARANCE: SECURE_ADMIN' : 'CLEARANCE: READ_ONLY'}
            </div>
          </div>
          
          <div className="flex items-center gap-6">
            {isAdmin && (
              <button 
                onClick={() => { setEditingEmployee(undefined); setIsModalOpen(true); }}
                className="group relative flex items-center gap-2 bg-white text-black px-5 py-2.5 rounded-full font-bold transition-all hover:scale-105 active:scale-95 shadow-xl shadow-white/5 overflow-hidden"
              >
                <div className="absolute inset-0 bg-yellow-400 translate-y-full group-hover:translate-y-0 transition-transform duration-300 -z-10" />
                <ICONS.Add />
                <span>Deploy Entry</span>
              </button>
            )}
            
            <div className="flex items-center gap-4 pl-6 border-l border-white/10 group cursor-pointer relative" onClick={handleLogout} title="Click to Logout">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-bold leading-none">{user.name}</p>
                <p className="text-[10px] text-slate-500 font-mono mt-1 uppercase tracking-tighter">NODE_{user.id.toUpperCase()}</p>
              </div>
              <div className="h-10 w-10 rounded-full p-0.5 bg-gradient-to-br from-yellow-400 via-blue-500 to-purple-600 relative overflow-hidden">
                <div className="h-full w-full rounded-full bg-[#121212] flex items-center justify-center overflow-hidden">
                   <img src={user.avatar} className="opacity-80 grayscale hover:grayscale-0 transition-all" alt="User" />
                </div>
                <div className="absolute inset-0 bg-red-600/80 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-all duration-300">
                  <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" /></svg>
                </div>
              </div>
            </div>
          </div>
        </header>

        <div className="flex-1 overflow-auto custom-scrollbar relative z-10">
          <div className="p-10 max-w-[1600px] mx-auto">
            {renderContent()}
          </div>
        </div>
      </main>

      {/* Personnel Detail Panel */}
      {selectedEmployee && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-6 bg-black/80 backdrop-blur-md animate-in fade-in duration-300">
          <div className="bg-[#121212] w-full max-w-lg rounded-[3rem] border border-white/10 p-12 relative shadow-2xl">
             <button onClick={() => setSelectedEmployee(null)} className="absolute top-8 right-8 text-slate-500 hover:text-white transition-colors">
               <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
             </button>
             <div className="text-center">
                <img src={selectedEmployee.avatar} className="w-32 h-32 rounded-[2rem] mx-auto mb-6 border-4 border-yellow-400/20 shadow-2xl" alt="" />
                <h2 className="text-3xl font-black text-white tracking-tighter mb-1">{selectedEmployee.name}</h2>
                <p className="text-sm font-mono text-yellow-400 uppercase tracking-widest mb-6">{selectedEmployee.role}</p>
                
                <div className="grid grid-cols-2 gap-4 text-left">
                  <div className="bg-black/40 p-4 rounded-2xl border border-white/5">
                    <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest mb-1">Division</p>
                    <p className="text-sm font-bold">{selectedEmployee.department}</p>
                  </div>
                  <div className="bg-black/40 p-4 rounded-2xl border border-white/5">
                    <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest mb-1">Join Date</p>
                    <p className="text-sm font-bold">{selectedEmployee.joinDate}</p>
                  </div>
                  <div className="col-span-2 bg-black/40 p-4 rounded-2xl border border-white/5">
                    <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest mb-1">Secure Contact</p>
                    <p className="text-sm font-bold font-mono text-xs">{selectedEmployee.email}</p>
                  </div>
                </div>
                
                {selectedEmployee.bio && (
                  <div className="mt-6 text-left bg-blue-500/5 p-6 rounded-3xl border border-blue-500/10">
                    <p className="text-[9px] font-black text-blue-400 uppercase tracking-widest mb-2">Personnel Biography</p>
                    <p className="text-xs text-slate-400 leading-relaxed italic">"{selectedEmployee.bio}"</p>
                  </div>
                )}

                {isAdmin && (
                  <div className="mt-8 flex gap-3">
                    <button 
                      onClick={() => { handleEdit(selectedEmployee); setSelectedEmployee(null); }} 
                      className="flex-1 py-4 bg-white/5 hover:bg-white/10 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all"
                    >
                      Edit Record
                    </button>
                    <button 
                      onClick={() => handleDelete(selectedEmployee.id)} 
                      className="px-6 py-4 bg-red-500/10 hover:bg-red-500 text-red-400 hover:text-white rounded-2xl text-[10px] font-black transition-all"
                    >
                      Purge
                    </button>
                  </div>
                )}
             </div>
          </div>
        </div>
      )}

      {isModalOpen && isAdmin && (
        <EmployeeModal 
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onSubmit={handleAddEmployee}
          employees={employees}
          editingEmployee={editingEmployee}
        />
      )}
    </div>
  );
};

export default App;
