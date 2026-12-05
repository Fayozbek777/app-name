import { motion, AnimatePresence } from "framer-motion";
import { X, MessageSquareMore } from "lucide-react";

interface SupportModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SupportModal({ isOpen, onClose }: SupportModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Orqa fon (Overlay) */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm"
          />

          {/* Modal Oyna */}
          <div className="fixed inset-0 z-[101] flex items-center justify-center p-4 pointer-events-none">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="pointer-events-auto w-full max-w-md overflow-hidden rounded-2xl bg-[#0d0d0d] border border-white/10 shadow-2xl"
            >
              {/* Modal Sarlavhasi */}
              <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
                <div className="flex items-center gap-2 text-white">
                  <MessageSquareMore className="size-5 text-[#22d3ee]" />
                  <h3 className="font-bold text-lg">Qo'llab-quvvatlash</h3>
                </div>
                <button
                  onClick={onClose}
                  className="rounded-full p-1 text-gray-400 hover:bg-white/10 hover:text-white transition-colors"
                >
                  <X className="size-5" />
                </button>
              </div>

              {/* Modal Kontenti */}
              <div className="p-6">
                <p className="text-gray-300 mb-6">
                  Muammo yoki savolingiz bormi? Bizga yozing, biz sizga yordam
                  beramiz.
                </p>

                <form
                  className="flex flex-col gap-4"
                  onSubmit={(e) => e.preventDefault()}
                >
                  <input
                    type="text"
                    placeholder="Ismingiz"
                    className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-gray-500 focus:border-[#22d3ee] focus:outline-none transition-colors"
                  />
                  <textarea
                    placeholder="Xabaringizni yozing..."
                    rows={4}
                    className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-gray-500 focus:border-[#22d3ee] focus:outline-none transition-colors resize-none"
                  />
                  <button
                    type="submit"
                    className="mt-2 w-full rounded-xl bg-[#22d3ee] px-4 py-3 font-bold text-black transition-transform hover:scale-[1.02] active:scale-[0.98]"
                  >
                    Yuborish
                  </button>
                </form>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
