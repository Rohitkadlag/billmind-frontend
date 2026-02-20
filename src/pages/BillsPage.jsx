import { useState, useEffect, useMemo } from 'react';
import { parseISO } from 'date-fns';
import { Plus, FileText } from 'lucide-react';
import { getAllBills, createManualBill, updateBill, deleteBill } from '@/api/billsApi';
import { toast } from '@/hooks/useToast';
import BillsTable from '@/components/bills/BillsTable';
import BillFilters from '@/components/bills/BillFilters';
import BillDetailDialog from '@/components/bills/BillDetailDialog';
import BillFormModal from '@/components/bills/BillFormModal';
import DeleteConfirmModal from '@/components/bills/DeleteConfirmModal';

export default function BillsPage() {
  const [bills, setBills] = useState([]);
  const [filters, setFilters] = useState({});
  const [selectedBill, setSelectedBill] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // CRUD modal states
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [editBill, setEditBill] = useState(null);
  const [deleteBillTarget, setDeleteBillTarget] = useState(null);
  const [crudLoading, setCrudLoading] = useState(false);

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

  // CREATE
  const handleCreate = async (billData) => {
    setCrudLoading(true);
    try {
      await createManualBill(billData);
      toast.success('Bill created successfully');
      setShowCreateModal(false);
      await loadBills();
    } catch (err) {
      toast.error(err.message || 'Failed to create bill');
    } finally {
      setCrudLoading(false);
    }
  };

  // UPDATE
  const handleUpdate = async (billId, updates) => {
    setCrudLoading(true);
    try {
      await updateBill(billId, updates);
      toast.success('Bill updated successfully');
      setEditBill(null);
      setSelectedBill(null);
      await loadBills();
    } catch (err) {
      toast.error(err.message || 'Failed to update bill');
    } finally {
      setCrudLoading(false);
    }
  };

  // DELETE
  const handleDelete = async () => {
    if (!deleteBillTarget) return;
    setCrudLoading(true);
    try {
      await deleteBill(deleteBillTarget.ID);
      toast.success('Bill deleted successfully');
      setDeleteBillTarget(null);
      setSelectedBill(null);
      await loadBills();
    } catch (err) {
      toast.error(err.message || 'Failed to delete bill');
    } finally {
      setCrudLoading(false);
    }
  };

  const handleEditFromDetail = (bill) => {
    setSelectedBill(null);
    setTimeout(() => setEditBill(bill), 150);
  };

  const handleDeleteFromDetail = (bill) => {
    setSelectedBill(null);
    setTimeout(() => setDeleteBillTarget(bill), 150);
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
        <div className="h-10 w-48 bg-slate-200/60 rounded-xl animate-pulse" />
        <div className="h-16 bg-slate-200/60 rounded-2xl animate-pulse" />
        <div className="h-96 bg-slate-200/60 rounded-2xl animate-pulse" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50/80 backdrop-blur-sm border border-red-200/60 rounded-2xl p-8">
        <h3 className="text-lg font-bold text-red-900 mb-2">Failed to load bills</h3>
        <p className="text-red-600 text-sm mb-4">{error}</p>
        <button
          onClick={loadBills}
          className="px-5 py-2.5 bg-red-500 text-white rounded-xl hover:bg-red-600 transition-all duration-200 font-semibold text-sm shadow-sm shadow-red-500/20"
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">Bills</h2>
          <p className="text-sm text-slate-400 mt-1">
            {bills.length} total bill{bills.length !== 1 ? 's' : ''} 
            {filteredBills.length !== bills.length && ` (${filteredBills.length} filtered)`}
          </p>
        </div>
        <button
          onClick={() => setShowCreateModal(true)}
          className="flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-blue-500 to-indigo-500 rounded-xl hover:from-blue-600 hover:to-indigo-600 transition-all duration-200 shadow-md shadow-blue-500/20"
        >
          <Plus className="w-4 h-4" />
          New Bill
        </button>
      </div>

      <BillFilters onFilterChange={setFilters} />
      <BillsTable 
        bills={filteredBills} 
        onViewDetails={setSelectedBill}
        onEdit={setEditBill}
        onDelete={setDeleteBillTarget}
      />

      {/* View Detail Modal */}
      <BillDetailDialog 
        bill={selectedBill} 
        open={!!selectedBill} 
        onClose={() => setSelectedBill(null)}
        onEdit={handleEditFromDetail}
        onDelete={handleDeleteFromDetail}
      />

      {/* Create Modal */}
      <BillFormModal
        open={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        onSubmit={handleCreate}
        loading={crudLoading}
      />

      {/* Edit Modal */}
      <BillFormModal
        open={!!editBill}
        onClose={() => setEditBill(null)}
        onSubmit={handleUpdate}
        bill={editBill}
        loading={crudLoading}
      />

      {/* Delete Confirmation */}
      <DeleteConfirmModal
        open={!!deleteBillTarget}
        onClose={() => setDeleteBillTarget(null)}
        onConfirm={handleDelete}
        billName={deleteBillTarget?.Vendor}
        loading={crudLoading}
      />
    </div>
  );
}
