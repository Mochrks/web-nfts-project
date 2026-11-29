import { useEffect, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  maxWidthClass?: string;
  children: ReactNode;
}

const Modal = ({
  isOpen,
  onClose,
  title,
  subtitle,
  maxWidthClass = "max-w-xl",
  children,
}: ModalProps) => {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-heading"
          data-lenis-prevent
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-md"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.93, y: 22 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 16 }}
            transition={{ type: "spring", stiffness: 290, damping: 26 }}
            className={`relative z-10 w-full ${maxWidthClass} max-h-[92vh] flex flex-col overflow-hidden rounded-3xl bg-[#0f081a]/95 backdrop-blur-xl border border-[#C620A6]/35 shadow-[0_28px_90px_rgba(198,32,166,0.28)] text-white`}
          >
            {/* Top vibrant neon gradient hairline */}
            <div
              aria-hidden="true"
              className="h-[2px] w-full shrink-0 bg-gradient-to-r from-[#C620A6] via-[#00f6ff] to-[#a509ff]"
            />

            {/* Clipped ambient glow layer (prevents any horizontal scrollbar) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 overflow-hidden rounded-3xl"
            >
              <div className="absolute -top-24 -right-24 w-64 h-64 rounded-full bg-[#C620A6]/20 blur-[90px]" />
              <div className="absolute -bottom-24 -left-24 w-64 h-64 rounded-full bg-[#00f6ff]/15 blur-[90px]" />
            </div>

            {/* Header */}
            <div className="relative z-10 flex items-start justify-between gap-4 px-6 sm:px-8 pt-6 pb-5 border-b border-white/10 shrink-0">
              <div className="min-w-0">
                <h3
                  id="modal-heading"
                  className="font-poppins font-bold text-2xl sm:text-[26px] leading-tight text-white truncate"
                >
                  {title}
                </h3>
                {subtitle && <p className="text-sm text-dimWhite mt-1 truncate">{subtitle}</p>}
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="shrink-0 w-10 h-10 rounded-full flex items-center justify-center bg-white/[0.08] border border-white/15 text-white/80 hover:text-white hover:bg-[#C620A6]/25 hover:border-[#C620A6]/60 hover:rotate-90 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C75AF6] cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            {/* Scrollable Body (strictly overflow-x-hidden) */}
            <div className="relative z-10 overflow-y-auto overflow-x-hidden px-6 sm:px-8 py-6 sm:py-7">
              {children}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default Modal;
