import { X } from 'lucide-react';
import { format, parseISO } from 'date-fns';

export default function BillDetailDialog({ bill, open, onClose }) {
  if (!open || !bill) return null;

  const riskScore = bill['Risk Score'] || 0;
  const hasRisk = riskScore > 0;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4" onClick={onClose}>
      <div className="bg-white rounded-xl max-w-[600px] w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
        <div className="sticky top-0 bg-white border-b border-slate-200 p-6 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-slate-900">{bill.Vendor || 'Unknown Vendor'}</h2>
            <p className="text-sm text-slate-500 mt-1">Invoice: {bill['Invoice Number'] || 'N/A'}</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-slate-400" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-medium text-slate-500 uppercase">Bill Date</label>
              <p className="text-sm text-slate-800 mt-1">
                {bill['Bill Date'] ? format(parseISO(bill['Bill Date']), 'MMM dd, yyyy') : 'N/A'}
              </p>
            </div>
            <div>
              <label className="text-xs font-medium text-slate-500 uppercase">Due Date</label>
              <p className="text-sm text-slate-800 mt-1">
                {bill['Due Date'] ? format(parseISO(bill['Due Date']), 'MMM dd, yyyy') : 'N/A'}
              </p>
            </div>
            <div>
              <label className="text-xs font-medium text-slate-500 uppercase">Category</label>
              <p className="text-sm text-slate-800 mt-1 capitalize">{bill.Category || 'other'}</p>
            </div>
            <div>
              <label className="text-xs font-medium text-slate-500 uppercase">Status</label>
              <p className="text-sm text-slate-800 mt-1 capitalize">{bill['Payment Status'] || 'unknown'}</p>
            </div>
            <div>
              <label className="text-xs font-medium text-slate-500 uppercase">Currency</label>
              <p className="text-sm text-slate-800 mt-1">{bill.Currency || 'USD'}</p>
            </div>
            <div>
              <label className="text-xs font-medium text-slate-500 uppercase">Payment Method</label>
              <p className="text-sm text-slate-800 mt-1">{bill['Payment Method'] || 'N/A'}</p>
            </div>
          </div>

          <div className="border-t border-slate-200 pt-4">
            <h3 className="text-sm font-semibold text-slate-800 mb-3">Financial Details</h3>
            <div className="space-y-2 bg-slate-50 p-4 rounded-lg">
              <div className="flex justify-between text-sm">
                <span className="text-slate-600">Subtotal:</span>
                <span className="text-slate-800">${bill.Subtotal?.toFixed(2) || '0.00'}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-600">Tax:</span>
                <span className="text-slate-800">${bill.Tax?.toFixed(2) || '0.00'}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-600">Discount:</span>
                <span className="text-slate-800">${bill.Discount?.toFixed(2) || '0.00'}</span>
              </div>
              <div className="flex justify-between pt-2 border-t border-slate-200">
                <span className="font-semibold text-slate-900">Total:</span>
                <span className="font-bold text-lg text-slate-900">${bill['Total Amount']?.toFixed(2) || '0.00'}</span>
              </div>
            </div>
          </div>

          {bill['Line Items'] && bill['Line Items'] !== '[]' && (
            <div className="border-t border-slate-200 pt-4">
              <h3 className="text-sm font-semibold text-slate-800 mb-3">Line Items</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-slate-50 border-b border-slate-200">
                    <tr>
                      <th className="px-3 py-2 text-left text-xs font-medium text-slate-500 uppercase">Description</th>
                      <th className="px-3 py-2 text-right text-xs font-medium text-slate-500 uppercase">Qty</th>
                      <th className="px-3 py-2 text-right text-xs font-medium text-slate-500 uppercase">Price</th>
                      <th className="px-3 py-2 text-right text-xs font-medium text-slate-500 uppercase">Total</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    <tr>
                      <td colSpan="4" className="px-3 py-2 text-xs text-slate-500">No line items available</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {hasRisk && (
            <div className="border-t border-slate-200 pt-4">
              <h3 className="text-sm font-semibold text-slate-800 mb-3">Risk Assessment</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-600">Risk Score:</span>
                  <span className={`px-2 py-1 rounded-md text-xs font-medium border ${
                    riskScore < 30 
                      ? 'bg-green-50 text-green-700 border-green-200'
                      : riskScore < 70
                      ? 'bg-yellow-50 text-yellow-700 border-yellow-200'
                      : 'bg-red-50 text-red-700 border-red-200'
                  }`}>
                    {riskScore}/100
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-600">Recommendation:</span>
                  <span className="px-2 py-1 rounded-md text-xs font-medium border bg-slate-50 text-slate-700 border-slate-200 capitalize">
                    {bill.Recommendation || 'review'}
                  </span>
                </div>
                {bill['Rule Violations'] && bill['Rule Violations'] !== '' && (
                  <div className="mt-3">
                    <span className="text-xs font-medium text-slate-600 uppercase">Violations:</span>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {bill['Rule Violations'].split(',').map((violation, index) => (
                        <span key={index} className="px-2 py-1 bg-red-50 text-red-700 border border-red-200 rounded-md text-xs">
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
