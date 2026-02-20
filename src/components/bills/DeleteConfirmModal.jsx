import { AlertTriangle, X, Trash2 } from 'lucide-react';

export default function DeleteConfirmModal({ open, onClose, onConfirm, billName, loading = false }) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-backdrop" onClick={onClose}>
      <div className="bg-white rounded-2xl max-w-[400px] w-full shadow-2xl animate-modal" onClick={(e) => e.stopPropagation()}>
        <div className="p-6 text-center">
          <div className="w-14 h-14 bg-red-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <AlertTriangle className="w-7 h-7 text-red-500" />
          </div>
          
          <h3 className="text-lg font-bold text-slate-900 mb-2">Delete Bill</h3>
          <p className="text-sm text-slate-500">
            Are you sure you want to delete <span className="font-semibold text-slate-700">{billName || 'this bill'}</span>? This action cannot be undone.
          </p>
        </div>

        <div className="flex items-center gap-3 p-4 border-t border-slate-100">
          <button
            onClick={onClose}
            className="flex-1 px-4 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-100 rounded-xl transition-all"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            disabled={loading}
            className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-red-500 rounded-xl hover:bg-red-600 transition-all duration-200 disabled:opacity-50 shadow-sm shadow-red-500/20"
          >
            <Trash2 className="w-4 h-4" />
            {loading ? 'Deleting...' : 'Delete'}
          </button>
        </div>
      </div>
    </div>
  );
}
