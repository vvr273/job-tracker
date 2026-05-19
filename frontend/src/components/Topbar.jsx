import { useAuth } from '../context/AuthContext';
import { Bell, Search, Menu } from 'lucide-react';

const Topbar = ({ onMenuClick }) => {
  const { user } = useAuth();

  return (
    <header className="h-16 bg-surface-dark border-b border-border-dark flex items-center justify-between px-4 md:px-6 sticky top-0 z-10 gap-4">
      <div className="flex items-center gap-2 flex-1">
        <button 
          className="p-2 -ml-2 text-slate-400 hover:text-slate-200 transition-colors rounded-lg hover:bg-surface-hover md:hidden"
          onClick={onMenuClick}
        >
          <Menu className="w-6 h-6" />
        </button>
        <div className="relative max-w-md w-full hidden sm:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input 
            type="text" 
            placeholder="Search anything..." 
            className="w-full bg-background-dark border border-border-dark rounded-full py-2 pl-10 pr-4 text-sm focus:outline-none focus:border-primary-500 transition-colors"
          />
        </div>
      </div>

      <div className="flex items-center gap-2 md:gap-4 shrink-0">
        <button className="relative p-2 text-slate-400 hover:text-slate-200 transition-colors rounded-full hover:bg-surface-hover sm:hidden">
          <Search className="w-5 h-5" />
        </button>
        <button className="relative p-2 text-slate-400 hover:text-slate-200 transition-colors rounded-full hover:bg-surface-hover">
          <Bell className="w-5 h-5" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-primary-500 rounded-full border-2 border-surface-dark"></span>
        </button>

        <div className="flex items-center gap-3 pl-2 md:pl-4 border-l border-border-dark">
          <div className="text-right hidden md:block">
            <p className="text-sm font-medium text-slate-200">{user?.name}</p>
            <p className="text-xs text-slate-400">{user?.email}</p>
          </div>
          <div className="w-8 h-8 md:w-9 md:h-9 rounded-full bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center text-white font-bold text-sm shadow-md">
            {user?.name?.charAt(0).toUpperCase()}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Topbar;
