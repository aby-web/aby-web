/*
 * Single source of truth for private session prices and formats.
 *
 * Used by /private-sessions, the homepage, llms.txt and the FAQ answers. Change a price
 * here and every page (and the search-engine data) picks it up.
 */

// When the prices below last changed; shown under the price list.
export const PRICES_UPDATED = '2026-12-22';

export const PRICE_60 = 85;
export const PRICE_75 = 90;
export const PACK_SIZE = 5;
export const PACK_DISCOUNT = 10; // per cent
export const HOME_VISIT_FROM = 10; // pounds extra for a home visit, depending on distance

// The discovery call is 15 minutes. The Calendly event is a 15-minute event;
// only its address still says "30min" (confirmed by Ammar, 21 Nov 2026).
// Every discovery call button on the site reads this one link.
export const CALENDLY_URL = 'https://calendly.com/ammar-ammarbass/30min';

// WhatsApp for private session enquiries. Change the number here only.
export const PRIVATE_WHATSAPP_NUMBER = '447877786632';
export const PRIVATE_WHATSAPP_URL = `https://wa.me/${PRIVATE_WHATSAPP_NUMBER}`;

// Rows for the visible price list.
export const pricing = [
  { label: '60-minute session', price: `£${PRICE_60}` },
  { label: '75-minute session', price: `£${PRICE_75}` },
  { label: `${PACK_SIZE}-session pack`, price: `${PACK_DISCOUNT}% off, pre-paid, no expiry` },
  { label: 'Online', price: 'Same prices' },
  { label: 'Home visit', price: `From £${HOME_VISIT_FROM} extra` },
  { label: 'Small group (friends or colleagues)', price: 'Price on request' },
  { label: 'Discovery call', price: 'Free — 15 min' },
];

// Offers for the JSON-LD block.
export const offers = [
  { '@type': 'Offer', name: '60-minute session', price: String(PRICE_60), priceCurrency: 'GBP' },
  { '@type': 'Offer', name: '75-minute session', price: String(PRICE_75), priceCurrency: 'GBP' },
];

// One-sentence summary for FAQ answers.
export const priceSummary =
  `£${PRICE_60} for 60 minutes or £${PRICE_75} for 75 minutes, ` +
  `with ${PACK_DISCOUNT}% off a pre-paid pack of ${PACK_SIZE} sessions`;

// The three ways to have a session.
export const formats = [
  {
    name: 'In the studio',
    text: 'My quiet loft studio in West Hampstead, NW6, set up for one-to-one practice. Mats and props are provided, and the address is sent when you book.',
  },
  {
    name: 'Online',
    text: 'From wherever you are. Same structure, same attention, same prices.',
  },
  {
    name: 'At your home',
    text: `I come to you, as long as you have room for a mat. Home visits are from £${HOME_VISIT_FROM} extra, depending on where you are.`,
  },
];
