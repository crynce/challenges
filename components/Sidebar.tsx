
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { NAV_ITEMS } from '../constants';

const Sidebar: React.FC = () => {
  const location = useLocation();

  return (
    <aside className="w-64 h-[calc(100vh-64px)] bg-white dark:bg-slate-900 border-r border-gray-100 dark:border-slate-800 flex flex-col p-6 sticky top-16 transition-all duration-300 hidden md:flex">
      <nav className="space-y-2">
        {NAV_ITEMS.map((item) => {
          const isActive = location.pathname === item.path;
          
          return (
            <Link
              key={item.id}
              to={item.path}
              aria-current={isActive ? 'page' : undefined}
              className={`
                group relative flex items-center px-4 py-3 text-sm font-medium rounded-xl transition-all duration-300 ease-[cubic-bezier(0.23,1,0.32,1)]
                ${isActive 
                  ? 'bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 shadow-lg shadow-slate-200 dark:shadow-none translate-x-1' 
                  : 'text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white hover:translate-x-2 active:scale-95'}
                focus:outline-none focus:ring-2 focus:ring-slate-200 dark:focus:ring-slate-700 focus:ring-offset-2 dark:focus:ring-offset-slate-900
              `}
            >
              {/* Focus indicator bar */}
              {!isActive && (
                <span className="absolute left-0 w-1 h-0 bg-slate-900 dark:bg-slate-100 rounded-full transition-all duration-300 group-hover:h-4 opacity-0 group-hover:opacity-100" />
              )}
              
              <span className="relative z-10 transition-transform duration-300">
                {item.label}
              </span>

              {isActive && (
                <span className="ml-auto w-1.5 h-1.5 rounded-full bg-blue-400 dark:bg-blue-600 animate-pulse" />
              )}
            </Link>
          );
        })}
      </nav>
      
      <div className="mt-auto pt-6 border-t border-gray-50 dark:border-slate-800">
        <div className="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-100/50 dark:border-slate-700/50">
          <p className="text-[10px] text-slate-400 dark:text-slate-500 font-bold uppercase tracking-[0.1em] mb-2">System Status</p>
          <div className="flex items-center gap-2">
            <div className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
            </div>
            <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">Syncing Challenges</span>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
