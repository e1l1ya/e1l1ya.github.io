
import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const NavLink: React.FC<{ to: string; children: React.ReactNode }> = ({ to, children }) => {
  const location = useLocation();
  const isActive = location.pathname === to || (to !== '/' && location.pathname.startsWith(to));
  
  return (
    <Link 
      to={to} 
      className={`px-4 py-2 transition-all duration-300 font-mono text-sm tracking-widest ${
        isActive 
          ? 'text-emerald-400 bg-emerald-500/10 border-b-2 border-emerald-500' 
          : 'text-emerald-800 hover:text-emerald-400'
      }`}
    >
      [{children}]
    </Link>
  );
};

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="min-h-screen selection:bg-emerald-500/50 selection:text-black">
      <header className="glass sticky top-0 z-50">
        <nav className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center space-x-3 group">
            <span className="text-xl font-bold tracking-tighter text-emerald-500 terminal-glow">
              E1L1YA<span className="text-emerald-800">://</span>PENTEST
            </span>
          </Link>

          <div className="flex space-x-1">
            <NavLink to="/">ROOT</NavLink>
          </div>
        </nav>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-12 relative">
        {children}
      </main>

      <footer className="border-t border-emerald-900/20 py-12">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-emerald-900 text-xs font-mono uppercase tracking-[0.2em]">
              Status: <span className="text-emerald-500">Encrypted</span> | System: <span className="text-emerald-500">Active</span>
            </div>
            <div className="flex space-x-8 text-sm font-mono">
              <span className="text-emerald-900 italic">E1L1YA OPERATIONAL</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};
