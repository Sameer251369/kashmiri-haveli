import { useRef } from 'react';
import { useInView } from 'framer-motion';
import {
  Bike,
  CarFront,
  Clock,
  MapPin,
  Navigation,
  Phone,
  ShoppingBag,
  UtensilsCrossed,
} from 'lucide-react';
import { SiWhatsapp } from '@icons-pack/react-simple-icons';
import { business } from '../data/site.js';
import {
  formatHoursRange,
  toDirectionsHref,
  toMapEmbedHref,
  toTelHref,
  toWhatsAppHref,
} from '../lib/links.js';
import Button from '../components/ui/Button.jsx';
import SectionShell from '../components/ui/SectionShell.jsx';

const serviceIcons = {
  'dine-in': UtensilsCrossed,
  takeaway: ShoppingBag,
  curbside: CarFront,
  delivery: Bike,
};

export default function Visit() {
  const mapRef = useRef(null);
  const mapInView = useInView(mapRef, { once: true, margin: '0px 0px -12% 0px' });

  return (
    <SectionShell id="visit" labelledBy="visit-title" tone="cream" spacing="break">
      <div className="overflow-hidden rounded-sheet border border-walnut/12">
        <div className="grid lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
          <div className="relative bg-walnut p-[clamp(1.5rem,4vw,2.75rem)] text-cream">
            <div aria-hidden="true" className="absolute inset-0 khatamband opacity-[0.08]" />
            <div className="relative">
              <h2
                id="visit-title"
                className="font-display text-[clamp(1.9rem,3vw,2.5rem)] leading-none"
              >
                Visit Us
              </h2>

              <div className="mt-6 flex gap-3 border-t border-cream/15 pt-5">
                <MapPin
                  aria-hidden="true"
                  className="mt-0.5 size-4 shrink-0 text-saffron"
                  strokeWidth={1.75}
                />
                <address className="text-sm leading-relaxed text-cream/80 not-italic">
                  {business.address.line1}
                  <br />
                  {business.address.line2}
                </address>
              </div>

              <dl className="mt-5 space-y-2.5 border-t border-cream/15 pt-5">
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="flex items-center gap-2 text-[0.7rem] tracking-[0.12em] text-cream/75 uppercase">
                    <Clock aria-hidden="true" className="size-3.5" strokeWidth={1.75} />
                    Hours
                  </dt>
                  <dd className="tabular-figures text-sm text-cream">
                    {formatHoursRange(business.hours)}, {business.hours.days.toLowerCase()}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="flex items-center gap-2 text-[0.7rem] tracking-[0.12em] text-cream/75 uppercase">
                    <Phone aria-hidden="true" className="size-3.5" strokeWidth={1.75} />
                    Phone
                  </dt>
                  <dd>
                    <a href={toTelHref()} className="tabular-figures text-sm text-cream">
                      {business.phone.display}
                    </a>
                  </dd>
                </div>
              </dl>

              <ul className="mt-6 grid grid-cols-2 gap-2">
                {business.services.map((service) => {
                  const Icon = serviceIcons[service.id] ?? UtensilsCrossed;
                  return (
                    <li
                      key={service.id}
                      className="flex items-center gap-2 rounded-control border border-cream/20 px-2.5 py-2 text-xs text-cream/85"
                      title={service.note}
                    >
                      <Icon aria-hidden="true" className="size-3.5 text-saffron" strokeWidth={1.75} />
                      {service.label}
                    </li>
                  );
                })}
              </ul>

              <div className="mt-7 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
                <Button href={toTelHref()} variant="primary" icon={Phone} iconPosition="left">
                  Call
                </Button>
                <Button
                  href={toWhatsAppHref()}
                  variant="secondary"
                  icon={SiWhatsapp}
                  iconPosition="left"
                >
                  WhatsApp
                </Button>
                <Button
                  href={toDirectionsHref()}
                  variant="outline"
                  tone="light"
                  icon={Navigation}
                >
                  Directions
                </Button>
              </div>
            </div>
          </div>

          <div ref={mapRef} className="relative min-h-[340px] bg-cream-deep lg:min-h-[520px]">
            {mapInView ? (
              <iframe
                src={toMapEmbedHref()}
                title={`Map showing ${business.name} at ${business.address.full}`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 h-full w-full border-0"
              />
            ) : (
              <div className="absolute inset-0 grid place-items-center p-6">
                <a
                  href={toDirectionsHref()}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-2 text-sm font-medium text-walnut underline decoration-saffron decoration-2 underline-offset-4"
                >
                  <MapPin aria-hidden="true" className="size-4" strokeWidth={1.75} />
                  Open the map for {business.name}
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </SectionShell>
  );
}
