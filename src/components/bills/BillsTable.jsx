import { useState } from 'react';
import { format, parseISO, isPast } from 'date-fns';
import { Eye, FileX, ChevronUp, ChevronDown } from 'lucide-react';

const ITEMS_PER_PAGE = 10;

export default function BillsTable({ bills, onViewDetails }) {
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
      food: 'bg-green-100 text-green-700 border-green-200',
      utilities: 'bg-blue-100 text-blue-700 border-blue-200',
      travel: 'bg-purple-100 text-purple-700 border-purple-200',
      shopping: 'bg-pink-100 text-pink-700 border-pink-200',
      medical: 'bg-red-100 text-red-700 border-red-200',
      entertainment: 'bg-orange-100 text-orange-700 border-orange-200',
      other: 'bg-slate-100 text-slate-700 border-slate-200',
    };
    const color = colors[category?.toLowerCase()] || colors.other;
    return (
      <span className={`px-2 py-0.5 rounded-md text-xs font-medium border ${color} capitalize`}>
        {category || 'other'}
      </span>
    );
  };

  const getStatusBadge = (status) => {
    const styles = {
      paid: 'bg-green-50 text-green-700 border-green-200',
      unpaid: 'bg-red-50 text-red-700 border-red-200',
      unknown: 'bg-slate-50 text-slate-700 border-slate-200',
    };
    const style = styles[status?.toLowerCase()] || styles.unknown;
    return (
      <span className={`px-2 py-0.5 rounded-md text-xs font-medium border ${style} capitalize`}>
        {status || 'unknown'}
      </span>
    );
  };

  const getRiskBar = (score) => {
    const width = Math.min(score || 0, 100);
    const color = score < 30 ? 'bg-green-500' : score < 70 ? 'bg-yellow-500' : 'bg-red-500';
    return (
      <div className="max-w-[80px] w-full bg-slate-100 rounded-full h-1.5">
        <div className={`h-1.5 rounded-full ${color}`} style={{ width: `${width}%` }} />
      </div>
    );
  };

  const SortHeader = ({ field, children }) => (
    <th
      onClick={() => handleSort(field)}
      className="px-4 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider cursor-pointer hover:bg-slate-100 transition-colors"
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
      <div className="bg-white rounded-xl border border-slate-200 p-12 text-center">
        <FileX className="w-12 h-12 text-slate-300 mx-auto mb-3" />
        <p className="text-slate-500">No bills found</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
      <div className="overflow-x-auto -mx-4 md:mx-0">
        <table className="w-full">
          <thead className="bg-slate-50 border-b border-slate-200">
            <tr>
              <SortHeader field="Vendor">Vendor</SortHeader>
              <SortHeader field="Bill Date">Date</SortHeader>
              <SortHeader field="Due Date">Due Date</SortHeader>
              <SortHeader field="Total Amount">Amount</SortHeader>
              <SortHeader field="Category">Category</SortHeader>
              <SortHeader field="Payment Status">Status</SortHeader>
              <SortHeader field="Risk Score">Risk</SortHeader>
              <th className="px-4 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {paginatedBills.map((bill, index) => {
              const dueDate = bill['Due Date'] ? parseISO(bill['Due Date']) : null;
              const isOverdue = dueDate && isPast(dueDate) && bill['Payment Status']?.toLowerCase() !== 'paid';

              return (
                <tr key={index} className="hover:bg-slate-50 transition-colors">
                  <td className="px-4 py-3">
                    <div className="text-sm font-medium text-slate-800">{bill.Vendor || 'Unknown'}</div>
                  </td>
                  <td className="px-4 py-3 text-sm text-slate-500">
                    {bill['Bill Date'] ? format(parseISO(bill['Bill Date']), 'MMM dd, yyyy') : 'N/A'}
                  </td>
                  <td className={`px-4 py-3 text-sm ${isOverdue ? 'text-red-600 font-medium' : 'text-slate-500'}`}>
                    {dueDate ? format(dueDate, 'MMM dd, yyyy') : 'N/A'}
                  </td>
                  <td className="px-4 py-3 text-sm font-medium text-slate-800">
                    ${bill['Total Amount']?.toFixed(2) || '0.00'}
                  </td>
                  <td className="px-4 py-3">
                    {getCategoryBadge(bill.Category)}
                  </td>
                  <td className="px-4 py-3">
                    {getStatusBadge(bill['Payment Status'])}
                  </td>
                  <td className="px-4 py-3">
                    {getRiskBar(bill['Risk Score'])}
                  </td>
                  <td className="px-4 py-3">
                    <button
                      onClick={() => onViewDetails(bill)}
                      className="p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition-colors"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="px-4 py-3 border-t border-slate-200 flex items-center justify-between">
        <p className="text-sm text-slate-500">
          Showing {startIndex + 1}-{Math.min(endIndex, sortedBills.length)} of {sortedBills.length} bills
        </p>
        <div className="flex gap-2">
          <button
            onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
            disabled={currentPage === 1}
            className="px-3 py-1.5 text-sm border border-slate-300 rounded-lg hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            Prev
          </button>
          <button
            onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
            disabled={currentPage === totalPages}
            className="px-3 py-1.5 text-sm border border-slate-300 rounded-lg hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}
