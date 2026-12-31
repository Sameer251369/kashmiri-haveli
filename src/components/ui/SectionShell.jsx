import { KhatambandLattice } from './Ornaments.jsx';

const tones = {
  cream: 'bg-cream text-walnut',
  'saffron-veil': 'bg-saffron-veil text-walnut',
  'warm-stone': 'bg-warm-stone text-walnut',
  walnut: 'bg-walnut text-cream',
};

/**
 * Band wrapper. Spacing uses exactly two tiers: `tight` between related blocks,
 * `break` at act boundaries — never one uniform rhythm down the page.
 */
export default function SectionShell({
  id,
  labelledBy,
  tone = 'cream',
  spacing = 'tight',
  lattice = false,
  className = '',
  children,
}) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={`relative overflow-hidden ${tones[tone] ?? tones.cream} ${
        spacing === 'break' ? 'section-break' : 'section-tight'
      } ${className}`}
    >
      {lattice ? <KhatambandLattice /> : null}
      <div className="gutter relative">{children}</div>
    </section>
  );
}
