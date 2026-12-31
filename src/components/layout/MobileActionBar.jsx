import { useState } from 'react';
import { motion, useMotionValueEvent, useReducedMotion, useScroll } from 'framer-motion';
import { Phone } from 'lucide-react';
import { SiWhatsapp } from '@icons-pack/react-simple-icons';
import { business } from '../../data/site.js';
import { toTelHref, toWhatsAppHref } from '../../lib/links.js';
import { EASE } from '../../lib/motion.js';

/** Phone-only bar: the two actions that matter once the hero is out of view. */
export default function MobileActionBar() {
  const { scrollY } = useScroll();
  const [visible, setVisible] = useState(false);
  const reduce = useReducedMotion();

  useMotionValueEvent(scrollY, 'change', (y) => {
    setVisible(y > window.innerHeight * 0.7);
  });

  return (
    <motion.div
      aria-label="Call or message The Kashmiri Haveli"
      className="fixed inset-x-0 bottom-0 z-40 lg:hidden"
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
      animate={{ y: visible || reduce ? 0 : 120 }}
      transition={{ duration: 0.32, ease: EASE }}
    >
      <div className="mx-3 mb-3 grid grid-cols-2 gap-2 rounded-card border border-walnut/10 bg-cream/95 p-2 shadow-lift backdrop-blur-md">
        <a
          href={toTelHref()}
          className="flex h-12 items-center justify-center gap-2 rounded-control bg-chilli text-sm font-medium text-cream"
        >
          <Phone aria-hidden="true" className="size-4" strokeWidth={1.75} />
          Call
        </a>
        <a
          href={toWhatsAppHref()}
          target="_blank"
          rel="noreferrer noopener"
          className="flex h-12 items-center justify-center gap-2 rounded-control border border-walnut/25 text-sm font-medium text-walnut"
        >
          <SiWhatsapp aria-hidden="true" size={16} />
          WhatsApp
        </a>
      </div>
      <span className="sr-only">{business.phone.display}</span>
    </motion.div>
  );
}
