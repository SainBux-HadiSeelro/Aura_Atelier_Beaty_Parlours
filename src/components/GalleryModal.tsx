import React from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Sparkles } from "lucide-react";

export interface GalleryItem {
  src: string;
  title: string;
  category: string;
  description: string;
}

interface GalleryModalProps {
  item: GalleryItem | null;
  onClose: () => void;
  onBookNow: () => void;
}

export default function GalleryModal({ item, onClose, onBookNow }: GalleryModalProps) {
  if (!item) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-brand-editorial-ink/80 backdrop-blur-md"
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="relative w-full max-w-3xl bg-brand-editorial-bg border border-brand-editorial-ink/15 rounded-3xl overflow-hidden shadow-2xl z-10 grid md:grid-cols-2"
        >
          <div className="relative aspect-square md:aspect-auto h-72 md:h-full overflow-hidden bg-black">
            <img
              src={item.src}
              alt={item.title}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>

          <div className="p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-[10px] uppercase font-bold tracking-[0.25em] text-brand-editorial-accent">
                  {item.category}
                </span>
                <button
                  onClick={onClose}
                  className="p-1.5 rounded-full hover:bg-brand-editorial-ink/5 text-brand-editorial-ink"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <h3 className="font-serif text-3xl font-light text-brand-editorial-ink mb-3 italic">
                {item.title}
              </h3>

              <p className="text-sm text-brand-editorial-ink/70 leading-relaxed font-light mb-6">
                {item.description}
              </p>
            </div>

            <div className="pt-4 border-t border-brand-editorial-ink/10 flex items-center gap-3">
              <button
                onClick={() => {
                  onClose();
                  onBookNow();
                }}
                className="flex-1 py-3 bg-brand-editorial-ink text-white font-bold uppercase tracking-widest text-xs rounded-xl hover:bg-brand-editorial-accent transition-colors text-center"
              >
                Book This Look
              </button>
              <button
                onClick={onClose}
                className="px-4 py-3 border border-brand-editorial-ink/20 text-brand-editorial-ink text-xs font-semibold uppercase tracking-wider rounded-xl hover:bg-white transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
