/**
 * Shared motion language. Every variant collapses to an empty object when the
 * visitor asks for reduced motion, so content lands in its final state instantly.
 */

export const EASE = [0.22, 0.61, 0.36, 1];

export const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};

export const fadeIn = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.8, ease: EASE } },
};

export const maskReveal = {
  hidden: { clipPath: 'inset(0 100% 0 0)' },
  show: { clipPath: 'inset(0 0% 0 0)', transition: { duration: 0.9, ease: EASE } },
};

export const staggerParent = (staggerChildren = 0.07, delayChildren = 0.05) => ({
  hidden: {},
  show: { transition: { staggerChildren, delayChildren } },
});

export const lineRise = {
  hidden: { y: '112%' },
  show: { y: '0%', transition: { duration: 0.9, ease: EASE } },
};

export const panelSwap = {
  hidden: { opacity: 0, y: 8 },
  show: { opacity: 1, y: 0, transition: { duration: 0.32, ease: EASE } },
  exit: { opacity: 0, y: -6, transition: { duration: 0.18, ease: EASE } },
};

export const viewportOnce = { once: true, margin: '-12% 0px' };
