import { useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { formatIndex } from '../../lib/links.js';
import useBodyScrollLock from '../../hooks/useBodyScrollLock.js';

const control =
  'grid place-items-center rounded-full border border-cream/30 bg-walnut-ink/40 text-cream transition-colors duration-200 ease-haveli hover:bg-cream hover:text-walnut';

export default function Lightbox({ photos, index, onClose, onNavigate }) {
  const panelRef = useRef(null);
  const closeRef = useRef(null);
  const previousFocus = useRef(null);
  const reduce = useReducedMotion();
  const photo = photos[index];

  useBodyScrollLock(true);

  useEffect(() => {
    previousFocus.current = document.activeElement;
    closeRef.current?.focus();

    const handleKey = (event) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowRight') onNavigate(1);
      if (event.key === 'ArrowLeft') onNavigate(-1);
      if (event.key !== 'Tab') return;

      const nodes = Array.from(panelRef.current?.querySelectorAll('button') ?? []);
      if (nodes.length === 0) return;
      const first = nodes[0];
      const last = nodes[nodes.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('keydown', handleKey);
      if (previousFocus.current instanceof HTMLElement) previousFocus.current.focus();
    };
  }, [onClose, onNavigate]);

  return (
    <motion.div
      ref={panelRef}
      role="dialog"
      aria-modal="true"
      aria-label={`Gallery photo ${index + 1} of ${photos.length}`}
      className="fixed inset-0 z-[70] flex flex-col bg-walnut-ink/95 backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: reduce ? 0 : 0.22, ease: [0.22, 0.61, 0.36, 1] }}
    >
      <div className="flex items-center justify-between px-4 py-4 sm:px-6">
        <span className="tabular-figures text-xs tracking-wider text-cream/80">
          {formatIndex(index, photos.length)}
        </span>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close photo"
          className={`${control} size-11`}
        >
          <X aria-hidden="true" className="size-5" strokeWidth={1.75} />
        </button>
      </div>

      <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 pb-2 sm:px-16">
        <button
          type="button"
          onClick={() => onNavigate(-1)}
          aria-label="Previous photo"
          className={`${control} absolute left-2 z-10 size-11 sm:left-4 sm:size-12`}
        >
          <ChevronLeft aria-hidden="true" className="size-5" strokeWidth={1.75} />
        </button>

        <motion.img
          key={photo.id}
          src={photo.src}
          alt={photo.alt}
          width={photo.width}
          height={photo.height}
          initial={reduce ? false : { opacity: 0, scale: 0.985 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: reduce ? 0 : 0.3, ease: [0.22, 0.61, 0.36, 1] }}
          className="max-h-[76vh] w-auto max-w-full rounded-sm object-contain"
        />

        <button
          type="button"
          onClick={() => onNavigate(1)}
          aria-label="Next photo"
          className={`${control} absolute right-2 z-10 size-11 sm:right-4 sm:size-12`}
        >
          <ChevronRight aria-hidden="true" className="size-5" strokeWidth={1.75} />
        </button>
      </div>

      <p className="px-4 pb-6 pt-3 text-center text-sm leading-relaxed text-cream/70 sm:px-16">
        {photo.alt}
      </p>
    </motion.div>
  );
}
