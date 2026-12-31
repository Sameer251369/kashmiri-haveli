import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { menu, placeholderNotes } from '../data/site.js';
import { panelSwap } from '../lib/motion.js';
import MenuTabs from '../components/ui/MenuTabs.jsx';
import Placeholder from '../components/ui/Placeholder.jsx';
import SectionShell from '../components/ui/SectionShell.jsx';
import { ChinarDivider } from '../components/ui/Ornaments.jsx';

const tagStyles = {
  veg: 'border-walnut/35 text-walnut/80',
  'non-veg': 'border-chilli/50 text-chilli-deep',
  signature: 'border-transparent bg-chilli-pale px-2 text-chilli-deep',
};

const tagLabels = {
  veg: 'Veg',
  'non-veg': 'Non-veg',
  signature: 'Signature',
};

export default function MenuSection() {
  const [activeId, setActiveId] = useState(menu[0].id);
  const active = menu.find((category) => category.id === activeId) ?? menu[0];

  return (
    <SectionShell id="menu" labelledBy="menu-title" tone="cream" spacing="break">
      <div className="grid grid-cols-12 gap-x-6 gap-y-8 lg:gap-x-12">
        <div className="col-span-12 lg:col-span-4">
          <div className="lg:sticky lg:top-24">
            <h2 id="menu-title" className="text-display-fluid">
              Menu
            </h2>
            <p className="mt-3 max-w-[30ch] text-sm leading-relaxed text-walnut/70">
              Four ways through the meal, from small plates to the tea at the end.
            </p>

            <MenuTabs
              categories={menu}
              activeId={activeId}
              onChange={setActiveId}
              className="mt-6 lg:mt-7"
            />

            <ChinarDivider className="mt-8 hidden max-w-[260px] opacity-90 lg:block" />
          </div>
        </div>

        <div className="col-span-12 lg:col-span-8">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={active.id}
              role="tabpanel"
              id={`menu-panel-${active.id}`}
              aria-labelledby={`menu-tab-${active.id}`}
              tabIndex={0}
              variants={panelSwap}
              initial="hidden"
              animate="show"
              exit="exit"
            >
              <div className="flex flex-wrap items-end justify-between gap-4">
                <p className="max-w-[44ch] font-display text-lg leading-snug text-walnut/85 sm:text-xl">
                  {active.blurb}
                </p>
                <ul className="flex items-center gap-3 text-[0.72rem] text-walnut/75" aria-label="Dietary marks">
                  <li className="flex items-center gap-1.5">
                    <span
                      aria-hidden="true"
                      className="size-2.5 rounded-[1px] border border-walnut/50"
                    />
                    Veg
                  </li>
                  <li className="flex items-center gap-1.5">
                    <span
                      aria-hidden="true"
                      className="size-2.5 rounded-[1px] border border-chilli/70"
                    />
                    Non-veg
                  </li>
                </ul>
              </div>

              <ul className="mt-7 border-t border-walnut/12">
                {active.items.map((item) => (
                  <li key={item.id} className="border-b border-walnut/10 py-4">
                    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                      <span className="text-[0.95rem] font-medium text-walnut">{item.name}</span>
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className={`rounded-control border px-1.5 py-0.5 text-[0.62rem] tracking-[0.06em] uppercase ${tagStyles[tag]}`}
                        >
                          {tagLabels[tag]}
                        </span>
                      ))}
                      <span aria-hidden="true" className="leader-dots" />
                      <span
                        className="tabular-figures text-sm text-walnut/60"
                        aria-label="Price not published yet"
                      >
                        —
                      </span>
                    </div>
                    <p className="mt-1.5 max-w-[56ch] text-sm leading-relaxed text-walnut/75">
                      {item.description}
                    </p>
                  </li>
                ))}
              </ul>

              <div className="mt-5 space-y-2">
                <Placeholder note={placeholderNotes.prices} />
                <Placeholder note={placeholderNotes.menu} />
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </SectionShell>
  );
}
