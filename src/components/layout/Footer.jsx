import { business, footer, nav } from '../../data/site.js';
import { formatHoursRange, toDirectionsHref, toTelHref, toWhatsAppHref } from '../../lib/links.js';
import { ChinarDivider } from '../ui/Ornaments.jsx';

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-walnut text-cream">
      <div aria-hidden="true" className="absolute inset-0 khatamband opacity-[0.06]" />

      <div className="gutter relative pt-[clamp(3rem,6vw,4.5rem)] pb-[calc(2rem+4.5rem)] lg:pb-8">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <p className="font-display text-2xl leading-none">{business.name}</p>
            <p className="mt-4 max-w-[44ch] text-sm leading-relaxed text-cream/75">
              {business.descriptor}. Open {business.hours.opens} to {business.hours.closes},{' '}
              {business.hours.days.toLowerCase()}.
            </p>
            <ChinarDivider className="mt-7 max-w-[300px] opacity-75" />
          </div>

          <nav aria-label="Footer">
            <p className="text-[0.7rem] font-semibold tracking-[0.12em] text-cream/80 uppercase">
              On this page
            </p>
            <ul className="mt-4 space-y-1.5">
              {nav.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className="text-sm text-cream/75 transition-colors duration-200 hover:text-cream"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="text-[0.7rem] font-semibold tracking-[0.12em] text-cream/80 uppercase">
              Contact
            </p>
            <ul className="mt-4 space-y-1.5 text-sm text-cream/75">
              <li>
                <a href={toTelHref()} className="tabular-figures hover:text-cream">
                  {business.phone.display}
                </a>
              </li>
              <li>
                <a
                  href={toWhatsAppHref()}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="hover:text-cream"
                >
                  WhatsApp
                </a>
              </li>
              <li>
                <a
                  href={toDirectionsHref()}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="hover:text-cream"
                >
                  Directions
                </a>
              </li>
              <li className="tabular-figures pt-2 text-cream/70">
                {formatHoursRange(business.hours)}, {business.hours.days.toLowerCase()}
              </li>
              <li className="max-w-[28ch] text-cream/70">
                {business.address.line1}, {business.address.line2}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-cream/12 pt-6 sm:flex-row sm:items-start sm:justify-between">
          <p className="tabular-figures text-xs text-cream/75">{footer.copyright}</p>
          <p className="max-w-[56ch] text-xs leading-relaxed text-cream/70">{footer.note}</p>
        </div>
      </div>

      <div aria-hidden="true" className="h-px w-full bg-saffron/40" />
    </footer>
  );
}
