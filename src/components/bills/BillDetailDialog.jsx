import { X, Pencil, Trash2, Shield, CreditCard } from 'lucide-react';
import { format, parseISO } from 'date-fns';

export default function BillDetailDialog({ bill, open, onClose, onEdit, onDelete }) {
  if (!open || !bill) return null;

  const riskScore = bill['Risk Score'] || 0;
  const hasRisk = riskScore > 0;

  const getStatusStyle = (status) => {
    const styles = {
      paid: 'bg-emerald-50 text-emerald-700 border-emerald-200',
      unpaid: 'bg-red-50 text-red-700 border-red-200',
      unknown: 'bg-slate-50 text-slate-600 border-slate-200',
    };
    return styles[status?.toLowerCase()] || styles.unknown;
  };

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-backdrop" onClick={onClose}>
      <div className="bg-white rounded-2xl max-w-[600px] w-full max-h-[90vh] overflow-y-auto shadow-2xl animate-modal" onClick={(e) => e.stopPropagation()}>
        <div className="sticky top-0 bg-white border-b border-slate-100 p-6 flex items-center justify-between rounded-t-2xl">
          <div>
            <h2 className="text-xl font-bold text-slate-900">{bill.Vendor || 'Unknown Vendor'}</h2>
            <p className="text-xs text-slate-400 mt-1">Invoice: {bill['Invoice Number'] || 'N/A'}</p>
          </div>
          <div className="flex items-center gap-1.5">
            {onEdit && (
              <button
                onClick={() => onEdit(bill)}
                className="p-2 hover:bg-blue-50 rounded-xl transition-colors group"
                title="Edit bill"
              >
                <Pencil className="w-4 h-4 text-slate-400 group-hover:text-blue-500" />
              </button>
            )}
            {onDelete && (
              <button
                onClick={() => onDelete(bill)}
                className="p-2 hover:bg-red-50 rounded-xl transition-colors group"
                title="Delete bill"
              >
                <Trash2 className="w-4 h-4 text-slate-400 group-hover:text-red-500" />
              </button>
            )}
            <button
              onClick={onClose}
              className="p-2 hover:bg-slate-100 rounded-xl transition-colors"
            >
              <X className="w-5 h-5 text-slate-400" />
            </button>
          </div>
        </div>

        <div className="p-6 space-y-6">
          <div className="flex items-center gap-3">
            <span className="text-3xl font-extrabold text-slate-900 tracking-tight">
              ${bill['Total Amount']?.toFixed(2) || '0.00'}
            </span>
            <span className={`px-2.5 py-1 rounded-lg text-xs font-bold border ${getStatusStyle(bill['Payment Status'])} capitalize`}>
              {bill['Payment Status'] || 'unknown'}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-slate-50/80 rounded-xl p-3">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Bill Date</label>
              <p className="text-sm font-semibold text-slate-800 mt-1">
                {bill['Bill Date'] ? format(parseISO(bill['Bill Date']), 'MMM dd, yyyy') : 'N/A'}
              </p>
            </div>
            <div className="bg-slate-50/80 rounded-xl p-3">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Due Date</label>
              <p className="text-sm font-semibold text-slate-800 mt-1">
                {bill['Due Date'] ? format(parseISO(bill['Due Date']), 'MMM dd, yyyy') : 'N/A'}
              </p>
            </div>
            <div className="bg-slate-50/80 rounded-xl p-3">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Category</label>
              <p className="text-sm font-semibold text-slate-800 mt-1 capitalize">{bill.Category || 'other'}</p>
            </div>
            <div className="bg-slate-50/80 rounded-xl p-3">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Currency</label>
              <p className="text-sm font-semibold text-slate-800 mt-1">{bill.Currency || 'USD'}</p>
            </div>
          </div>

          <div className="border-t border-slate-100 pt-5">
            <div className="flex items-center gap-2 mb-3">
              <CreditCard className="w-4 h-4 text-slate-400" />
              <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wider">Financial Breakdown</h3>
            </div>
            <div className="space-y-2.5 bg-gradient-to-br from-slate-50 to-blue-50/30 p-4 rounded-xl border border-slate-100">
              <div className="flex justify-between text-sm">
                <span className="text-slate-500 font-medium">Subtotal</span>
                <span className="text-slate-800 font-semibold">${bill.Subtotal?.toFixed(2) || '0.00'}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-500 font-medium">Tax</span>
                <span className="text-slate-800 font-semibold">${bill.Tax?.toFixed(2) || '0.00'}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-500 font-medium">Discount</span>
                <span className="text-emerald-600 font-semibold">-${bill.Discount?.toFixed(2) || '0.00'}</span>
              </div>
              <div className="flex justify-between pt-2.5 border-t border-slate-200/60">
                <span className="font-bold text-slate-900">Total</span>
                <span className="font-extrabold text-xl text-slate-900">${bill['Total Amount']?.toFixed(2) || '0.00'}</span>
              </div>
            </div>
          </div>

          {bill['Payment Method'] && (
            <div className="flex items-center gap-2 text-sm">
              <span className="text-slate-400 font-medium">Payment Method:</span>
              <span className="text-slate-700 font-semibold">{bill['Payment Method']}</span>
            </div>
          )}

          {hasRisk && (
            <div className="border-t border-slate-100 pt-5">
              <div className="flex items-center gap-2 mb-3">
                <Shield className="w-4 h-4 text-slate-400" />
                <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wider">Risk Assessment</h3>
              </div>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-500 font-medium">Risk Score</span>
                  <div className="flex items-center gap-2">
                    <div className="w-24 bg-slate-100 rounded-full h-2">
                      <div 
                        className={`h-2 rounded-full ${riskScore < 30 ? 'bg-emerald-500' : riskScore < 70 ? 'bg-amber-500' : 'bg-red-500'}`}
                        style={{ width: `${Math.min(riskScore, 100)}%` }}
                      />
                    </div>
                    <span className={`px-2 py-0.5 rounded-lg text-xs font-bold ${
                      riskScore < 30 
                        ? 'bg-emerald-50 text-emerald-700'
                        : riskScore < 70
                        ? 'bg-amber-50 text-amber-700'
                        : 'bg-red-50 text-red-700'
                    }`}>
                      {riskScore}/100
                    </span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-500 font-medium">Recommendation</span>
                  <span className="px-2.5 py-1 rounded-lg text-xs font-bold bg-slate-100 text-slate-700 capitalize">
                    {bill.Recommendation || 'review'}
                  </span>
                </div>
                {bill['Rule Violations'] && bill['Rule Violations'] !== '' && (
                  <div className="mt-3">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Violations</span>
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      {bill['Rule Violations'].split(',').map((violation, index) => (
                        <span key={index} className="px-2.5 py-1 bg-red-50 text-red-600 border border-red-100 rounded-lg text-xs font-semibold">
                          {violation.trim()}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
