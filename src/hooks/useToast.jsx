import { useState, useCallback } from 'react';
import { X } from 'lucide-react';

let globalShowToast = null;

export function useToast() {
  const [toasts, setToasts] = useState([]);

  const showToast = useCallback((message, type = 'success', duration = 3000) => {
    const id = Date.now() + Math.random();
    const newToast = { id, message, type, duration };
    
    setToasts((prev) => [...prev, newToast]);

    setTimeout(() => {
      setToasts((prev) => prev.filter((toast) => toast.id !== id));
    }, duration);
  }, []);

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  }, []);

  // Set global reference
  if (!globalShowToast) {
    globalShowToast = showToast;
  }

  return { toasts, showToast, removeToast };
}

export function ToastContainer() {
  const { toasts, removeToast } = useToast();

  const getToastStyles = (type) => {
    const styles = {
      success: 'bg-green-600',
      error: 'bg-red-600',
      info: 'bg-slate-700',
    };
    return styles[type] || styles.info;
  };

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 pointer-events-none">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`${getToastStyles(toast.type)} rounded-lg px-4 py-3 text-sm text-white shadow-lg pointer-events-auto animate-slideIn flex items-center gap-2 min-w-[300px] max-w-[400px]`}
        >
          <span className="flex-1">{toast.message}</span>
          <button
            onClick={() => removeToast(toast.id)}
            className="p-1 hover:bg-white/20 rounded transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      ))}
    </div>
  );
}

export const toast = {
  success: (message, duration) => globalShowToast?.(message, 'success', duration),
  error: (message, duration) => globalShowToast?.(message, 'error', duration),
  info: (message, duration) => globalShowToast?.(message, 'info', duration),
};
