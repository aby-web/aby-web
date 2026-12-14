import { Helmet } from 'react-helmet-async';
import PageMeta from '../components/PageMeta';
import Nav from '../components/Nav';
import VacationBanner from '../components/VacationBanner';
import Footer from '../components/Footer';
import { longDate } from '../data/classes';
import { BTN, TEXT } from '../components/ui';
import { SITE } from '../data/pages';
import { useEvents } from '../lib/events';
import EventCard from '../components/EventCard';
import { eventLink } from '../data/eventExtras';
import useToday from '../lib/useToday';

// The events list. Upcoming events are cards with price, status and a Book
// button (src/components/EventCard.jsx); past events are a short list. The
// list is written into the page at build time and refreshed from Supabase
// once the page has loaded; see src/lib/events.jsx.

function PastEvent({ event }) {
  return (
    <li className="border-b border-[#C9B99A]">
      <a href={eventLink(event)} className="flex items-center justify-between gap-6 py-4 group">
        <span>
          <span className="block text-xs uppercase tracking-[0.12em] text-[#785E3D] mb-1">{longDate(event.date)}</span>
          <span className="block text-xl font-light text-[#1C1410] group-hover:text-[#785E3D] transition-colors">{event.title}</span>
          <span className="block text-base text-[#5C4A36]">{event.location}</span>
        </span>
        <span aria-hidden="true" className="text-[#785E3D]">→</span>
      </a>
    </li>
  );
}

export default function Events() {
  const { events } = useEvents();
  const today = useToday();
  const loading = events === null;

  const upcomingEvents = (events || []).filter((e) => e.date >= today);
  const pastEvents = (events || []).filter((e) => e.date < today).reverse();

  // Schema.org list of upcoming events, each pointing at its own page.
  const eventsSchema = upcomingEvents.length > 0 ? {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "itemListElement": upcomingEvents.map((event, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "url": `${SITE}${eventLink(event)}`,
      "name": event.title
    }))
  } : null;

  return (
    <div className="min-h-screen bg-[#F4EFE6]">
      <PageMeta path="/events" />
      <Helmet>
        <meta name="keywords" content="yoga events London, yoga retreats UK, 120 Power, arm balances, inversions, vinyasa intensive, yoga retreat Norfolk" />

        {eventsSchema && (
          <script type="application/ld+json">
            {JSON.stringify(eventsSchema)}
          </script>
        )}
      </Helmet>

      <Nav theme="light" />
      <VacationBanner />

      <section className="pt-28 md:pt-32 pb-12 px-8 md:px-12 bg-[#F4EFE6]">
        <div className="max-w-6xl mx-auto">
          <p className={`${TEXT.eyebrow} mb-5`}>Events & retreats</p>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-light leading-tight text-[#1C1410] mb-6">
            Events
          </h1>
          <p className={`${TEXT.body} max-w-2xl`}>
            Events and retreats to develop specific skills and deepen your practice.
          </p>
        </div>
      </section>

      {loading ? (
        <div className="text-center py-20 text-[#5C4A36]">
          Loading events...
        </div>
      ) : (
        <>
          {/* Upcoming Events */}
          {upcomingEvents.length > 0 && (
            <section className="py-12 md:py-18 px-8 md:px-12 bg-[#EAE0CF]">
              <div className="max-w-6xl mx-auto">
                <h2 className="text-3xl font-light text-[#1C1410] mb-8">
                  Upcoming events
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {upcomingEvents.map((event) => (
                    <EventCard key={event.id} event={event} photo />
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* Past Events */}
          {pastEvents.length > 0 && (
            <section className="py-12 md:py-18 px-8 md:px-12 bg-[#F4EFE6]">
              <div className="max-w-6xl mx-auto">
                <h2 className="text-3xl font-light text-[#1C1410] mb-8">
                  Past events
                </h2>
                <ul className="border-t border-[#C9B99A] max-w-3xl">
                  {pastEvents.map((event) => (
                    <PastEvent key={event.id} event={event} />
                  ))}
                </ul>
              </div>
            </section>
          )}

          {upcomingEvents.length === 0 && pastEvents.length === 0 && (
            <section className="py-20 px-8 text-center">
              <p className="text-[#5C4A36]">No events at the moment. Check back soon!</p>
            </section>
          )}
        </>
      )}

      <section className="bg-[#1C1410] px-8 md:px-12 py-12 md:py-18">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-light text-[#F4EFE6] mb-4">Hear about new dates first</h2>
          <p className={`${TEXT.bodyOnDark} mb-8`}>
            One email a month: new classes, 120 Power dates and retreat places before they go public.
          </p>
          <a href="/join" className={BTN.primaryOnDark}>Join the mailing list</a>
        </div>
      </section>

      <Footer />
    </div>
  );
}
