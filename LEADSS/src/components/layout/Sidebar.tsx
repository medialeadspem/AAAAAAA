import { Link, useLocation } from 'react-router-dom';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: (string | undefined | null | false)[]) {
  return twMerge(clsx(inputs));
}

const navItems = [
  { icon: 'dashboard', label: 'Dashboard', path: '/' },
  { icon: 'view_kanban', label: 'Content Pipeline', path: '/pipeline' },
  { icon: 'edit_square', label: 'Editor Hub', path: '/editor' },
  { icon: 'group', label: 'Client Management', path: '/clients' },
  { icon: 'monitoring', label: 'Analytics', path: '/analytics' },
  { icon: 'military_tech', label: 'Gamification', path: '/gamification' },
];

export function Sidebar() {
  const location = useLocation();

  return (
    <aside className="h-screen w-64 fixed left-0 top-0 border-r border-white/15 shadow-[24px_0_48px_rgba(0,0,0,0.5)] bg-[#131313] flex flex-col py-6 font-headline tracking-tight z-[60]">
      <div className="px-6 mb-10">
        <h1 className="text-2xl font-black text-white italic tracking-tighter uppercase">Media Leads</h1>
        <p className="text-[10px] uppercase tracking-[0.2em] text-white/40 mt-1">Agency Portal</p>
      </div>
      
      <nav className="flex-1 space-y-1">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                "flex items-center gap-3 px-4 py-3 mx-2 rounded-md transition-all duration-200 active:scale-95",
                isActive 
                  ? "bg-[#E31B23] text-white" 
                  : "text-white/60 hover:bg-[#2a2a2a] hover:text-[#ffb4ac]"
              )}
            >
              <span className="material-symbols-outlined">{item.icon}</span>
              <span className="text-sm font-semibold">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto px-4 space-y-4">
        <button className="w-full py-3 bg-primary-container text-white text-xs font-bold rounded shadow-lg shadow-primary-container/20 hover:bg-primary transition-colors flex items-center justify-center gap-2 active:scale-95">
          <span className="material-symbols-outlined text-sm">add</span>
          New Content
        </button>
        
        <div className="pt-6 border-t border-white/5 space-y-1">
          <Link to="/notifications" className="flex items-center gap-3 px-4 py-3 text-white/40 hover:text-white transition-colors">
            <span className="material-symbols-outlined">notifications</span>
            <span className="text-sm font-medium">Notifications</span>
          </Link>
          <Link to="/settings" className="flex items-center gap-3 px-4 py-3 text-white/40 hover:text-white transition-colors">
            <span className="material-symbols-outlined">settings</span>
            <span className="text-sm font-medium">Settings</span>
          </Link>
        </div>
      </div>
    </aside>
  );
}
