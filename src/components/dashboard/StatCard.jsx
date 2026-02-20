export default function StatCard({ icon: Icon, label, value, badge, badgeColor = 'red' }) {
  const badgeColors = {
    red: 'bg-red-100 text-red-700 border-red-200',
    yellow: 'bg-yellow-100 text-yellow-700 border-yellow-200',
    green: 'bg-green-100 text-green-700 border-green-200',
  };

  return (
    <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm">
      <div className="flex items-center justify-between mb-3">
        <div className="p-2 bg-slate-100 rounded-lg">
          <Icon className="w-5 h-5 text-slate-600" />
        </div>
        <span className="text-sm text-slate-500">{label}</span>
      </div>
      
      <div className="flex items-baseline gap-2">
        <h3 className="text-2xl font-bold text-slate-800">{value}</h3>
        {badge !== undefined && badge !== null && (
          <span className={`px-2 py-0.5 rounded-md text-xs font-medium border ${badgeColors[badgeColor]}`}>
            {badge}
          </span>
        )}
      </div>
    </div>
  );
}
