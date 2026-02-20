import { useState, useEffect, useMemo } from 'react';
import { parseISO } from 'date-fns';
import { getAllBills } from '@/api/billsApi';
import BillsTable from '@/components/bills/BillsTable';
import BillFilters from '@/components/bills/BillFilters';
import BillDetailDialog from '@/components/bills/BillDetailDialog';

export default function BillsPage() {
  const [bills, setBills] = useState([]);
  const [filters, setFilters] = useState({});
  const [selectedBill, setSelectedBill] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadBills();
  }, []);

  const loadBills = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getAllBills();
      setBills(data);
    } catch (err) {
      setError(err.message);
      console.error('Failed to load bills:', err);
    } finally {
      setLoading(false);
    }
  };

  const filteredBills = useMemo(() => {
    let filtered = [...bills];

    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      filtered = filtered.filter(bill =>
        bill.Vendor?.toLowerCase().includes(searchLower)
      );
    }

    if (filters.category) {
      filtered = filtered.filter(bill =>
        bill.Category?.toLowerCase() === filters.category.toLowerCase()
      );
    }

    if (filters.status) {
      filtered = filtered.filter(bill =>
        bill['Payment Status']?.toLowerCase() === filters.status.toLowerCase()
      );
    }

    if (filters.dateFrom) {
      const fromDate = parseISO(filters.dateFrom);
      filtered = filtered.filter(bill => {
        if (!bill['Bill Date']) return false;
        const billDate = parseISO(bill['Bill Date']);
        return billDate >= fromDate;
      });
    }

    if (filters.dateTo) {
      const toDate = parseISO(filters.dateTo);
      filtered = filtered.filter(bill => {
        if (!bill['Bill Date']) return false;
        const billDate = parseISO(bill['Bill Date']);
        return billDate <= toDate;
      });
    }

    return filtered;
  }, [bills, filters]);

  if (loading) {
    return (
      <div className="space-y-4">
        <div className="h-8 w-48 bg-slate-200 rounded animate-pulse" />
        <div className="h-16 bg-slate-200 rounded-xl animate-pulse" />
        <div className="h-96 bg-slate-200 rounded-xl animate-pulse" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-xl p-6">
        <h3 className="text-lg font-semibold text-red-900 mb-2">Failed to load bills</h3>
        <p className="text-red-700 mb-4">{error}</p>
        <button
          onClick={loadBills}
          className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <BillFilters onFilterChange={setFilters} />
      <BillsTable bills={filteredBills} onViewDetails={setSelectedBill} />
      <BillDetailDialog 
        bill={selectedBill} 
        open={!!selectedBill} 
        onClose={() => setSelectedBill(null)} 
      />
    </div>
  );
}
