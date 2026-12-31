import { useCallback, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { gallery, placeholderNotes } from '../data/site.js';
import { maskReveal } from '../lib/motion.js';
import Lightbox from '../components/ui/Lightbox.jsx';
import Reveal from '../components/ui/Reveal.jsx';
import SectionShell from '../components/ui/SectionShell.jsx';
import Placeholder from '../components/ui/Placeholder.jsx';
import { SaffronRule } from '../components/ui/Ornaments.jsx';

const shapes = {
  tall: 'aspect-[3/4]',
  wide: 'aspect-[4/3]',
  square: 'aspect-square',
};

export default function Gallery() {
  const [openIndex, setOpenIndex] = useState(null);

  const handleClose = useCallback(() => setOpenIndex(null), []);
  const handleNavigate = useCallback(
    (direction) =>
      setOpenIndex((current) =>
        current === null ? current : (current + direction + gallery.length) % gallery.length,
      ),
    [],
  );

  return (
    <SectionShell id="gallery" labelledBy="gallery-title" tone="cream" spacing="break">
      <div className="flex flex-wrap items-end justify-between gap-5">
        <div>
          <h2 id="gallery-title" className="text-display-fluid">
            Gallery
          </h2>
          <p className="mt-3 max-w-[38ch] text-sm leading-relaxed text-walnut/70">
            The dining room, the trami, the pour.
          </p>
        </div>
        <Placeholder note={placeholderNotes.captions} className="hidden sm:inline-block" />
      </div>

      <SaffronRule className="mt-7 max-w-[120px]" />

      <div className="mt-8 columns-2 gap-3 [column-fill:balance] md:columns-3 md:gap-4">
        {gallery.map((photo, index) => (
          <Reveal
            key={photo.id}
            variants={maskReveal}
            delay={index * 0.03}
            className="mb-3 break-inside-avoid md:mb-4"
          >
            <button
              type="button"
              onClick={() => setOpenIndex(index)}
              aria-label={`Open photo: ${photo.alt}`}
              className="group relative block w-full overflow-hidden rounded-card bg-cream-deep"
            >
              <img
                src={photo.src}
                alt={photo.alt}
                width={photo.width}
                height={photo.height}
                loading="lazy"
                decoding="async"
                className={`w-full object-cover transition-transform duration-700 ease-haveli group-hover:scale-[1.03] ${
                  shapes[photo.shape] ?? shapes.square
                }`}
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-card border border-walnut/12 transition-colors duration-300 group-hover:border-walnut/30"
              />
            </button>
          </Reveal>
        ))}
      </div>

      <AnimatePresence>
        {openIndex !== null ? (
          <Lightbox
            photos={gallery}
            index={openIndex}
            onClose={handleClose}
            onNavigate={handleNavigate}
          />
        ) : null}
      </AnimatePresence>
    </SectionShell>
  );
}
