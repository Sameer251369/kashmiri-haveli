import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { placeholderNotes, story } from '../data/site.js';
import Reveal from '../components/ui/Reveal.jsx';
import SectionShell from '../components/ui/SectionShell.jsx';
import Placeholder from '../components/ui/Placeholder.jsx';
import { ChinarDivider, SaffronRule } from '../components/ui/Ornaments.jsx';

export default function Story() {
  const photoRef = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: photoRef,
    offset: ['start end', 'end start'],
  });
  const drift = useTransform(scrollYProgress, [0, 1], [reduce ? 0 : -22, reduce ? 0 : 22]);

  return (
    <SectionShell id="story" labelledBy="story-title" tone="warm-stone" spacing="break">
      <div className="grid grid-cols-12 items-start gap-x-6 gap-y-12 lg:gap-x-10">
        <div ref={photoRef} className="relative col-span-12 lg:col-span-6 lg:pb-14">
          <figure className="w-[88%] overflow-hidden rounded-card shadow-plate">
            <motion.img
              src={story.images.ceiling.src}
              alt={story.images.ceiling.alt}
              width={story.images.ceiling.width}
              height={story.images.ceiling.height}
              loading="lazy"
              decoding="async"
              style={{ y: drift }}
              className="aspect-[3/4] w-full scale-105 object-cover"
            />
          </figure>

          <figure className="mt-4 w-[62%] overflow-hidden rounded-card ring-1 ring-cream/60 sm:absolute sm:-bottom-2 sm:right-0 sm:mt-0 sm:w-[52%] sm:shadow-lift">
            <img
              src={story.images.room.src}
              alt={story.images.room.alt}
              width={story.images.room.width}
              height={story.images.room.height}
              loading="lazy"
              decoding="async"
              className="aspect-[4/5] w-full object-cover"
            />
          </figure>
        </div>

        <div className="col-span-12 lg:col-span-5 lg:col-start-8 lg:pt-16">
          <Reveal>
            <h2 id="story-title" className="text-display-fluid">
              {story.heading}
            </h2>
          </Reveal>

          <Reveal delay={0.08}>
            <p className="mt-6 font-display text-xl leading-snug text-walnut sm:text-[1.4rem]">
              {story.lead}
            </p>
          </Reveal>

          <SaffronRule className="my-7 max-w-24" />

          <div className="lead-paragraph space-y-4 text-[0.98rem] leading-relaxed">
            {story.paragraphs.map((paragraph) => (
              <Reveal key={paragraph.slice(0, 24)} delay={0.12} as="p">
                {paragraph}
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.16}>
            <figure className="mt-9 rounded-card bg-cream/75 p-5 ring-1 ring-walnut/10">
              <p className="font-display text-[1.15rem] leading-snug text-walnut/90">
                {story.quote.text}
              </p>
            </figure>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="mt-6">
              <Placeholder note={placeholderNotes.history} className="block" />
            </div>
          </Reveal>

          <ChinarDivider className="mt-10 hidden max-w-[300px] lg:block" />
        </div>
      </div>
    </SectionShell>
  );
}
