import { useState } from 'react';
import { CheckCircle, AlertTriangle, XCircle, ChevronDown, ChevronUp, Shield, RotateCcw } from 'lucide-react';
import { format, parseISO } from 'date-fns';

export default function BillResultCard({ result, onReset }) {
  const [showLineItems, setShowLineItems] = useState(false);

  if (!result) return null;

  const { bill_data, anomaly_report } = result;
  const recommendation = anomaly_report?.recommendation?.toLowerCase() || 'review';

  const headerConfig = {
    approve: { gradient: 'gradient-emerald', icon: CheckCircle, text: 'Bill Processed Successfully', subtitle: 'No issues detected' },
    review: { gradient: 'gradient-amber', icon: AlertTriangle, text: 'Review Required', subtitle: 'Some anomalies detected' },
    reject: { gradient: 'gradient-rose', icon: XCircle, text: 'Bill Flagged', subtitle: 'Significant issues found' },
  };

  const config = headerConfig[recommendation] || headerConfig.review;
  const riskScore = anomaly_report?.risk_score || 0;

  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-slate-200/60 overflow-hidden shadow-sm">
      <div className={`${config.gradient} text-white px-6 py-5 relative overflow-hidden`}>
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-12 translate-x-12" />
        <div className="relative z-10 flex items-center gap-3">
          <div className="p-2 bg-white/20 rounded-xl">
            <config.icon className="w-5 h-5" />
          </div>
          <div>
            <span className="font-bold text-lg">{config.text}</span>
            <p className="text-sm text-white/70">{config.subtitle}</p>
          </div>
        </div>
      </div>

      <div className="p-6 space-y-6">
        <div className="grid grid-cols-2 gap-6">
          <div className="space-y-4">
            <div>
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Vendor</label>
              <p className="text-xl font-extrabold text-slate-900 mt-1 tracking-tight">{bill_data?.vendor_name || 'Unknown'}</p>
            </div>

            <div className="bg-slate-50/80 rounded-xl p-3">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Invoice Number</label>
              <p className="text-sm font-semibold text-slate-700 mt-1">{bill_data?.invoice_number || 'N/A'}</p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="bg-slate-50/80 rounded-xl p-3">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Bill Date</label>
                <p className="text-sm font-semibold text-slate-700 mt-1">
                  {bill_data?.bill_date ? format(parseISO(bill_data.bill_date), 'MMM dd, yyyy') : 'N/A'}
                </p>
              </div>
              <div className="bg-slate-50/80 rounded-xl p-3">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Due Date</label>
                <p className="text-sm font-semibold text-slate-700 mt-1">
                  {bill_data?.due_date ? format(parseISO(bill_data.due_date), 'MMM dd, yyyy') : 'N/A'}
                </p>
              </div>
            </div>

            <div className="flex gap-2">
              <span className="px-2.5 py-1 bg-blue-50 text-blue-700 rounded-lg text-[11px] font-bold capitalize">
                {bill_data?.category || 'other'}
              </span>
              <span className="px-2.5 py-1 bg-emerald-50 text-emerald-700 rounded-lg text-[11px] font-bold capitalize">
                {bill_data?.payment_status || 'unknown'}
              </span>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Financial Details</label>
              <div className="mt-2 space-y-2.5 bg-gradient-to-br from-slate-50 to-blue-50/30 p-4 rounded-xl border border-slate-100">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500 font-medium">Subtotal</span>
                  <span className="text-slate-800 font-semibold">${bill_data?.subtotal?.toFixed(2) || '0.00'}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500 font-medium">Tax</span>
                  <span className="text-slate-800 font-semibold">${bill_data?.tax_amount?.toFixed(2) || '0.00'}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500 font-medium">Discount</span>
                  <span className="text-emerald-600 font-semibold">-${bill_data?.discount_amount?.toFixed(2) || '0.00'}</span>
                </div>
                <div className="flex justify-between pt-2.5 border-t border-slate-200/60">
                  <span className="font-bold text-slate-900">Total</span>
                  <span className="text-2xl font-extrabold text-slate-900 tracking-tight">
                    ${bill_data?.total_amount?.toFixed(2) || '0.00'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {bill_data?.line_items && bill_data.line_items.length > 0 && (
          <div className="border-t border-slate-100 pt-4">
            <button
              onClick={() => setShowLineItems(!showLineItems)}
              className="flex items-center gap-2 text-sm font-bold text-slate-700 hover:text-slate-900 transition-colors"
            >
              {showLineItems ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              Line Items ({bill_data.line_items.length})
            </button>

            {showLineItems && (
              <div className="mt-3 overflow-x-auto rounded-xl border border-slate-100">
                <table className="w-full text-sm">
                  <thead className="bg-slate-50/80">
                    <tr>
                      <th className="px-3 py-2.5 text-left text-[10px] font-bold text-slate-400 uppercase tracking-widest">Description</th>
                      <th className="px-3 py-2.5 text-right text-[10px] font-bold text-slate-400 uppercase tracking-widest">Qty</th>
                      <th className="px-3 py-2.5 text-right text-[10px] font-bold text-slate-400 uppercase tracking-widest">Price</th>
                      <th className="px-3 py-2.5 text-right text-[10px] font-bold text-slate-400 uppercase tracking-widest">Total</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50">
                    {bill_data.line_items.map((item, index) => (
                      <tr key={index}>
                        <td className="px-3 py-2.5 text-slate-700 font-medium">{item.description}</td>
                        <td className="px-3 py-2.5 text-right text-slate-600">{item.quantity}</td>
                        <td className="px-3 py-2.5 text-right text-slate-600">${item.unit_price?.toFixed(2)}</td>
                        <td className="px-3 py-2.5 text-right text-slate-800 font-semibold">${item.total?.toFixed(2)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        <div className="border-t border-slate-100 pt-5">
          <div className="flex items-center gap-2 mb-4">
            <Shield className="w-4 h-4 text-slate-400" />
            <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider">Anomaly Report</h4>
          </div>
          
          <div className="space-y-3">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-slate-500 font-medium">Risk Score</span>
                <span className={`px-2 py-0.5 rounded-lg text-xs font-bold ${
                  riskScore < 30 ? 'bg-emerald-50 text-emerald-700' : riskScore < 70 ? 'bg-amber-50 text-amber-700' : 'bg-red-50 text-red-700'
                }`}>{riskScore}/100</span>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-2">
                <div
                  className={`h-2 rounded-full transition-all ${
                    riskScore < 30 ? 'bg-emerald-500' : riskScore < 70 ? 'bg-amber-500' : 'bg-red-500'
                  }`}
                  style={{ width: `${riskScore}%` }}
                />
              </div>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-500 font-medium">Recommendation</span>
              <span className={`px-2.5 py-1 rounded-lg text-xs font-bold ${
                recommendation === 'approve'
                  ? 'bg-emerald-50 text-emerald-700'
                  : recommendation === 'reject'
                  ? 'bg-red-50 text-red-700'
                  : 'bg-amber-50 text-amber-700'
              } capitalize`}>
                {recommendation}
              </span>
            </div>

            {anomaly_report?.rule_violations && anomaly_report.rule_violations.length > 0 && (
              <div className="mt-3">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Violations</span>
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {anomaly_report.rule_violations.map((violation, index) => (
                    <span key={index} className="px-2.5 py-1 bg-red-50 text-red-600 border border-red-100 rounded-lg text-xs font-semibold">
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
          className="w-full flex items-center justify-center gap-2 px-4 py-3 border-2 border-slate-200 text-slate-600 rounded-xl hover:bg-slate-50 hover:border-slate-300 transition-all duration-200 font-semibold text-sm"
        >
          <RotateCcw className="w-4 h-4" />
          Upload Another Bill
        </button>
      </div>
    </div>
  );
}
