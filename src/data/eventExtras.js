/*
 * Extra details for particular events, keyed by the event's slug (the part
 * after /events/ in its address). The events themselves live in Supabase;
 * this file holds what the database has no column for. Edit here and push.
 *
 *   places, booked – for an event with a fixed number of places. The status
 *                    line ("1 place left", "Sold out") is worked out from
 *                    these. Leave both out for no status line.
 *   status         – or a status line written by hand, e.g. 'Last few places'.
 *   page           – the event's own full page on this site. Cards link there,
 *                    and /events/<slug> redirects there (vercel.json), so
 *                    there is one page for the event.
 *   bookUrl        – where "Book" goes, when the event's booking link in the
 *                    database points at a page on this site.
 *   price, price_high – shown instead of the event's price in the database
 *                    (/admin > Events). Leave both out to use the database's.
 */
import { eventPath, eventPriceText } from '../lib/events';

export const NORFOLK_SLUG = 'spring-yoga-immersion-may-2027';

export const EVENT_EXTRAS = {
  // Norfolk retreat, 6–9 May 2027. Sold out on 30 December 2026: the cards
  // and the retreat page say "Sold out" and have no Book button. If a place
  // comes free, the wording in NorfolkRetreat.jsx, pages.js and llms.js is
  // written by hand and needs changing as well as `booked`.
  [NORFOLK_SLUG]: {
    places: 10,
    booked: 10,
    // The full range across the rooms, not only the last bed's £825.
    price: 625,
    price_high: 1195,
    page: '/norfolk-retreat',
    bookUrl: 'https://yorigam.com/book/0598a6673f16f55fa16313fc144b9453',
  },
};

const extras = (event) => EVENT_EXTRAS[event?.slug] || {};

// Places left, or null when the event doesn't count places.
export function placesLeft(event) {
  const { places, booked } = extras(event);
  return places == null || booked == null ? null : Math.max(0, places - booked);
}

// "£30", "£625 to £1,195", or null.
export function eventPrice(event) {
  const { price, price_high } = extras(event);
  return eventPriceText(price == null ? event : { price, price_high });
}

export const isSoldOut = (event) => placesLeft(event) === 0;

// "1 place left", "3 places left", "Sold out", a hand-written status, or null.
export function eventStatus(event) {
  const left = placesLeft(event);
  if (left === null) return extras(event).status || null;
  if (left === 0) return 'Sold out';
  return `${left} place${left === 1 ? '' : 's'} left`;
}

// Where an event's details are: its own full page if it has one, else /events/<slug>.
export const eventLink = (event) => extras(event).page || eventPath(event);

// Where "Book" goes: a booking page off this site, or null (no Book button)
// when there is none or the event is sold out.
export function eventBookUrl(event) {
  if (isSoldOut(event)) return null;
  const own = /^https?:\/\/(www\.)?ammarbass\.com(\/|$)/;
  const url = extras(event).bookUrl || event?.booking_link || null;
  return url && !own.test(url) ? url : null;
}
