import { motion, useReducedMotion } from 'framer-motion';
import Placeholder from './Placeholder.jsx';
import { EASE } from '../../lib/motion.js';

const aspects = {
  tall: 'aspect-[4/5]',
  portrait: 'aspect-[3/4]',
  square: 'aspect-square',
};

/** A signature plate. `pending` state is a deliberately unfinished card, not a fake photo. */
export default function DishCard({ dish, index = 0, imageAspect = 'tall', className = '' }) {
  const reduce = useReducedMotion();
  const isReady = dish.state === 'ready';

  return (
    <motion.article
      className={`relative flex flex-col overflow-hidden rounded-card bg-cream shadow-plate ${className}`}
      style={{ zIndex: 40 - index * 10 }}
      whileHover={isReady && !reduce ? { y: -6 } : undefined}
      transition={{ duration: 0.35, ease: EASE }}
    >
      {isReady ? (
        <div
          className={`group/img relative overflow-hidden bg-cream-deep ${aspects[imageAspect] ?? aspects.tall}`}
        >
          <img
            src={dish.image}
            alt={dish.imageAlt}
            width={dish.width}
            height={dish.height}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-700 ease-haveli group-hover/img:scale-[1.04]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-walnut-ink/40 via-transparent to-transparent"
          />
        </div>
      ) : (
        <div
          className={`relative flex items-center justify-center overflow-hidden bg-cream-deep/80 p-4 ${aspects[imageAspect] ?? aspects.tall}`}
        >
          <div aria-hidden="true" className="absolute inset-0 khatamband" />
          <span
            aria-hidden="true"
            className="absolute inset-2.5 rounded-control border border-dashed border-chilli/40"
          />
          <Placeholder note={dish.placeholder} className="relative w-full text-center" />
        </div>
      )}

      <div className="flex flex-1 flex-col gap-1.5 border-t border-walnut/12 px-4 py-4 lg:px-5 lg:py-5">
        <h3 className="font-display text-[1.15rem] leading-tight tracking-tight lg:text-[1.35rem]">
          {dish.name}
        </h3>
        {dish.description ? (
          <p className="text-[0.83rem] leading-relaxed text-walnut/70">{dish.description}</p>
        ) : (
          <p className="text-[0.8rem] leading-relaxed text-walnut/75">Wazwan</p>
        )}
      </div>
    </motion.article>
  );
}
