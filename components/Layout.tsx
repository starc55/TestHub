
import React from 'react';
import Background from './Background';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 sm:p-6 bg-slate-50 transition-colors duration-300 relative overflow-x-hidden">
      {/* 3D Animation Background */}
      <Background />
      
      <header className="w-full max-w-2xl mb-8 flex flex-col items-center relative z-10">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-tr from-violet-600 to-indigo-600 text-white text-3xl mb-4 shadow-xl shadow-indigo-200">
          <i className="fas fa-graduation-cap"></i>
        </div>
        <h1 className="text-3xl font-bold text-slate-800 tracking-tight">TESThub</h1>
        <p className="text-slate-500 mt-2">Professional darajada ingliz tilini o'rganing</p>
      </header>
      
      <main className="w-full max-w-2xl bg-white/80 backdrop-blur-md rounded-3xl shadow-2xl shadow-slate-200/60 overflow-hidden border border-white/50 transition-colors duration-300 relative z-10">
        {children}
      </main>
      
      <footer className="w-full max-w-2xl mt-8 text-center text-slate-400 text-sm relative z-10">
        <p>&copy; 2026 OBRANOcoding - TESThub</p>
      </footer>
    </div>
  );
};

export default Layout;
