import { motion, useReducedMotion } from 'framer-motion';
import { fadeUp, viewportOnce } from '../../lib/motion.js';

/**
 * Scroll entrance wrapper. When reduced motion is requested the element paints
 * at its final state with no initial animation at all.
 */
export default function Reveal({
  as = 'div',
  variants = fadeUp,
  delay = 0,
  className = '',
  children,
  ...rest
}) {
  const reduce = useReducedMotion();
  const Tag = motion[as] ?? motion.div;

  if (reduce) {
    return (
      <Tag className={className} {...rest}>
        {children}
      </Tag>
    );
  }

  const resolved =
    delay > 0
      ? {
          hidden: variants.hidden,
          show: {
            ...variants.show,
            transition: { ...(variants.show?.transition ?? {}), delay },
          },
        }
      : variants;

  return (
    <Tag
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={viewportOnce}
      variants={resolved}
      {...rest}
    >
      {children}
    </Tag>
  );
}
