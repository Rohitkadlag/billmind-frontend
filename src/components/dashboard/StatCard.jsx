export default function StatCard({ icon: Icon, label, value, badge, badgeColor = 'red', gradient = 'blue' }) {
  const gradientClasses = {
    blue: 'gradient-blue',
    emerald: 'gradient-emerald',
    amber: 'gradient-amber',
    rose: 'gradient-rose',
  };

  const badgeColors = {
    red: 'bg-white/20 text-white',
    yellow: 'bg-white/20 text-white',
    green: 'bg-white/20 text-white',
  };

  return (
    <div className={`${gradientClasses[gradient]} rounded-2xl p-5 shadow-lg hover-lift relative overflow-hidden`}>
      <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 rounded-full -translate-y-8 translate-x-8" />
      <div className="absolute bottom-0 left-0 w-16 h-16 bg-white/5 rounded-full translate-y-6 -translate-x-6" />
      
      <div className="relative z-10">
        <div className="flex items-center justify-between mb-4">
          <div className="p-2.5 bg-white/20 rounded-xl backdrop-blur-sm">
            <Icon className="w-5 h-5 text-white" />
          </div>
          {badge !== undefined && badge !== null && (
            <span className={`px-2.5 py-1 rounded-lg text-xs font-bold ${badgeColors[badgeColor]}`}>
              {badge} flagged
            </span>
          )}
        </div>
        
        <div>
          <h3 className="text-2xl font-extrabold text-white tracking-tight">{value}</h3>
          <p className="text-sm text-white/70 font-medium mt-1">{label}</p>
        </div>
      </div>
    </div>
  );
}
