import { business } from '../data/site.js';

/** Every contact route is derived from the single business record in src/data/site.js. */

export const toTelHref = (dial = business.phone.dial) => `tel:${dial}`;

export const toWhatsAppHref = (message = 'Hello, I would like to order from The Kashmiri Haveli.') =>
  `https://wa.me/${business.phone.whatsapp}?text=${encodeURIComponent(message)}`;

export const toDirectionsHref = () =>
  `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(business.address.mapsQuery)}`;

export const toMapEmbedHref = () =>
  `https://www.google.com/maps?q=${encodeURIComponent(business.address.mapsQuery)}&output=embed`;

export const formatHoursRange = ({ opens, closes }) => `${opens} – ${closes}`;

export const formatIndex = (index, total) =>
  `${String(index + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
