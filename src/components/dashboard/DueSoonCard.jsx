import { useState } from 'react';
import { format, differenceInDays } from 'date-fns';
import { updateBillStatus } from '@/api/billsApi';

export default function DueSoonCard({ bill, onUpdate }) {
  const [loading, setLoading] = useState(false);

  const dueDate = bill['Due Date'] ? new Date(bill['Due Date']) : null;
  const today = new Date();
  const daysRemaining = dueDate ? differenceInDays(dueDate, today) : null;
  
  const isOverdue = daysRemaining !== null && daysRemaining < 0;
  const isUrgent = daysRemaining !== null && daysRemaining >= 0 && daysRemaining <= 3;

  const cardStyle = isOverdue 
    ? 'border-red-300 bg-red-50'
    : isUrgent 
    ? 'border-yellow-300 bg-yellow-50'
    : 'border-slate-200 bg-white';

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
    <div className={`rounded-xl border p-4 min-w-[200px] flex-shrink-0 ${cardStyle}`}>
      <div className="mb-3">
        <h4 className="font-semibold text-slate-800 mb-1">{bill.Vendor || 'Unknown'}</h4>
        <p className="text-2xl font-bold text-slate-900">
          ${bill['Total Amount']?.toFixed(2) || '0.00'}
        </p>
      </div>

      <div className="space-y-1 mb-3">
        <p className="text-sm text-slate-600">
          Due: {dueDate ? format(dueDate, 'MMM dd, yyyy') : 'N/A'}
        </p>
        {daysRemaining !== null && (
          <p className={`text-sm font-medium ${
            isOverdue ? 'text-red-700' : isUrgent ? 'text-yellow-700' : 'text-slate-600'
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
        className="w-full px-3 py-1.5 text-sm border border-slate-300 rounded-lg hover:bg-white transition-colors disabled:opacity-50"
      >
        {loading ? 'Updating...' : 'Mark as Paid'}
      </button>
    </div>
  );
}
