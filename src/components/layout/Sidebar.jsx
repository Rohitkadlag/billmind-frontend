import { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, FileText, Upload, MessageSquare, Zap } from 'lucide-react';
import { checkHealth } from '@/api/billsApi';

const navItems = [
  { path: '/', icon: LayoutDashboard, label: 'Dashboard' },
  { path: '/bills', icon: FileText, label: 'Bills' },
  { path: '/upload', icon: Upload, label: 'Upload' },
  { path: '/chat', icon: MessageSquare, label: 'Chat AI' },
];

export default function Sidebar() {
  const [apiStatus, setApiStatus] = useState(null);

  useEffect(() => {
    const checkApiHealth = async () => {
      const isHealthy = await checkHealth();
      setApiStatus(isHealthy);
    };
    checkApiHealth();
    const interval = setInterval(checkApiHealth, 30000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="hidden md:flex w-[240px] bg-white/80 backdrop-blur-xl border-r border-slate-200/60 h-screen fixed left-0 top-0 flex-col">
      <div className="p-6 pb-4">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl gradient-blue flex items-center justify-center shadow-lg shadow-blue-500/20">
            <Zap className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="font-bold text-slate-900 text-lg tracking-tight">BillMind</h1>
            <p className="text-[10px] text-slate-400 font-medium uppercase tracking-widest">Smart Finance</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 px-3 space-y-1 mt-2">
        {navItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all duration-200 w-full ${
                  isActive
                    ? 'bg-gradient-to-r from-blue-500 to-indigo-500 text-white font-semibold shadow-md shadow-blue-500/20'
                    : 'text-slate-500 hover:bg-slate-100/80 hover:text-slate-800 font-medium'
                }`
              }
            >
              <Icon className="w-[18px] h-[18px]" />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </nav>

      <div className="p-4 mx-3 mb-3 rounded-xl bg-slate-50/80 border border-slate-100">
        <div className="flex items-center gap-2.5">
          <div className="relative">
            <div
              className={`w-2.5 h-2.5 rounded-full ${
                apiStatus === null
                  ? 'bg-slate-300'
                  : apiStatus
                  ? 'bg-emerald-500'
                  : 'bg-red-500'
              }`}
            />
            {apiStatus && (
              <div className="absolute inset-0 w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse-dot" />
            )}
          </div>
          <span
            className={`text-xs font-medium ${
              apiStatus === false ? 'text-red-600' : 'text-slate-500'
            }`}
          >
            {apiStatus === null
              ? 'Connecting...'
              : apiStatus
              ? 'API Connected'
              : 'API Offline'}
          </span>
        </div>
      </div>
    </div>
  );
}
