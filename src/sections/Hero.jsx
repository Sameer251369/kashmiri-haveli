import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Phone } from 'lucide-react';
import { business, hero } from '../data/site.js';
import { toTelHref } from '../lib/links.js';
import { EASE, lineRise, staggerParent } from '../lib/motion.js';
import Button from '../components/ui/Button.jsx';
import { Steam } from '../components/ui/Ornaments.jsx';

export default function Hero() {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });

  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '10%']);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 56]);
  const cueOpacity = useTransform(scrollYProgress, [0, 0.25], [1, 0]);

  return (
    <section
      ref={ref}
      id="top"
      aria-labelledby="hero-title"
      className="relative isolate h-[100svh] min-h-[620px] w-full overflow-hidden bg-walnut-ink"
    >
      <motion.div className="absolute inset-0" style={{ y: imageY }}>
        <motion.img
          src={hero.image.src}
          alt={hero.image.alt}
          width={hero.image.width}
          height={hero.image.height}
          fetchPriority="high"
          decoding="async"
          className="h-[112%] w-full object-cover object-center"
          initial={reduce ? false : { scale: 1.06, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: reduce ? 0 : 1.7, ease: EASE }}
        />
      </motion.div>

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-walnut-ink/88 via-walnut-ink/45 to-walnut-ink/10"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-[45%] bg-gradient-to-t from-walnut-ink/85 via-walnut-ink/30 to-transparent"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-walnut-ink/60 to-transparent"
      />

      <Steam className="opacity-80" />

      <motion.div style={{ y: contentY }} className="relative z-10 flex h-full items-end">
        <div className="gutter grid w-full grid-cols-12 items-end gap-x-6 gap-y-10 pb-[clamp(3rem,8vh,5rem)] pt-32">
          <div className="col-span-12 lg:col-span-7">
            <motion.h1
              id="hero-title"
              className="max-w-[15ch] font-display text-[clamp(2.6rem,7.4vw,5.75rem)] leading-[0.96] font-light tracking-[-0.025em] text-cream"
              {...(reduce
                ? {}
                : { initial: 'hidden', animate: 'show', variants: staggerParent(0.09, 0.35) })}
            >
              {hero.headlineLines.map((line) => (
                <span key={line} className="block overflow-hidden pb-[0.07em]">
                  <motion.span className="block" variants={reduce ? undefined : lineRise}>
                    {line}
                  </motion.span>
                </span>
              ))}
            </motion.h1>

            <motion.p
              className="mt-6 max-w-[46ch] text-[0.98rem] leading-relaxed text-cream/85 sm:text-[1.05rem]"
              {...(reduce
                ? {}
                : {
                    initial: { opacity: 0, y: 18 },
                    animate: { opacity: 1, y: 0 },
                    transition: { duration: 0.8, delay: 0.75, ease: EASE },
                  })}
            >
              {hero.support}
            </motion.p>

            <motion.div
              className="mt-9 flex flex-wrap items-center gap-3"
              {...(reduce
                ? {}
                : {
                    initial: { opacity: 0, y: 18 },
                    animate: { opacity: 1, y: 0 },
                    transition: { duration: 0.8, delay: 0.95, ease: EASE },
                  })}
            >
              <Button href="#menu" variant="primary" size="lg" icon={ArrowRight}>
                View menu
              </Button>
              <Button
                href={toTelHref()}
                variant="outline"
                tone="light"
                size="lg"
                icon={Phone}
                iconPosition="left"
              >
                Call now
              </Button>
            </motion.div>
          </div>

          <div className="col-span-12 sm:col-span-7 lg:col-span-5 lg:justify-self-end">
            <div className="border-t border-cream/30 pt-4">
              <a
                href={toTelHref()}
                className="tabular-figures block font-display text-2xl leading-none text-cream sm:text-[1.7rem]"
              >
                {business.phone.display}
              </a>
              <p className="tabular-figures mt-2 text-sm text-cream/75">
                {business.hours.opens} – {business.hours.closes}, {business.hours.days.toLowerCase()}
              </p>
              <p className="mt-3 max-w-[34ch] text-xs leading-relaxed text-cream/80">
                Dine-in, takeaway, curbside pickup and delivery. {business.address.line1},{' '}
                {business.address.line2}.
              </p>
            </div>
          </div>
        </div>
      </motion.div>

      <motion.div
        aria-hidden="true"
        style={{ opacity: cueOpacity }}
        className="pointer-events-none absolute bottom-0 left-1/2 z-10 hidden h-16 w-px -translate-x-1/2 bg-saffron/45 lg:block"
      >
        <span className="absolute top-0 left-1/2 size-1 -translate-x-1/2 rounded-full bg-saffron [animation:haveli-cue_2.6s_ease-in-out_infinite]" />
      </motion.div>
    </section>
  );
}
