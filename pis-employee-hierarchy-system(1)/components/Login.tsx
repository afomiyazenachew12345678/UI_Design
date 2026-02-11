
import React, { useState } from 'react';
import { UserRole, User } from '../types';

interface LoginProps {
  onLogin: (user: User) => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    // Mock authentication logic
    setTimeout(() => {
      if (username === 'admin' && password === 'admin') {
        onLogin({
          id: 'u1',
          username: 'admin',
          name: 'System Admin',
          role: UserRole.ADMIN,
          avatar: 'https://picsum.photos/seed/admin/100'
        });
      } else if (username === 'user' && password === 'user') {
        onLogin({
          id: 'u2',
          username: 'user',
          name: 'Staff Member',
          role: UserRole.VIEWER,
          avatar: 'https://picsum.photos/seed/user/100'
        });
      } else {
        setError('Invalid credentials. Hint: admin/admin or user/user');
        setIsLoading(false);
      }
    }, 800);
  };

  const handleGuestAccess = () => {
    setIsLoading(true);
    setTimeout(() => {
      onLogin({
        id: 'guest',
        username: 'guest',
        name: 'Guest Observer',
        role: UserRole.VIEWER,
        avatar: 'https://picsum.photos/seed/guest/100'
      });
    }, 500);
  };

  return (
    <div className="min-h-screen bg-[#050505] flex items-center justify-center p-6 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-blue-600/10 blur-[120px] rounded-full" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-yellow-600/10 blur-[120px] rounded-full" />
      
      <div className="w-full max-w-md relative z-10 animate-in fade-in zoom-in-95 duration-700">
        <div className="bg-[#121212] border border-white/5 rounded-[3rem] p-10 shadow-2xl overflow-hidden relative">
          <div className="absolute top-0 right-0 p-8 opacity-5 pointer-events-none">
            <svg className="w-32 h-32 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z" /></svg>
          </div>

          <div className="mb-10 text-center">
            <div className="inline-flex w-16 h-16 bg-white text-black rounded-2xl items-center justify-center font-black text-3xl rotate-3 shadow-[4px_4px_0_rgba(251,191,36,1)] mb-6">
              P
            </div>
            <h1 className="text-3xl font-black text-white tracking-tighter mb-2">AUTH_PORTAL</h1>
            <p className="text-[10px] text-slate-500 uppercase tracking-[0.3em] font-bold">Personnel Intelligence System</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-2">
              <label className="text-[9px] font-black text-slate-500 uppercase tracking-widest ml-4">Terminal Identifier</label>
              <input 
                type="text" 
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="admin / user"
                className="w-full px-6 py-4 bg-black border border-white/10 rounded-2xl text-white focus:outline-none focus:ring-2 focus:ring-yellow-400/30 transition-all font-medium placeholder-slate-800"
              />
            </div>

            <div className="space-y-2">
              <label className="text-[9px] font-black text-slate-500 uppercase tracking-widest ml-4">Security Protocol</label>
              <input 
                type="password" 
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="admin / user"
                className="w-full px-6 py-4 bg-black border border-white/10 rounded-2xl text-white focus:outline-none focus:ring-2 focus:ring-blue-400/30 transition-all font-medium placeholder-slate-800"
              />
            </div>

            {error && (
              <p className="text-red-400 text-[10px] font-bold uppercase tracking-wider text-center bg-red-400/5 py-3 rounded-xl border border-red-400/10">
                {error}
              </p>
            )}

            <div className="space-y-3">
              <button 
                type="submit" 
                disabled={isLoading}
                className="w-full py-5 bg-white text-black font-black rounded-3xl shadow-xl transition-all hover:scale-[1.02] active:scale-95 disabled:opacity-50 flex items-center justify-center gap-3 group overflow-hidden relative"
              >
                <div className="absolute inset-0 bg-yellow-400 translate-y-full group-hover:translate-y-0 transition-transform duration-300 -z-10" />
                {isLoading ? (
                  <div className="w-5 h-5 border-2 border-black border-t-transparent animate-spin rounded-full" />
                ) : (
                  <>
                    <span className="uppercase tracking-widest text-xs">Establish Link</span>
                    <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                  </>
                )}
              </button>

              <button 
                type="button"
                onClick={handleGuestAccess}
                disabled={isLoading}
                className="w-full py-4 bg-transparent border border-white/10 text-slate-400 hover:text-white hover:border-white/20 font-bold rounded-3xl transition-all text-xs uppercase tracking-widest"
              >
                Bypass with Guest Mode
              </button>
            </div>
          </form>

          <div className="mt-12 pt-8 border-t border-white/5 text-center flex flex-col items-center gap-4">
            <div className="flex gap-4">
              <button onClick={() => { setUsername('admin'); setPassword('admin'); }} className="text-[9px] text-slate-600 hover:text-yellow-400 transition-colors uppercase font-bold tracking-tighter">Auto-Fill Admin</button>
              <span className="text-slate-800 text-[9px]">•</span>
              <button onClick={() => { setUsername('user'); setPassword('user'); }} className="text-[9px] text-slate-600 hover:text-blue-400 transition-colors uppercase font-bold tracking-tighter">Auto-Fill Viewer</button>
            </div>
            <p className="text-[8px] text-slate-700 font-mono">ENCRYPTION: AES-256-GCM | NODE: PRO_8.2</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
