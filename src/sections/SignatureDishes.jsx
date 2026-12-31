import { signatureDishes } from '../data/site.js';
import DishCard from '../components/ui/DishCard.jsx';
import SectionShell from '../components/ui/SectionShell.jsx';
import Reveal from '../components/ui/Reveal.jsx';

/** Graded row: sizes and vertical offsets fall away from the leader plate. */
const layout = [
  { span: 'lg:col-span-4', aspect: 'tall', offset: '' },
  { span: 'lg:col-span-3', aspect: 'portrait', offset: 'lg:mt-10' },
  { span: 'lg:col-span-3', aspect: 'square', offset: 'lg:mt-4' },
  { span: 'lg:col-span-2', aspect: 'square', offset: 'lg:mt-16' },
];

export default function SignatureDishes() {
  return (
    <SectionShell
      id="signature"
      labelledBy="signature-title"
      tone="saffron-veil"
      spacing="break"
      lattice
    >
      <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <h2 id="signature-title" className="text-display-fluid max-w-[14ch]">
          Signature Dishes
        </h2>
        <p className="max-w-[42ch] text-sm leading-relaxed text-walnut/75 lg:text-right">
          Trout and butter chicken come out of the kitchen all day. Two wazwan plates are on the way
          to this page.
        </p>
      </div>

      <Reveal className="mt-10 lg:mt-14">
        <div className="scrollbar-hidden -mx-5 flex snap-x snap-mandatory items-start gap-4 overflow-x-auto px-5 pb-4 sm:-mx-8 sm:px-8 lg:mx-0 lg:grid lg:grid-cols-12 lg:gap-5 lg:overflow-visible lg:px-0 lg:pb-0">
          {signatureDishes.map((dish, index) => {
            const cell = layout[index] ?? layout[layout.length - 1];
            return (
              <DishCard
                key={dish.id}
                dish={dish}
                index={index}
                imageAspect={cell.aspect}
                className={`w-[76vw] shrink-0 snap-start sm:w-[19rem] lg:w-auto ${cell.span} ${cell.offset}`}
              />
            );
          })}
        </div>
      </Reveal>
    </SectionShell>
  );
}
