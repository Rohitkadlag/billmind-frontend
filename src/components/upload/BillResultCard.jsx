import { useState } from 'react';
import { CheckCircle, AlertTriangle, XCircle, ChevronDown, ChevronUp } from 'lucide-react';
import { format, parseISO } from 'date-fns';

export default function BillResultCard({ result, onReset }) {
  const [showLineItems, setShowLineItems] = useState(false);

  if (!result) return null;

  const { bill_data, anomaly_report } = result;
  const recommendation = anomaly_report?.recommendation?.toLowerCase() || 'review';

  const headerConfig = {
    approve: { bg: 'bg-green-500', icon: CheckCircle, text: '✅ Bill Processed Successfully' },
    review: { bg: 'bg-yellow-500', icon: AlertTriangle, text: '⚠️ Review Required' },
    reject: { bg: 'bg-red-500', icon: XCircle, text: '❌ Flagged' },
  };

  const config = headerConfig[recommendation] || headerConfig.review;
  const riskScore = anomaly_report?.risk_score || 0;

  return (
    <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
      <div className={`${config.bg} text-white px-6 py-4`}>
        <div className="flex items-center gap-2">
          <config.icon className="w-5 h-5" />
          <span className="font-semibold">{config.text}</span>
        </div>
      </div>

      <div className="p-6 space-y-6">
        <div className="grid grid-cols-2 gap-6">
          <div className="space-y-4">
            <div>
              <label className="text-xs font-medium text-slate-500 uppercase">Vendor</label>
              <p className="text-xl font-bold text-slate-900 mt-1">{bill_data?.vendor_name || 'Unknown'}</p>
            </div>

            <div>
              <label className="text-xs font-medium text-slate-500 uppercase">Invoice Number</label>
              <p className="text-sm text-slate-700 mt-1">{bill_data?.invoice_number || 'N/A'}</p>
            </div>

            <div>
              <label className="text-xs font-medium text-slate-500 uppercase">Bill Date</label>
              <p className="text-sm text-slate-700 mt-1">
                {bill_data?.bill_date ? format(parseISO(bill_data.bill_date), 'MMM dd, yyyy') : 'N/A'}
              </p>
            </div>

            <div>
              <label className="text-xs font-medium text-slate-500 uppercase">Due Date</label>
              <p className="text-sm text-slate-700 mt-1">
                {bill_data?.due_date ? format(parseISO(bill_data.due_date), 'MMM dd, yyyy') : 'N/A'}
              </p>
            </div>

            <div className="flex gap-2">
              <span className="px-2 py-1 bg-slate-100 text-slate-700 border border-slate-200 rounded-md text-xs font-medium capitalize">
                {bill_data?.category || 'other'}
              </span>
              <span className="px-2 py-1 bg-green-50 text-green-700 border border-green-200 rounded-md text-xs font-medium capitalize">
                {bill_data?.payment_status || 'unknown'}
              </span>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="text-xs font-medium text-slate-500 uppercase">Financial Details</label>
              <div className="mt-2 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-600">Subtotal:</span>
                  <span className="text-slate-800">${bill_data?.subtotal?.toFixed(2) || '0.00'}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-600">Tax:</span>
                  <span className="text-slate-800">${bill_data?.tax_amount?.toFixed(2) || '0.00'}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-600">Discount:</span>
                  <span className="text-slate-800">${bill_data?.discount_amount?.toFixed(2) || '0.00'}</span>
                </div>
                <div className="flex justify-between pt-2 border-t border-slate-200">
                  <span className="font-semibold text-slate-900">Total:</span>
                  <span className="text-2xl font-bold text-blue-600">
                    ${bill_data?.total_amount?.toFixed(2) || '0.00'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {bill_data?.line_items && bill_data.line_items.length > 0 && (
          <div className="border-t border-slate-200 pt-4">
            <button
              onClick={() => setShowLineItems(!showLineItems)}
              className="flex items-center gap-2 text-sm font-medium text-slate-700 hover:text-slate-900"
            >
              {showLineItems ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              Line Items
            </button>

            {showLineItems && (
              <div className="mt-3 overflow-x-auto">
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
                    {bill_data.line_items.map((item, index) => (
                      <tr key={index}>
                        <td className="px-3 py-2 text-slate-700">{item.description}</td>
                        <td className="px-3 py-2 text-right text-slate-700">{item.quantity}</td>
                        <td className="px-3 py-2 text-right text-slate-700">${item.unit_price?.toFixed(2)}</td>
                        <td className="px-3 py-2 text-right text-slate-700">${item.total?.toFixed(2)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        <div className="border-t border-slate-200 pt-4">
          <h4 className="text-sm font-semibold text-slate-800 mb-3">Anomaly Report</h4>
          
          <div className="space-y-3">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-slate-600">Risk Score:</span>
                <span className="text-sm font-medium text-slate-900">{riskScore}/100</span>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-2">
                <div
                  className={`h-2 rounded-full ${
                    riskScore < 30 ? 'bg-green-500' : riskScore < 70 ? 'bg-yellow-500' : 'bg-red-500'
                  }`}
                  style={{ width: `${riskScore}%` }}
                />
              </div>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-600">Recommendation:</span>
              <span className={`px-2 py-1 rounded-md text-xs font-medium border ${
                recommendation === 'approve'
                  ? 'bg-green-50 text-green-700 border-green-200'
                  : recommendation === 'reject'
                  ? 'bg-red-50 text-red-700 border-red-200'
                  : 'bg-yellow-50 text-yellow-700 border-yellow-200'
              } capitalize`}>
                {recommendation}
              </span>
            </div>

            {anomaly_report?.rule_violations && anomaly_report.rule_violations.length > 0 && (
              <div className="mt-3">
                <span className="text-xs font-medium text-slate-600 uppercase">Violations:</span>
                <div className="flex flex-wrap gap-2 mt-2">
                  {anomaly_report.rule_violations.map((violation, index) => (
                    <span key={index} className="px-2 py-1 bg-red-50 text-red-700 border border-red-200 rounded-md text-xs">
                      {violation}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="px-6 pb-6">
        <button
          onClick={onReset}
          className="w-full px-4 py-3 border-2 border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors font-medium"
        >
          Upload Another Bill
        </button>
      </div>
    </div>
  );
}
