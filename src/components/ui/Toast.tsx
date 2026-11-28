import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AlertCircle, CheckCircle2, Info, X } from "lucide-react";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { hideToast } from "../../store/slices/uiSlice";

const Toast = () => {
  const dispatch = useAppDispatch();
  const toast = useAppSelector((state) => state.ui.toast);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => {
      dispatch(hideToast());
    }, 3600);
    return () => window.clearTimeout(timer);
  }, [toast, dispatch]);

  const variantClasses = {
    success: "border-emerald-400/40 bg-[#120818]/95 text-white",
    info: "border-secondary/40 bg-[#120818]/95 text-white",
    error: "border-rose-400/50 bg-[#120818]/95 text-white",
  };

  return (
    <div
      className="fixed bottom-5 right-5 z-[120] max-w-sm w-[calc(100%-2.5rem)] pointer-events-none"
      aria-live="polite"
    >
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className={`pointer-events-auto flex items-center gap-3 rounded-xl border px-4 py-3 shadow-2xl backdrop-blur-lg ${variantClasses[toast.variant]}`}
          >
            {toast.variant === "success" && (
              <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" aria-hidden="true" />
            )}
            {toast.variant === "info" && (
              <Info className="w-5 h-5 text-secondary shrink-0" aria-hidden="true" />
            )}
            {toast.variant === "error" && (
              <AlertCircle className="w-5 h-5 text-rose-400 shrink-0" aria-hidden="true" />
            )}

            <p className="text-sm font-medium flex-1">{toast.message}</p>

            <button
              type="button"
              onClick={() => dispatch(hideToast())}
              aria-label="Dismiss notification"
              className="p-1 rounded-md text-dimWhite hover:text-white transition-colors"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Toast;
