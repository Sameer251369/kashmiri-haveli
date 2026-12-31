import { useRef, useState } from 'react';
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import { kehwa } from '../data/site.js';
import { EASE } from '../lib/motion.js';
import { Steam } from '../components/ui/Ornaments.jsx';

function ClosingPhoto() {
  return (
    <figure className="relative h-[58vh] min-h-[380px] w-full overflow-hidden">
      <img
        src={kehwa.image.src}
        alt={kehwa.image.alt}
        width={kehwa.image.width}
        height={kehwa.image.height}
        loading="lazy"
        decoding="async"
        className="h-full w-full object-cover"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-walnut-ink/85 via-walnut-ink/35 to-walnut-ink/10"
      />
      <figcaption className="absolute inset-x-0 bottom-0">
        <div className="gutter pb-12">
          <p className="max-w-[22ch] font-display text-[clamp(1.6rem,3.4vw,2.75rem)] leading-tight text-cream">
            {kehwa.closingLine}
          </p>
        </div>
      </figcaption>
    </figure>
  );
}

function Glass({ scale }) {
  return (
    <div className="relative mx-auto w-[180px] sm:w-[210px]">
      <div className="pointer-events-none absolute inset-x-0 -top-6 h-28">
        <Steam />
      </div>
      <div className="relative h-[250px] overflow-hidden rounded-t-[48px] rounded-b-[14px] border border-walnut/25 bg-cream/45 sm:h-[300px]">
        <motion.div
          aria-hidden="true"
          style={scale ? { scaleY: scale, transformOrigin: 'bottom' } : undefined}
          className="absolute inset-0 bg-gradient-to-t from-chilli via-saffron to-saffron-veil"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 rounded-t-[48px] rounded-b-[14px] border border-cream/60"
        />
        <div aria-hidden="true" className="absolute inset-x-0 top-1/3 h-px bg-cream/25" />
      </div>
      <p className="mt-4 text-center font-display text-sm tracking-tight text-walnut/75">Kahwa</p>
    </div>
  );
}

export default function Kehwa() {
  const reduce = useReducedMotion();
  const trackRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end end'],
  });
  const [step, setStep] = useState(0);

  useMotionValueEvent(scrollYProgress, 'change', (progress) => {
    const next = progress < 0.32 ? 0 : progress < 0.7 ? 1 : 2;
    setStep((current) => (current === next ? current : next));
  });

  const liquid = useTransform(scrollYProgress, [0.02, 1], [0.1, 1]);
  const rail = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  if (reduce) {
    return (
      <section
        id="kehwa"
        aria-labelledby="kehwa-title"
        className="relative bg-gradient-to-b from-cream to-saffron-veil/60"
      >
        <div className="gutter section-break grid grid-cols-1 items-center gap-y-12 lg:grid-cols-12 lg:gap-x-10">
          <div className="col-span-12 lg:col-span-7">
            <h2
              id="kehwa-title"
              className="font-display text-[clamp(2rem,4.2vw,3.4rem)] leading-none"
            >
              {kehwa.heading}
            </h2>
            <p className="mt-3 max-w-[40ch] text-sm leading-relaxed text-walnut/70">
              {kehwa.intro}
            </p>
            <ol className="mt-8 max-w-[52ch] space-y-5 border-l border-walnut/20 pl-5">
              {kehwa.steps.map((item) => (
                <li key={item.id}>
                  <p className="font-display text-xl leading-none">{item.title}</p>
                  <p className="mt-2 text-sm leading-relaxed text-walnut/70">{item.body}</p>
                </li>
              ))}
            </ol>
          </div>
          <div className="col-span-12 lg:col-span-4 lg:col-start-9">
            <Glass />
          </div>
        </div>
        <ClosingPhoto />
      </section>
    );
  }

  return (
    <section
      id="kehwa"
      aria-labelledby="kehwa-title"
      className="relative bg-gradient-to-b from-cream via-cream to-saffron-veil/60"
    >
      <div ref={trackRef} className="relative h-[210vh] lg:h-[240vh]">
        <div className="sticky top-0 flex h-[100svh] items-center overflow-hidden">
          <div className="gutter grid w-full grid-cols-1 items-center gap-y-8 lg:grid-cols-12 lg:gap-x-10">
            <div className="col-span-12 lg:col-span-6">
              <h2
                id="kehwa-title"
                className="font-display text-[clamp(2rem,4.2vw,3.4rem)] leading-none"
              >
                {kehwa.heading}
              </h2>
              <p className="mt-3 max-w-[40ch] text-sm leading-relaxed text-walnut/70">
                {kehwa.intro}
              </p>

              <div className="relative mt-8 h-[180px] w-full max-w-full sm:h-[165px] lg:max-w-[48ch]">
                <span
                  aria-hidden="true"
                  className="absolute top-0 left-0 h-full w-px bg-walnut/15"
                />
                <motion.span
                  aria-hidden="true"
                  style={{ height: rail }}
                  className="absolute top-0 left-0 w-px bg-chilli"
                />
                {kehwa.steps.map((item, index) => (
                  <motion.div
                    key={item.id}
                    aria-hidden={index !== step}
                    animate={{ opacity: index === step ? 1 : 0, y: index === step ? 0 : 10 }}
                    transition={{ duration: 0.4, ease: EASE }}
                    className="absolute inset-0 pl-5"
                  >
                    <p className="font-display text-2xl leading-none text-walnut">{item.title}</p>
                    <p className="mt-2.5 max-w-full text-sm leading-relaxed text-walnut/70 lg:max-w-[46ch]">
                      {item.body}
                    </p>
                  </motion.div>
                ))}
              </div>

              <ol className="sr-only">
                {kehwa.steps.map((item) => (
                  <li key={item.id}>
                    {item.title}: {item.body}
                  </li>
                ))}
              </ol>
            </div>

            <div className="col-span-12 lg:col-span-5 lg:col-start-8">
              <Glass scale={liquid} />
            </div>
          </div>
        </div>
      </div>

      <ClosingPhoto />
    </section>
  );
}
