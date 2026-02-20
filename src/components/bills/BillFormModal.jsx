import { useState, useEffect } from 'react';
import { X, Save, Plus } from 'lucide-react';

const CATEGORIES = ['food', 'utilities', 'travel', 'shopping', 'medical', 'entertainment', 'subscription', 'other'];
const STATUSES = ['unpaid', 'paid', 'unknown'];
const CURRENCIES = ['USD', 'EUR', 'GBP', 'INR', 'CAD', 'AUD'];

export default function BillFormModal({ open, onClose, onSubmit, bill = null, loading = false }) {
  const isEdit = !!bill;

  const [form, setForm] = useState({
    vendor: '',
    vendor_address: '',
    bill_date: '',
    due_date: '',
    invoice_number: '',
    total_amount: '',
    subtotal: '',
    tax: '',
    discount: '',
    currency: 'USD',
    category: 'other',
    payment_status: 'unpaid',
    payment_method: '',
  });

  useEffect(() => {
    if (bill) {
      setForm({
        vendor: bill.Vendor || '',
        vendor_address: bill['Vendor Address'] || '',
        bill_date: bill['Bill Date'] || '',
        due_date: bill['Due Date'] || '',
        invoice_number: bill['Invoice Number'] || '',
        total_amount: bill['Total Amount'] || '',
        subtotal: bill.Subtotal || '',
        tax: bill.Tax || '',
        discount: bill.Discount || '',
        currency: bill.Currency || 'USD',
        category: bill.Category || 'other',
        payment_status: bill['Payment Status'] || 'unpaid',
        payment_method: bill['Payment Method'] || '',
      });
    } else {
      setForm({
        vendor: '',
        vendor_address: '',
        bill_date: '',
        due_date: '',
        invoice_number: '',
        total_amount: '',
        subtotal: '',
        tax: '',
        discount: '',
        currency: 'USD',
        category: 'other',
        payment_status: 'unpaid',
        payment_method: '',
      });
    }
  }, [bill, open]);

  const handleChange = (key, value) => {
    setForm(prev => ({ ...prev, [key]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.vendor.trim()) return;

    if (isEdit) {
      const updates = {
        'Vendor': form.vendor,
        'Vendor Address': form.vendor_address,
        'Bill Date': form.bill_date,
        'Due Date': form.due_date,
        'Invoice Number': form.invoice_number,
        'Total Amount': parseFloat(form.total_amount) || 0,
        'Subtotal': parseFloat(form.subtotal) || 0,
        'Tax': parseFloat(form.tax) || 0,
        'Discount': parseFloat(form.discount) || 0,
        'Currency': form.currency,
        'Category': form.category,
        'Payment Status': form.payment_status,
        'Payment Method': form.payment_method,
      };
      onSubmit(bill.ID, updates);
    } else {
      onSubmit({
        ...form,
        total_amount: parseFloat(form.total_amount) || 0,
        subtotal: parseFloat(form.subtotal) || 0,
        tax: parseFloat(form.tax) || 0,
        discount: parseFloat(form.discount) || 0,
      });
    }
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-backdrop" onClick={onClose}>
      <div className="bg-white rounded-2xl max-w-[640px] w-full max-h-[90vh] overflow-y-auto shadow-2xl animate-modal" onClick={(e) => e.stopPropagation()}>
        <div className="sticky top-0 bg-white border-b border-slate-100 p-6 flex items-center justify-between rounded-t-2xl">
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${isEdit ? 'bg-blue-50' : 'gradient-blue shadow-md shadow-blue-500/20'}`}>
              {isEdit ? <Save className="w-5 h-5 text-blue-500" /> : <Plus className="w-5 h-5 text-white" />}
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900">{isEdit ? 'Edit Bill' : 'Create New Bill'}</h2>
              <p className="text-xs text-slate-400">{isEdit ? 'Update bill details' : 'Add a bill manually'}</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-xl transition-colors">
            <X className="w-5 h-5 text-slate-400" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2">
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">Vendor *</label>
              <input
                type="text"
                value={form.vendor}
                onChange={(e) => handleChange('vendor', e.target.value)}
                placeholder="e.g. Amazon, Walmart..."
                required
                className="w-full px-4 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 transition-all bg-slate-50/50 placeholder:text-slate-300"
              />
            </div>

            <div className="col-span-2">
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">Vendor Address</label>
              <input
                type="text"
                value={form.vendor_address}
                onChange={(e) => handleChange('vendor_address', e.target.value)}
                placeholder="123 Main St, City..."
                className="w-full px-4 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 transition-all bg-slate-50/50 placeholder:text-slate-300"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">Bill Date</label>
              <input
                type="date"
                value={form.bill_date}
                onChange={(e) => handleChange('bill_date', e.target.value)}
                className="w-full px-4 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 transition-all bg-slate-50/50"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">Due Date</label>
              <input
                type="date"
                value={form.due_date}
                onChange={(e) => handleChange('due_date', e.target.value)}
                className="w-full px-4 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 transition-all bg-slate-50/50"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">Invoice Number</label>
              <input
                type="text"
                value={form.invoice_number}
                onChange={(e) => handleChange('invoice_number', e.target.value)}
                placeholder="INV-001"
                className="w-full px-4 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 transition-all bg-slate-50/50 placeholder:text-slate-300"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">Payment Method</label>
              <input
                type="text"
                value={form.payment_method}
                onChange={(e) => handleChange('payment_method', e.target.value)}
                placeholder="Credit Card, Cash..."
                className="w-full px-4 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 transition-all bg-slate-50/50 placeholder:text-slate-300"
              />
            </div>
          </div>

          <div className="border-t border-slate-100 pt-5">
            <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-3">Financial Details</h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">Total Amount</label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-sm text-slate-400 font-medium">$</span>
                  <input
                    type="number"
                    step="0.01"
                    value={form.total_amount}
                    onChange={(e) => handleChange('total_amount', e.target.value)}
                    placeholder="0.00"
                    className="w-full pl-8 pr-4 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 transition-all bg-slate-50/50 placeholder:text-slate-300"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">Subtotal</label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-sm text-slate-400 font-medium">$</span>
                  <input
                    type="number"
                    step="0.01"
                    value={form.subtotal}
                    onChange={(e) => handleChange('subtotal', e.target.value)}
                    placeholder="0.00"
                    className="w-full pl-8 pr-4 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 transition-all bg-slate-50/50 placeholder:text-slate-300"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">Tax</label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-sm text-slate-400 font-medium">$</span>
                  <input
                    type="number"
                    step="0.01"
                    value={form.tax}
                    onChange={(e) => handleChange('tax', e.target.value)}
                    placeholder="0.00"
                    className="w-full pl-8 pr-4 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 transition-all bg-slate-50/50 placeholder:text-slate-300"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">Discount</label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-sm text-slate-400 font-medium">$</span>
                  <input
                    type="number"
                    step="0.01"
                    value={form.discount}
                    onChange={(e) => handleChange('discount', e.target.value)}
                    placeholder="0.00"
                    className="w-full pl-8 pr-4 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 transition-all bg-slate-50/50 placeholder:text-slate-300"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-slate-100 pt-5">
            <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-3">Classification</h3>
            <div className="grid grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">Category</label>
                <select
                  value={form.category}
                  onChange={(e) => handleChange('category', e.target.value)}
                  className="w-full px-4 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 transition-all bg-slate-50/50 capitalize"
                >
                  {CATEGORIES.map(cat => (
                    <option key={cat} value={cat} className="capitalize">{cat}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">Status</label>
                <select
                  value={form.payment_status}
                  onChange={(e) => handleChange('payment_status', e.target.value)}
                  className="w-full px-4 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 transition-all bg-slate-50/50 capitalize"
                >
                  {STATUSES.map(status => (
                    <option key={status} value={status} className="capitalize">{status}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">Currency</label>
                <select
                  value={form.currency}
                  onChange={(e) => handleChange('currency', e.target.value)}
                  className="w-full px-4 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 transition-all bg-slate-50/50"
                >
                  {CURRENCIES.map(cur => (
                    <option key={cur} value={cur}>{cur}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-100 rounded-xl transition-all"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading || !form.vendor.trim()}
              className="px-6 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-blue-500 to-indigo-500 rounded-xl hover:from-blue-600 hover:to-indigo-600 transition-all duration-200 disabled:opacity-50 shadow-md shadow-blue-500/20 flex items-center gap-2"
            >
              {isEdit ? <Save className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
              {loading ? 'Saving...' : isEdit ? 'Save Changes' : 'Create Bill'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
