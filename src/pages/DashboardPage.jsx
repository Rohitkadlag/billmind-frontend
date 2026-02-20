import { useState, useEffect } from 'react';
import { DollarSign, FileText, AlertTriangle, Calendar } from 'lucide-react';
import { getSummary, getDueSoon } from '@/api/billsApi';
import StatCard from '@/components/dashboard/StatCard';
import SpendingChart from '@/components/dashboard/SpendingChart';
import CategoryPieChart from '@/components/dashboard/CategoryPieChart';
import DueSoonCard from '@/components/dashboard/DueSoonCard';

export default function DashboardPage() {
  const [summary, setSummary] = useState(null);
  const [dueSoon, setDueSoon] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    setLoading(true);
    setError(null);
    try {
      const [summaryData, dueSoonData] = await Promise.all([
        getSummary(),
        getDueSoon(7),
      ]);
      setSummary(summaryData);
      setDueSoon(dueSoonData);
    } catch (err) {
      setError(err.message);
      console.error('Failed to load dashboard data:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="h-8 w-64 bg-slate-200 rounded animate-pulse" />
        <div className="grid grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-32 bg-slate-200 rounded-xl animate-pulse" />
          ))}
        </div>
        <div className="grid grid-cols-2 gap-4">
          {[1, 2].map((i) => (
            <div key={i} className="h-64 bg-slate-200 rounded-xl animate-pulse" />
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-xl p-6">
        <h3 className="text-lg font-semibold text-red-900 mb-2">Failed to load dashboard</h3>
        <p className="text-red-700 mb-4">{error}</p>
        <button
          onClick={loadDashboardData}
          className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm text-slate-500">Here's your spending overview</p>
      </div>

      <div className="grid grid-cols-4 gap-4">
        <StatCard
          icon={DollarSign}
          label="Total Spent"
          value={`$${summary?.total_amount?.toFixed(2) || '0.00'}`}
        />
        <StatCard
          icon={FileText}
          label="Total Bills"
          value={summary?.total_bills || 0}
        />
        <StatCard
          icon={AlertTriangle}
          label="Anomalies"
          value={summary?.anomaly_count || 0}
          badge={summary?.anomaly_count > 0 ? summary.anomaly_count : null}
          badgeColor="red"
        />
        <StatCard
          icon={Calendar}
          label="Due in 7 Days"
          value={dueSoon?.length || 0}
          badge={dueSoon?.length > 0 ? dueSoon.length : null}
          badgeColor="yellow"
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <SpendingChart data={summary?.monthly || {}} />
        <CategoryPieChart data={summary?.by_category || {}} />
      </div>

      <div>
        <h3 className="text-base font-semibold text-slate-800 mb-4">Due Soon</h3>
        {dueSoon && dueSoon.length > 0 ? (
          <div className="flex gap-4 overflow-x-auto pb-2">
            {dueSoon.map((bill, index) => (
              <DueSoonCard 
                key={index} 
                bill={bill} 
                onUpdate={loadDashboardData}
              />
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-xl border border-slate-200 p-8 text-center">
            <p className="text-slate-500">No bills due soon</p>
          </div>
        )}
      </div>
    </div>
  );
}
