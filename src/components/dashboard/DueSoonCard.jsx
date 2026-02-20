import { useState } from 'react';
import { format, differenceInDays } from 'date-fns';
import { Clock, CheckCircle2, AlertCircle } from 'lucide-react';
import { updateBillStatus } from '@/api/billsApi';

export default function DueSoonCard({ bill, onUpdate }) {
  const [loading, setLoading] = useState(false);

  const dueDate = bill['Due Date'] ? new Date(bill['Due Date']) : null;
  const today = new Date();
  const daysRemaining = dueDate ? differenceInDays(dueDate, today) : null;
  
  const isOverdue = daysRemaining !== null && daysRemaining < 0;
  const isUrgent = daysRemaining !== null && daysRemaining >= 0 && daysRemaining <= 3;

  const cardStyle = isOverdue 
    ? 'border-red-200/80 bg-gradient-to-br from-red-50 to-rose-50'
    : isUrgent 
    ? 'border-amber-200/80 bg-gradient-to-br from-amber-50 to-yellow-50'
    : 'border-slate-200/60 bg-white/80';

  const handleMarkAsPaid = async () => {
    setLoading(true);
    try {
      await updateBillStatus(bill.ID, 'paid');
      if (onUpdate) onUpdate();
    } catch (error) {
      console.error('Failed to update bill status:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={`rounded-2xl border p-5 min-w-[220px] flex-shrink-0 backdrop-blur-sm hover-lift ${cardStyle}`}>
      <div className="flex items-start justify-between mb-3">
        <h4 className="font-bold text-slate-800 text-sm">{bill.Vendor || 'Unknown'}</h4>
        {isOverdue ? (
          <AlertCircle className="w-4 h-4 text-red-500 flex-shrink-0" />
        ) : (
          <Clock className="w-4 h-4 text-slate-400 flex-shrink-0" />
        )}
      </div>

      <p className="text-2xl font-extrabold text-slate-900 tracking-tight">
        ${bill['Total Amount']?.toFixed(2) || '0.00'}
      </p>

      <div className="space-y-1 mt-3 mb-4">
        <p className="text-xs text-slate-500 font-medium">
          Due: {dueDate ? format(dueDate, 'MMM dd, yyyy') : 'N/A'}
        </p>
        {daysRemaining !== null && (
          <p className={`text-xs font-bold ${
            isOverdue ? 'text-red-600' : isUrgent ? 'text-amber-600' : 'text-slate-500'
          }`}>
            {isOverdue 
              ? `${Math.abs(daysRemaining)} days overdue` 
              : `${daysRemaining} days remaining`
            }
          </p>
        )}
      </div>

      <button
        onClick={handleMarkAsPaid}
        disabled={loading}
        className="w-full flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold bg-emerald-500 text-white rounded-xl hover:bg-emerald-600 transition-all duration-200 disabled:opacity-50 shadow-sm shadow-emerald-500/20"
      >
        <CheckCircle2 className="w-3.5 h-3.5" />
        {loading ? 'Updating...' : 'Mark as Paid'}
      </button>
    </div>
  );
}
