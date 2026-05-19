import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
  LayoutDashboard, 
  Briefcase, 
  PlusSquare, 
  KanbanSquare, 
  FileText, 
  BrainCircuit, 
  LogOut,
  X
} from 'lucide-react';
import clsx from 'clsx';

const Sidebar = ({ isOpen, setIsOpen }) => {
  const { logout } = useAuth();
  const location = useLocation();

  const navItems = [
    { name: 'Dashboard', path: '/', icon: LayoutDashboard },
    { name: 'Applications', path: '/applications', icon: Briefcase },
    { name: 'Add Application', path: '/add-application', icon: PlusSquare },
    { name: 'Kanban Board', path: '/kanban', icon: KanbanSquare },
    { name: 'Resumes', path: '/resumes', icon: FileText },
    { name: 'AI Matcher', path: '/ai-matcher', icon: BrainCircuit },
  ];

  return (
    <div className={clsx(
      "fixed inset-y-0 left-0 z-40 w-64 bg-surface-dark border-r border-border-dark flex flex-col h-full transform transition-transform duration-300 ease-in-out md:relative md:translate-x-0 shadow-2xl md:shadow-none",
      isOpen ? "translate-x-0" : "-translate-x-full"
    )}>
      <div className="p-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-primary-600 flex items-center justify-center shrink-0">
            <Briefcase className="w-5 h-5 text-white" />
          </div>
          <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400 truncate">
            JobTracker AI
          </h1>
        </div>
        <button 
          className="md:hidden text-slate-400 hover:text-white transition-colors"
          onClick={() => setIsOpen(false)}
        >
          <X className="w-6 h-6" />
        </button>
      </div>

      <nav className="flex-1 px-4 space-y-1 mt-6 overflow-y-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          
          return (
            <Link
              key={item.name}
              to={item.path}
              onClick={() => setIsOpen(false)}
              className={clsx(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 group text-sm font-medium",
                isActive 
                  ? "bg-primary-600/10 text-primary-500" 
                  : "text-slate-400 hover:bg-surface-hover hover:text-slate-200"
              )}
            >
              <Icon className={clsx(
                "w-5 h-5 transition-colors",
                isActive ? "text-primary-500" : "text-slate-500 group-hover:text-slate-300"
              )} />
              {item.name}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-border-dark">
        <button
          onClick={() => { setIsOpen(false); logout(); }}
          className="flex w-full items-center gap-3 px-3 py-2.5 text-sm font-medium text-slate-400 rounded-lg hover:bg-red-500/10 hover:text-red-400 transition-colors group"
        >
          <LogOut className="w-5 h-5 text-slate-500 group-hover:text-red-400 transition-colors" />
          Logout
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
