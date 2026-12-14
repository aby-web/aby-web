import { Navigate, useParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import PageMeta from '../components/PageMeta';
import Nav from '../components/Nav';
import VacationBanner from '../components/VacationBanner';
import Footer from '../components/Footer';
import NotFound from './NotFound';
import { longDate, venueFor } from '../data/classes';
import { BTN, TEXT } from '../components/ui';
import { SITE } from '../data/pages';
import { personRef } from '../data/schema';
import { eventOffers, eventPath, eventPriceText, useEvents } from '../lib/events';
import useToday from '../lib/useToday';
import { EVENT_BOOKINGS_OPENED } from '../data/bookingsOpened';
import { EVENT_EXTRAS, eventBookUrl, eventStatus } from '../data/eventExtras';

// One event, at /events/<slug>.
//
// Events that existed at the last build have this page written out as static
// HTML. An event added since then is served the empty shell and loads here
// from Supabase; the rebuild triggered by saving it in /admin replaces that
// with the static page about a minute later.

// A one-line description for search results and link previews.
function summary(event) {
  const text = (event.description || '').replace(/\s+/g, ' ').trim();
  if (!text) return `${event.title} with Ammar Bass, ${longDate(event.date)}, ${event.location}.`;
  if (text.length <= 160) return text;
  return text.slice(0, 157).replace(/\s+\S*$/, '') + '…';
}

export default function EventPage() {
  const { slug } = useParams();
  const { events, fresh } = useEvents();
  const today = useToday();

  const event = events?.find((e) => e.slug === slug);

  // An event with its own full page (the Norfolk retreat) has one address:
  // vercel.json redirects /events/<slug> there, and so does this, for a
  // visit that arrives inside the app.
  const fullPage = EVENT_EXTRAS[slug]?.page;
  if (fullPage) return <Navigate to={fullPage} replace />;

  if (!event) {
    // Not in the list we have. Once the current list has loaded, it doesn't exist.
    if (fresh) return <NotFound />;
    return (
      <div className="min-h-screen bg-[#F4EFE6]">
        <Nav theme="light" />
        <div className="pt-40 pb-24 text-center text-[#5C4A36]">Loading event...</div>
      </div>
    );
  }

  const isPast = event.date < today;
  // Venues whose address we know (src/data/classes.js), e.g. HOME Wellness.
  const venue = venueFor(event.location);
  // A link to one of this site's own pages is information, not a booking, so
  // it stays once the event has passed.
  const infoLink = /^https?:\/\/(www\.)?ammarbass\.com\//.test(event.booking_link || '')
    ? event.booking_link.replace(/^https?:\/\/(www\.)?ammarbass\.com/, '')
    : null;
  const url = `${SITE}${eventPath(event)}`;
  const date = longDate(event.date);
  const description = summary(event);
  // Shown on the page and given to search engines, for events still to come.
  const price = isPast ? null : eventPriceText(event);
  const status = isPast ? null : eventStatus(event);
  const book = isPast || infoLink ? null : eventBookUrl(event);
  // Only where Ammar has given the day bookings opened (src/data/bookingsOpened.js).
  const offers = isPast
    ? null
    : eventOffers(event, { pageUrl: url, validFrom: EVENT_BOOKINGS_OPENED[event.slug] });

  return (
    <div className="min-h-screen bg-[#F4EFE6]">
      <PageMeta
        page={{
          path: eventPath(event),
          title: `${event.title}, ${date} | Ammar Bass`,
          description,
          image: event.image_url || `${SITE}/images/og-home.jpg`,
          imageAlt: `${event.title} at ${event.location}`,
          // Event photos are uploaded at their own size, not 1200x630.
          imageSize: event.image_url ? false : undefined,
          index: true,
        }}
      />
      <Helmet>
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Event",
            "name": event.title,
            "description": description,
            "url": url,
            "startDate": event.date,
            "endDate": event.date,
            "eventAttendanceMode": "https://schema.org/OfflineEventAttendanceMode",
            "eventStatus": "https://schema.org/EventScheduled",
            "location": {
              "@type": "Place",
              "name": event.location,
              "address": venue
                ? { "@type": "PostalAddress", "streetAddress": venue.streetAddress, "addressLocality": venue.locality, "postalCode": venue.postalCode, "addressCountry": "GB" }
                : event.location
            },
            "image": event.image_url || `${SITE}/images/og-home.jpg`,
            "organizer": personRef,
            "performer": { "@type": "Person", "name": "Ammar Bass" },
            ...(offers ? { "offers": offers } : {})
          })}
        </script>
      </Helmet>

      <Nav theme="light" />
      <VacationBanner />

      <main className="pt-28 pb-20 px-8 md:px-12">
        <article className="max-w-3xl mx-auto">
          <a
            href="/events"
            className="inline-flex items-center min-h-[44px] text-sm text-[#785E3D] hover:text-[#1C1410] transition-colors"
          >
            ← All events
          </a>

          {/* Date, title, place, then price and the Book button, so they are on
              the first screen on a phone; the photo comes after. */}
          <p className="text-xs uppercase tracking-[0.15em] text-[#785E3D] mt-4 mb-4">
            {date}
            {isPast ? ' · Past event' : ''}
          </p>
          <h1 className="text-4xl sm:text-5xl font-light leading-tight text-[#1C1410] mb-4">
            {event.title}
          </h1>
          <p className="text-lg text-[#1C1410] mb-5">
            {event.location}
            {venue && <span className="block text-[16px] text-[#5C4A36]">{venue.line}</span>}
          </p>
          {(status || price) && (
            <p className="text-[17px] text-[#1C1410] mb-6">
              {status && <span className="font-medium text-[#785E3D]">{status}</span>}
              {status && price && ' · '}
              {price}
            </p>
          )}
          {book && (
            <a href={book} target="_blank" rel="noopener noreferrer" className={`${BTN.primary} w-full sm:w-auto mb-10`}>
              {event.button_label && event.button_label !== 'Details' ? event.button_label : 'Book your place'}
            </a>
          )}

          {event.image_url && (
            <img
              src={event.image_url}
              alt={`Photo for ${event.title} at ${event.location}, ${longDate(event.date)}`}
              className="w-full max-h-[480px] object-cover rounded-lg mb-10"
            />
          )}

          {event.description && (
            <p className={`${TEXT.body} mb-10 whitespace-pre-wrap`}>
              {event.description}
            </p>
          )}

          {isPast ? (
            <p className={TEXT.body}>
              This event has taken place.{' '}
              {infoLink && (
                <>
                  <a href={infoLink} className={TEXT.link}>More about this event</a>.{' '}
                </>
              )}
              <a href="/events" className={TEXT.link}>See what's coming up</a>.
            </p>
          ) : infoLink ? (
            <a href={infoLink} className={BTN.primary}>{event.button_label || 'Details'}</a>
          ) : (
            book && (
              <a href={book} target="_blank" rel="noopener noreferrer" className={BTN.primary}>
                {event.button_label && event.button_label !== 'Details' ? event.button_label : 'Book your place'}
              </a>
            )
          )}
        </article>
      </main>

      <Footer />
    </div>
  );
}
