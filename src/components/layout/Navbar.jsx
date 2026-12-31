import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Menu as MenuIcon, Phone, X } from 'lucide-react';
import { business, nav } from '../../data/site.js';
import { toTelHref, toWhatsAppHref } from '../../lib/links.js';
import { EASE } from '../../lib/motion.js';
import useBodyScrollLock from '../../hooks/useBodyScrollLock.js';
import useScrollDirection from '../../hooks/useScrollDirection.js';
import Button from '../ui/Button.jsx';
import { ChinarDivider } from '../ui/Ornaments.jsx';

export default function Navbar() {
  const { scrolled, hidden } = useScrollDirection();
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();
  const sheetRef = useRef(null);
  const triggerRef = useRef(null);
  const closeRef = useRef(null);

  useBodyScrollLock(open);

  useEffect(() => {
    if (!open) return undefined;

    closeRef.current?.focus();
    const handleKey = (event) => {
      if (event.key === 'Escape') {
        setOpen(false);
        return;
      }
      if (event.key !== 'Tab') return;

      const nodes = Array.from(sheetRef.current?.querySelectorAll('a, button') ?? []);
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
      triggerRef.current?.focus();
    };
  }, [open]);

  const tuckedAway = hidden && !open;

  return (
    <>
      <motion.header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ease-haveli ${
          scrolled
            ? 'border-b border-saffron/45 bg-cream/95 text-walnut backdrop-blur-md'
            : 'border-b border-transparent bg-transparent text-cream'
        }`}
        animate={{ y: tuckedAway && !reduce ? '-100%' : '0%' }}
        transition={{ duration: 0.3, ease: EASE }}
      >
        <div
          className={`gutter flex items-center justify-between gap-6 transition-[height] duration-300 ease-haveli ${
            scrolled ? 'h-16' : 'h-[76px]'
          }`}
        >
          <a
            href="#top"
            className="group flex items-baseline gap-2.5"
            aria-label={`${business.name} — back to top`}
          >
            <span
              aria-hidden="true"
              className="mt-1 size-2 shrink-0 rounded-[1px] bg-chilli transition-transform duration-300 ease-haveli group-hover:rotate-45"
            />
            <span className="font-display text-[1.05rem] font-semibold tracking-tight sm:text-[1.15rem]">
              The Kashmiri Haveli
            </span>
          </a>

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-7">
              {nav.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className="group relative inline-block py-2 text-sm font-medium"
                  >
                    {item.label}
                    <span
                      aria-hidden="true"
                      className={`absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 transition-transform duration-300 ease-haveli group-hover:scale-x-100 ${
                        scrolled ? 'bg-chilli' : 'bg-saffron'
                      }`}
                    />
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="hidden items-center gap-5 lg:flex">
            <a
              href={toTelHref()}
              className="tabular-figures text-sm font-medium tracking-tight"
            >
              {business.phone.display}
            </a>
            <Button href={toTelHref()} variant="primary" size="md" icon={Phone} iconPosition="left">
              Call now
            </Button>
          </div>

          <button
            ref={triggerRef}
            type="button"
            onClick={() => setOpen(true)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label="Open menu"
            className={`grid size-11 place-items-center rounded-control border lg:hidden ${
              scrolled ? 'border-walnut/25' : 'border-cream/35'
            }`}
          >
            <MenuIcon aria-hidden="true" className="size-5" strokeWidth={1.75} />
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-menu"
            ref={sheetRef}
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            className="fixed inset-0 z-[60] flex flex-col bg-walnut text-cream lg:hidden"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22, ease: EASE }}
          >
            <div className="gutter flex h-[76px] items-center justify-between">
              <span className="font-display text-[1.05rem] font-semibold">The Kashmiri Haveli</span>
              <button
                ref={closeRef}
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="grid size-11 place-items-center rounded-control border border-cream/30"
              >
                <X aria-hidden="true" className="size-5" strokeWidth={1.75} />
              </button>
            </div>

            <nav aria-label="Site" className="gutter flex-1 overflow-y-auto pt-6">
              <ul className="flex flex-col">
                {nav.map((item) => (
                  <li key={item.id} className="border-b border-cream/12">
                    <a
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="flex items-baseline justify-between py-5 font-display text-3xl leading-none"
                    >
                      {item.label}
                      <span aria-hidden="true" className="text-base text-cream/40">
                        ↗
                      </span>
                    </a>
                  </li>
                ))}
              </ul>

              <ChinarDivider className="mt-8 max-w-[320px] opacity-70" />
            </nav>

            <div className="gutter space-y-3 pb-8 pt-6">
              <Button
                href={toTelHref()}
                variant="primary"
                size="lg"
                icon={Phone}
                iconPosition="left"
                className="w-full"
              >
                {business.phone.display}
              </Button>
              <Button
                href={toWhatsAppHref()}
                variant="secondary"
                size="lg"
                className="w-full"
              >
                Message on WhatsApp
              </Button>
              <p className="tabular-figures pt-1 text-center text-xs text-cream/75">
                {business.hours.days}, {business.hours.opens} – {business.hours.closes}
              </p>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
