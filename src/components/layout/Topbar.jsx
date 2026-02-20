import { RotateCcw, Bell } from 'lucide-react';

export default function Topbar({ title = 'Dashboard', onRefresh }) {
  const currentDate = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    return 'Good evening';
  };

  return (
    <div className="h-16 bg-white/60 backdrop-blur-xl border-b border-slate-200/60 flex items-center justify-between px-6 lg:px-8">
      <div>
        <p className="text-xs text-slate-400 font-medium">{getGreeting()}</p>
        <p className="text-sm font-semibold text-slate-700">{currentDate}</p>
      </div>

      <div className="flex items-center gap-2">
        <button
          className="p-2 text-slate-400 hover:text-slate-700 transition-colors rounded-xl hover:bg-slate-100/80 relative"
          aria-label="Notifications"
        >
          <Bell className="w-[18px] h-[18px]" />
        </button>
        {onRefresh && (
          <button
            onClick={onRefresh}
            className="p-2 text-slate-400 hover:text-slate-700 transition-colors rounded-xl hover:bg-slate-100/80"
            aria-label="Refresh"
          >
            <RotateCcw className="w-[18px] h-[18px]" />
          </button>
        )}
      </div>
    </div>
  );
}
