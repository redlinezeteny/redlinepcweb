import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import type { BuildPhoto } from '../types';

interface LightboxProps {
  photo: BuildPhoto | null;
  t: (key: string) => string;
  onClose: () => void;
}

export function Lightbox({ photo, t, onClose }: LightboxProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!photo) return;
    closeBtnRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [photo, onClose]);

  if (!photo) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t('work.lbAria')}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-[300] flex h-dvh items-center justify-center bg-black/90 p-5 backdrop-blur-xs"
    >
      <div className="relative w-full max-w-[560px]">
        <button
          ref={closeBtnRef}
          type="button"
          onClick={onClose}
          aria-label={t('work.lbClose')}
          className="absolute top-3 right-3 z-10 grid h-11 w-11 cursor-pointer place-items-center rounded-full border border-white/25 bg-neutral-900/85 text-white backdrop-blur-md transition-colors hover:bg-neutral-800"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="overflow-hidden rounded-2xl bg-[#141416]">
          <img
            src={photo.src}
            alt={t(photo.altKey)}
            referrerPolicy="no-referrer"
            className="block max-h-[82dvh] w-full object-contain"
          />
        </div>
      </div>
    </div>
  );
}
