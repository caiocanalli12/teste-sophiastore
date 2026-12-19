import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function ToastNotification() {
  const { toast, setToast, setIsOpen } = useCart();

  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.96 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-6 left-1/2 -translate-x-1/2 sm:left-6 sm:translate-x-0 z-50 w-[calc(100%-2rem)] sm:w-auto max-w-md"
        >
          <div className="flex items-center justify-between gap-4 bg-ink text-white px-4 py-3.5 rounded-2xl border border-gold/40 shadow-[0_18px_40px_-14px_rgba(28,25,23,0.45)]">
            <div className="flex items-center gap-2.5 min-w-0">
              <CheckCircle2 className="w-4 h-4 text-gold shrink-0" />
              <span className="text-xs sm:text-[13px] truncate">{toast}</span>
            </div>
            <button
              type="button"
              onClick={() => {
                setToast(null);
                setIsOpen(true);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-brand hover:bg-brand-dark text-white text-[10px] uppercase tracking-[0.16em] font-semibold shrink-0 transition-colors cursor-pointer"
            >
              <ShoppingBag className="w-3 h-3" />
              <span>Ver Sacola</span>
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
