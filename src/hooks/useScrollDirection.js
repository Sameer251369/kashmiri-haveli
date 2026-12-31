import { useRef, useState } from 'react';
import { useMotionValueEvent, useScroll } from 'framer-motion';

/**
 * Coarse scroll state for the header: has the page left the hero, and is the
 * visitor scrolling down far enough to tuck the bar away.
 */
export default function useScrollDirection() {
  const { scrollY } = useScroll();
  const lastY = useRef(0);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);

  useMotionValueEvent(scrollY, 'change', (y) => {
    const delta = y - lastY.current;
    setScrolled(y > 64);

    if (y > 320 && delta > 6) setHidden(true);
    else if (delta < -6 || y <= 320) setHidden(false);

    lastY.current = y;
  });

  return { scrolled, hidden };
}
