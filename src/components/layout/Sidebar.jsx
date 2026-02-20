import { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, FileText, Upload, MessageSquare } from 'lucide-react';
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
  }, []);

  return (
    <div className="hidden md:flex w-[220px] bg-white border-r border-slate-200 h-screen fixed left-0 top-0 flex-col">
      <div className="p-5">
        <div className="flex items-center gap-2">
          <span className="text-2xl">🧾</span>
          <h1 className="font-semibold text-slate-800">BillMind</h1>
        </div>
      </div>

      <nav className="flex-1 px-3 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors w-full ${
                  isActive
                    ? 'bg-slate-100 text-slate-900 font-medium'
                    : 'text-slate-600 hover:bg-slate-100'
                }`
              }
            >
              <Icon className="w-4 h-4" />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </nav>

      <div className="p-4 border-t border-slate-200">
        <div className="flex items-center gap-2">
          <div
            className={`w-2 h-2 rounded-full ${
              apiStatus === null
                ? 'bg-slate-300'
                : apiStatus
                ? 'bg-green-500'
                : 'bg-red-500'
            }`}
          />
          <span
            className={`text-xs ${
              apiStatus === false ? 'text-red-600' : 'text-slate-400'
            }`}
          >
            {apiStatus === null
              ? 'Checking...'
              : apiStatus
              ? 'API Connected'
              : 'API Offline'}
          </span>
        </div>
      </div>
    </div>
  );
}
