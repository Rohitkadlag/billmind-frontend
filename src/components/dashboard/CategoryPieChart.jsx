import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { PieChart as PieChartIcon } from 'lucide-react';

const COLORS = ['#6366f1', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#06b6d4', '#84cc16'];

export default function CategoryPieChart({ data }) {
  const chartData = Object.entries(data || {}).map(([category, amount]) => ({
    name: category.charAt(0).toUpperCase() + category.slice(1),
    value: amount,
  }));

  const total = chartData.reduce((sum, item) => sum + item.value, 0);

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const percent = ((payload[0].value / total) * 100).toFixed(1);
      return (
        <div className="bg-white/95 backdrop-blur-sm px-4 py-3 rounded-xl border border-slate-200/60 shadow-xl">
          <p className="text-xs font-medium text-slate-400 mb-1">{payload[0].name}</p>
          <p className="text-lg font-bold text-slate-800">${payload[0].value.toFixed(2)}</p>
          <p className="text-xs text-slate-400">{percent}% of total</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-slate-200/60 shadow-sm hover-lift">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-base font-bold text-slate-800">By Category</h3>
          <p className="text-xs text-slate-400 mt-0.5">Spending distribution</p>
        </div>
        <div className="p-2 bg-indigo-50 rounded-xl">
          <PieChartIcon className="w-4 h-4 text-indigo-500" />
        </div>
      </div>
      
      <div className="flex items-center gap-4">
        <div className="w-1/2">
          <ResponsiveContainer width="100%" height={180}>
            <PieChart>
              <Pie
                data={chartData}
                cx="50%"
                cy="50%"
                innerRadius={45}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
                paddingAngle={3}
                strokeWidth={0}
              >
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
        </div>
        
        <div className="w-1/2 space-y-2">
          {chartData.slice(0, 5).map((entry, index) => {
            const percent = total > 0 ? ((entry.value / total) * 100).toFixed(0) : 0;
            return (
              <div key={index} className="flex items-center gap-2.5">
                <div 
                  className="w-2.5 h-2.5 rounded-full flex-shrink-0" 
                  style={{ backgroundColor: COLORS[index % COLORS.length] }}
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-slate-600 truncate">{entry.name}</span>
                    <span className="text-xs font-bold text-slate-800 ml-2">{percent}%</span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-1 mt-1">
                    <div 
                      className="h-1 rounded-full transition-all duration-500" 
                      style={{ width: `${percent}%`, backgroundColor: COLORS[index % COLORS.length] }}
                    />
                  </div>
                </div>
              </div>
            );
          })}
          {chartData.length > 5 && (
            <p className="text-[10px] text-slate-400 font-medium">+{chartData.length - 5} more</p>
          )}
        </div>
      </div>
    </div>
  );
}
