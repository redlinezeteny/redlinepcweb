import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import type { BuildPhoto } from '../types';

interface LightboxProps {
  photo: BuildPhoto | null;
  t: (key: string) => string;
  onClose: () => void;
}

export function Lightbox({ photo, t, onClose }: LightboxProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const swipeStartYRef = useRef<number | null>(null);

  useEffect(() => {
    if (!photo) return;
    const focusTimer = window.setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 30);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [photo, onClose]);

  const content = (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>
        {photo && (
          <motion.div
            key="lightbox-backdrop"
            role="dialog"
            aria-modal="true"
            aria-label={t('work.lbAria')}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => {
              if (e.target === e.currentTarget) onClose();
            }}
            onTouchStart={(e) => {
              swipeStartYRef.current = e.touches[0]?.clientY ?? null;
            }}
            onTouchEnd={(e) => {
              const startY = swipeStartYRef.current;
              swipeStartYRef.current = null;
              const endY = e.changedTouches[0]?.clientY;
              if (startY !== null && endY !== undefined && endY - startY > 75) {
                onClose();
              }
            }}
            className="fixed inset-0 z-[300] flex h-dvh items-center justify-center overscroll-contain bg-black/90 p-4 pt-[max(16px,env(safe-area-inset-top))] pb-[max(16px,env(safe-area-inset-bottom))] backdrop-blur-xs sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 4 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-[560px]"
            >
              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                aria-label={t('work.lbClose')}
                className="absolute top-3 right-3 z-10 grid h-11 w-11 cursor-pointer place-items-center rounded-full border border-white/25 bg-neutral-900/85 text-white backdrop-blur-md transition-all duration-150 hover:scale-105 hover:bg-neutral-800 active:scale-95"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="overflow-hidden rounded-2xl bg-[#141416] shadow-2xl">
                <img
                  src={photo.src}
                  alt={t(photo.altKey)}
                  referrerPolicy="no-referrer"
                  className="block max-h-[78dvh] w-full object-contain sm:max-h-[82dvh]"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </MotionConfig>
  );

  return typeof document !== 'undefined' ? createPortal(content, document.body) : content;
}
