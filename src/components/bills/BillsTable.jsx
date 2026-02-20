import { useState } from 'react';
import { format, parseISO, isPast } from 'date-fns';
import { Eye, FileX, ChevronUp, ChevronDown, Pencil, Trash2, ChevronLeft, ChevronRight } from 'lucide-react';

const ITEMS_PER_PAGE = 10;

export default function BillsTable({ bills, onViewDetails, onEdit, onDelete }) {
  const [sortField, setSortField] = useState('Bill Date');
  const [sortDirection, setSortDirection] = useState('desc');
  const [currentPage, setCurrentPage] = useState(1);

  const handleSort = (field) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
    setCurrentPage(1);
  };

  const sortedBills = [...(bills || [])].sort((a, b) => {
    let aVal = a[sortField];
    let bVal = b[sortField];

    if (sortField === 'Total Amount' || sortField === 'Risk Score') {
      aVal = parseFloat(aVal) || 0;
      bVal = parseFloat(bVal) || 0;
    } else if (sortField === 'Bill Date' || sortField === 'Due Date') {
      aVal = aVal ? new Date(aVal).getTime() : 0;
      bVal = bVal ? new Date(bVal).getTime() : 0;
    }

    if (aVal < bVal) return sortDirection === 'asc' ? -1 : 1;
    if (aVal > bVal) return sortDirection === 'asc' ? 1 : -1;
    return 0;
  });

  const totalPages = Math.ceil(sortedBills.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const endIndex = startIndex + ITEMS_PER_PAGE;
  const paginatedBills = sortedBills.slice(startIndex, endIndex);

  const getCategoryBadge = (category) => {
    const colors = {
      food: 'bg-emerald-50 text-emerald-700',
      utilities: 'bg-blue-50 text-blue-700',
      travel: 'bg-violet-50 text-violet-700',
      shopping: 'bg-pink-50 text-pink-700',
      medical: 'bg-red-50 text-red-700',
      entertainment: 'bg-orange-50 text-orange-700',
      subscription: 'bg-cyan-50 text-cyan-700',
      other: 'bg-slate-50 text-slate-600',
    };
    const color = colors[category?.toLowerCase()] || colors.other;
    return (
      <span className={`px-2.5 py-1 rounded-lg text-[11px] font-bold ${color} capitalize`}>
        {category || 'other'}
      </span>
    );
  };

  const getStatusBadge = (status) => {
    const styles = {
      paid: 'bg-emerald-50 text-emerald-700',
      unpaid: 'bg-red-50 text-red-600',
      unknown: 'bg-slate-100 text-slate-500',
    };
    const style = styles[status?.toLowerCase()] || styles.unknown;
    return (
      <span className={`px-2.5 py-1 rounded-lg text-[11px] font-bold ${style} capitalize`}>
        {status || 'unknown'}
      </span>
    );
  };

  const getRiskBar = (score) => {
    const width = Math.min(score || 0, 100);
    const color = score < 30 ? 'bg-emerald-500' : score < 70 ? 'bg-amber-500' : 'bg-red-500';
    return (
      <div className="flex items-center gap-2">
        <div className="w-16 bg-slate-100 rounded-full h-1.5">
          <div className={`h-1.5 rounded-full transition-all ${color}`} style={{ width: `${width}%` }} />
        </div>
        <span className="text-[10px] font-bold text-slate-400">{score || 0}</span>
      </div>
    );
  };

  const SortHeader = ({ field, children }) => (
    <th
      onClick={() => handleSort(field)}
      className="px-4 py-3.5 text-left text-[10px] font-bold text-slate-400 uppercase tracking-widest cursor-pointer hover:text-slate-600 transition-colors"
    >
      <div className="flex items-center gap-1">
        {children}
        {sortField === field && (
          sortDirection === 'asc' ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />
        )}
      </div>
    </th>
  );

  if (!bills || bills.length === 0) {
    return (
      <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-slate-200/60 p-16 text-center">
        <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
          <FileX className="w-8 h-8 text-slate-300" />
        </div>
        <p className="text-sm font-semibold text-slate-700">No bills found</p>
        <p className="text-xs text-slate-400 mt-1">Try adjusting your filters or create a new bill</p>
      </div>
    );
  }

  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-slate-200/60 overflow-hidden shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-slate-50/80 border-b border-slate-100">
            <tr>
              <SortHeader field="Vendor">Vendor</SortHeader>
              <SortHeader field="Bill Date">Date</SortHeader>
              <SortHeader field="Due Date">Due</SortHeader>
              <SortHeader field="Total Amount">Amount</SortHeader>
              <SortHeader field="Category">Category</SortHeader>
              <SortHeader field="Payment Status">Status</SortHeader>
              <SortHeader field="Risk Score">Risk</SortHeader>
              <th className="px-4 py-3.5 text-left text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {paginatedBills.map((bill, index) => {
              const dueDate = bill['Due Date'] ? parseISO(bill['Due Date']) : null;
              const isOverdue = dueDate && isPast(dueDate) && bill['Payment Status']?.toLowerCase() !== 'paid';

              return (
                <tr key={bill.ID || index} className="hover:bg-blue-50/30 transition-all duration-150 group">
                  <td className="px-4 py-3.5">
                    <div className="text-sm font-semibold text-slate-800">{bill.Vendor || 'Unknown'}</div>
                    {bill['Invoice Number'] && (
                      <div className="text-[10px] text-slate-400 font-medium mt-0.5">{bill['Invoice Number']}</div>
                    )}
                  </td>
                  <td className="px-4 py-3.5 text-xs font-medium text-slate-500">
                    {bill['Bill Date'] ? format(parseISO(bill['Bill Date']), 'MMM dd, yyyy') : 'N/A'}
                  </td>
                  <td className={`px-4 py-3.5 text-xs font-medium ${isOverdue ? 'text-red-600 font-bold' : 'text-slate-500'}`}>
                    {dueDate ? format(dueDate, 'MMM dd, yyyy') : 'N/A'}
                    {isOverdue && <span className="block text-[10px] text-red-400 font-bold">Overdue</span>}
                  </td>
                  <td className="px-4 py-3.5">
                    <span className="text-sm font-bold text-slate-900">${bill['Total Amount']?.toFixed(2) || '0.00'}</span>
                  </td>
                  <td className="px-4 py-3.5">
                    {getCategoryBadge(bill.Category)}
                  </td>
                  <td className="px-4 py-3.5">
                    {getStatusBadge(bill['Payment Status'])}
                  </td>
                  <td className="px-4 py-3.5">
                    {getRiskBar(bill['Risk Score'])}
                  </td>
                  <td className="px-4 py-3.5">
                    <div className="flex items-center gap-0.5 opacity-60 group-hover:opacity-100 transition-opacity">
                      <button
                        onClick={() => onViewDetails(bill)}
                        className="p-1.5 text-slate-400 hover:text-blue-500 hover:bg-blue-50 rounded-lg transition-all"
                        title="View details"
                      >
                        <Eye className="w-3.5 h-3.5" />
                      </button>
                      {onEdit && (
                        <button
                          onClick={() => onEdit(bill)}
                          className="p-1.5 text-slate-400 hover:text-indigo-500 hover:bg-indigo-50 rounded-lg transition-all"
                          title="Edit bill"
                        >
                          <Pencil className="w-3.5 h-3.5" />
                        </button>
                      )}
                      {onDelete && (
                        <button
                          onClick={() => onDelete(bill)}
                          className="p-1.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"
                          title="Delete bill"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="px-5 py-3.5 border-t border-slate-100 flex items-center justify-between bg-slate-50/50">
        <p className="text-xs font-medium text-slate-400">
          Showing <span className="text-slate-600 font-bold">{startIndex + 1}-{Math.min(endIndex, sortedBills.length)}</span> of <span className="text-slate-600 font-bold">{sortedBills.length}</span> bills
        </p>
        <div className="flex items-center gap-1">
          <button
            onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
            disabled={currentPage === 1}
            className="p-2 text-slate-400 hover:text-slate-700 hover:bg-white rounded-lg disabled:opacity-30 disabled:cursor-not-allowed transition-all"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => {
            const page = i + 1;
            return (
              <button
                key={page}
                onClick={() => setCurrentPage(page)}
                className={`w-8 h-8 text-xs font-bold rounded-lg transition-all ${
                  currentPage === page
                    ? 'bg-blue-500 text-white shadow-sm shadow-blue-500/20'
                    : 'text-slate-500 hover:bg-white'
                }`}
              >
                {page}
              </button>
            );
          })}
          {totalPages > 5 && <span className="text-xs text-slate-400 px-1">...</span>}
          <button
            onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
            disabled={currentPage === totalPages}
            className="p-2 text-slate-400 hover:text-slate-700 hover:bg-white rounded-lg disabled:opacity-30 disabled:cursor-not-allowed transition-all"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
