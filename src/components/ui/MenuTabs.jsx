import { useRef } from 'react';
import { motion } from 'framer-motion';

/**
 * Category switcher. One tablist that is a pill rail on phones and a vertical
 * word list from lg up; arrow keys, Home and End move selection and focus.
 */
export default function MenuTabs({ categories, activeId, onChange, className = '' }) {
  const tabRefs = useRef([]);

  const handleKeyDown = (event, index) => {
    const handled = ['ArrowDown', 'ArrowRight', 'ArrowUp', 'ArrowLeft', 'Home', 'End'];
    if (!handled.includes(event.key)) return;
    event.preventDefault();

    let next = index;
    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') next = (index + 1) % categories.length;
    if (event.key === 'ArrowUp' || event.key === 'ArrowLeft')
      next = (index - 1 + categories.length) % categories.length;
    if (event.key === 'Home') next = 0;
    if (event.key === 'End') next = categories.length - 1;

    onChange(categories[next].id);
    tabRefs.current[next]?.focus();
  };

  return (
    <div
      role="tablist"
      aria-label="Menu categories"
      aria-orientation="vertical"
      className={`scrollbar-hidden flex snap-x gap-2 overflow-x-auto pb-1 lg:flex-col lg:gap-0 lg:overflow-visible lg:pb-0 ${className}`}
    >
      {categories.map((category, index) => {
        const active = category.id === activeId;
        return (
          <button
            key={category.id}
            ref={(node) => {
              tabRefs.current[index] = node;
            }}
            type="button"
            role="tab"
            id={`menu-tab-${category.id}`}
            aria-selected={active}
            aria-controls={`menu-panel-${category.id}`}
            tabIndex={active ? 0 : -1}
            onClick={() => onChange(category.id)}
            onKeyDown={(event) => handleKeyDown(event, index)}
            className={`relative shrink-0 snap-start border px-4 py-2 text-sm transition-colors duration-200 ease-haveli lg:flex lg:w-full lg:items-baseline lg:gap-4 lg:rounded-none lg:border-x-0 lg:border-t-0 lg:border-b lg:px-0 lg:py-4 lg:text-left ${
              active
                ? 'rounded-full border-walnut bg-walnut text-cream lg:border-walnut/15 lg:bg-transparent lg:text-walnut'
                : 'rounded-full border-walnut/25 text-walnut/75 hover:text-walnut lg:border-walnut/15 lg:hover:text-walnut'
            }`}
          >
            <span
              aria-hidden="true"
              className={`hidden size-1.5 shrink-0 translate-y-[-0.15em] rounded-full bg-chilli transition-opacity duration-200 lg:block ${
                active ? 'opacity-100' : 'opacity-0'
              }`}
            />
            <span className="font-display text-base leading-none lg:flex-1 lg:text-[1.65rem] lg:leading-tight">
              {category.label}
            </span>
            <span
              className={`tabular-figures ml-2 text-[0.68rem] lg:ml-0 lg:text-xs ${
                active ? 'text-cream/80 lg:text-walnut/70' : 'text-walnut/70'
              }`}
            >
              {String(category.items.length).padStart(2, '0')}
            </span>
            {active ? (
              <motion.span
                layoutId="menu-tab-underline"
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 hidden h-0.5 bg-chilli lg:block"
                transition={{ type: 'spring', stiffness: 320, damping: 32 }}
              />
            ) : null}
          </button>
        );
      })}
    </div>
  );
}
