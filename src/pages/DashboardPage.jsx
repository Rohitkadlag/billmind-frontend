import { useState, useEffect } from 'react';
import { DollarSign, FileText, AlertTriangle, Calendar, Clock, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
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
        <div className="h-10 w-72 bg-slate-200/60 rounded-xl animate-pulse" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-36 bg-slate-200/60 rounded-2xl animate-pulse" />
          ))}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {[1, 2].map((i) => (
            <div key={i} className="h-72 bg-slate-200/60 rounded-2xl animate-pulse" />
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50/80 backdrop-blur-sm border border-red-200/60 rounded-2xl p-8">
        <h3 className="text-lg font-bold text-red-900 mb-2">Failed to load dashboard</h3>
        <p className="text-red-600 text-sm mb-4">{error}</p>
        <button
          onClick={loadDashboardData}
          className="px-5 py-2.5 bg-red-500 text-white rounded-xl hover:bg-red-600 transition-all duration-200 font-semibold text-sm shadow-sm shadow-red-500/20"
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">Dashboard</h2>
        <p className="text-sm text-slate-400 mt-1">Your financial overview at a glance</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          icon={DollarSign}
          label="Total Spent"
          value={`$${summary?.total_amount?.toFixed(2) || '0.00'}`}
          gradient="blue"
        />
        <StatCard
          icon={FileText}
          label="Total Bills"
          value={summary?.total_bills || 0}
          gradient="emerald"
        />
        <StatCard
          icon={AlertTriangle}
          label="Anomalies"
          value={summary?.anomaly_count || 0}
          badge={summary?.anomaly_count > 0 ? summary.anomaly_count : null}
          badgeColor="red"
          gradient="rose"
        />
        <StatCard
          icon={Calendar}
          label="Due in 7 Days"
          value={dueSoon?.length || 0}
          badge={dueSoon?.length > 0 ? dueSoon.length : null}
          badgeColor="yellow"
          gradient="amber"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <SpendingChart data={summary?.monthly || {}} />
        <CategoryPieChart data={summary?.by_category || {}} />
      </div>

      <div>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Clock className="w-5 h-5 text-amber-500" />
            <h3 className="text-base font-bold text-slate-800">Due Soon</h3>
          </div>
          <Link 
            to="/bills" 
            className="flex items-center gap-1 text-xs font-semibold text-blue-500 hover:text-blue-600 transition-colors"
          >
            View all bills
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
        {dueSoon && dueSoon.length > 0 ? (
          <div className="flex gap-4 overflow-x-auto pb-2 -mx-1 px-1">
            {dueSoon.map((bill, index) => (
              <DueSoonCard 
                key={index} 
                bill={bill} 
                onUpdate={loadDashboardData}
              />
            ))}
          </div>
        ) : (
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-slate-200/60 p-10 text-center">
            <div className="w-12 h-12 bg-emerald-50 rounded-2xl flex items-center justify-center mx-auto mb-3">
              <Calendar className="w-6 h-6 text-emerald-500" />
            </div>
            <p className="text-sm font-semibold text-slate-700">All caught up!</p>
            <p className="text-xs text-slate-400 mt-1">No bills due in the next 7 days</p>
          </div>
        )}
      </div>
    </div>
  );
}
