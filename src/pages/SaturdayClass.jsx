import { Helmet } from 'react-helmet-async';
import PageMeta from '../components/PageMeta';
import Nav from '../components/Nav';
import VacationBanner from '../components/VacationBanner';
import Footer from '../components/Footer';
import { personRef } from '../data/schema';
import Testimonials from '../components/Testimonials';
import WhatsAppGroupButton from '../components/WhatsAppGroupButton';
import BookingBar from '../components/BookingBar';
import { BTN, TEXT } from '../components/ui';
import {
  SATURDAY_AREA,
  SATURDAY_BOOKING_URL,
  SATURDAY_PACK_PRICE,
  SATURDAY_PACK_SIZE,
  saturdayPriceText,
  SATURDAY_PRICE,
  SATURDAY_START,
  SATURDAY_VENUE_NAME,
  INDABA_LAST_DAY,
  longDate,
} from '../data/classes';
import useToday from '../lib/useToday';
import { SATURDAY_BOOKINGS_OPENED } from '../data/bookingsOpened';

/*
 * /saturday-class — Ammar's own Saturday class in Marylebone.
 *
 * Copy is from "New copy: Saturday class page" in docs/site-review.md.
 * The facts (venue, price, start date, booking link) come from
 * src/data/classes.js, so they change in one place.
 *
 * Still to confirm with Ammar (search for TODO):
 *   - the level wording below ("Suitable if you have some yoga experience.")
 * The venue name is left out on purpose while the room changes week to week.
 * How long the class ran at Indaba is deliberately left out.
 */

const PAGE_URL = 'https://ammarbass.com/saturday-class';
const OG_IMAGE = 'https://ammarbass.com/images/og-saturday-class.jpg';

// The page's action. Booking is through the WhatsApp group until
// SATURDAY_BOOKING_URL is set in classes.js; then it becomes "Book your place"
// with the WhatsApp group as the second link.
function JoinButtons({ dark = false }) {
  // The light pair is at the top of the page, the dark pair in the closing section.
  const position = dark ? 'page_end' : 'hero';
  if (SATURDAY_BOOKING_URL) {
    return (
      <div className="flex flex-col sm:flex-row sm:flex-wrap gap-4">
        <a href={SATURDAY_BOOKING_URL} target="_blank" rel="noopener noreferrer" className={dark ? BTN.primaryOnDark : BTN.primary}>
          Book your place
        </a>
        <WhatsAppGroupButton position={position} variant={dark ? 'secondaryOnDark' : 'secondary'} />
      </div>
    );
  }
  return <WhatsAppGroupButton position={position} variant={dark ? 'primaryOnDark' : 'primary'} className="w-full sm:w-auto" />;
}

export default function SaturdayClass() {
  const today = useToday();
  const notStartedYet = today < SATURDAY_START;
  const indabaStillOpen = today <= INDABA_LAST_DAY;
  const where = SATURDAY_VENUE_NAME ? `${SATURDAY_VENUE_NAME}, ${SATURDAY_AREA}` : SATURDAY_AREA;

  return (
    <div className="min-h-screen bg-[#F4EFE6]">
      <PageMeta path="/saturday-class" />
      <Helmet>
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Event",
            "name": "Saturday yoga class in Marylebone",
            "description": "A strong 90-minute vinyasa class with time for arm balances and inversions, taught by Ammar Bass. Weekly on Saturdays, 11:30–13:00. Bring your own mat.",
            "url": PAGE_URL,
            "image": OG_IMAGE,
            "startDate": `${SATURDAY_START}T11:30:00+00:00`,
            "endDate": `${SATURDAY_START}T13:00:00+00:00`,
            "eventSchedule": {
              "@type": "Schedule",
              "repeatFrequency": "P1W",
              "byDay": "https://schema.org/Saturday",
              "startDate": SATURDAY_START,
              "startTime": "11:30",
              "endTime": "13:00",
              "scheduleTimezone": "Europe/London"
            },
            "eventAttendanceMode": "https://schema.org/OfflineEventAttendanceMode",
            "eventStatus": "https://schema.org/EventScheduled",
            // The venue name and street address are added once SATURDAY_VENUE_NAME is set.
            "location": {
              "@type": "Place",
              "name": SATURDAY_VENUE_NAME || "Marylebone, London",
              "address": { "@type": "PostalAddress", "addressLocality": "London", "addressCountry": "GB" }
            },
            "organizer": personRef,
            "performer": { "@type": "Person", "name": "Ammar Bass" },
            "offers": [
              {
                "@type": "Offer",
                "name": "Drop-in",
                "price": String(SATURDAY_PRICE),
                "priceCurrency": "GBP",
                "url": SATURDAY_BOOKING_URL || PAGE_URL,
                "availability": "https://schema.org/InStock",
                "validFrom": SATURDAY_BOOKINGS_OPENED
              },
              {
                "@type": "Offer",
                "name": `${SATURDAY_PACK_SIZE}-class pack, no expiry`,
                "price": String(SATURDAY_PACK_PRICE),
                "priceCurrency": "GBP",
                "url": SATURDAY_BOOKING_URL || PAGE_URL,
                "availability": "https://schema.org/InStock",
                "validFrom": SATURDAY_BOOKINGS_OPENED
              }
            ]
          })}
        </script>
      </Helmet>

      <Nav theme="light" />
      <VacationBanner />

      <main>
        {/* Hero */}
        <section className="pt-32 pb-12 px-8 md:px-12">
          <div className="max-w-3xl mx-auto">
            <p className={`${TEXT.eyebrow} mb-6`}>Ammar's Saturday class</p>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-light leading-tight text-[#1C1410] mb-6">
              Saturday yoga class in Marylebone
            </h1>
            <p className="text-lg text-[#1C1410] leading-relaxed mb-8">
              Saturdays, 11:30–13:00{notStartedYet ? `, from ${longDate(SATURDAY_START)}` : ''}. {where}. {saturdayPriceText()}.
            </p>
            <JoinButtons />
          </div>
        </section>

        {/* Main photo */}
        <section className="px-8 md:px-12">
          <div className="max-w-3xl mx-auto">
            <img
              src="/images/saturday/class-low-lunge.webp"
              alt="A full room of students in a low lunge in one of Ammar's classes, with Ammar demonstrating in the centre"
              width="1200"
              height="800"
              className="w-full h-auto rounded-lg"
            />
          </div>
        </section>

        {/* About the class */}
        <section className="px-8 md:px-12 py-16">
          <div className={`max-w-3xl mx-auto space-y-10 ${TEXT.body}`}>
            <p>
              This is the class I taught at Indaba on Saturday mornings.{' '}
              {indabaStillOpen
                ? `Indaba closes at the end of November, so from ${longDate(SATURDAY_START, false)} the class runs independently:`
                : 'Indaba has closed, so the class now runs independently:'}{' '}
              same time, same teacher, and a longer 90-minute practice.
            </p>

            <div>
              <h2 className="text-2xl md:text-[28px] font-light text-[#1C1410] mb-3">What to expect</h2>
              <p>
                A strong vinyasa class with time for arm balances and inversions, taught without music. Suitable if you have some yoga experience: it's not a beginners' class. New to yoga?{' '}
                <a href="/private-sessions" className="text-[#785E3D] underline underline-offset-4 hover:text-[#1C1410]">
                  Start with a private session
                </a>.
              </p>
            </div>

            <div>
              <h2 className="text-2xl md:text-[28px] font-light text-[#1C1410] mb-3">How to join</h2>
              <p>
                {SATURDAY_BOOKING_URL
                  ? `Book a single class or a pack of ${SATURDAY_PACK_SIZE} online (£${SATURDAY_PACK_PRICE}, so £${SATURDAY_PACK_PRICE / SATURDAY_PACK_SIZE} a class, and it never expires). Then join the WhatsApp group, which is how you join the Saturday community: I post the week's address there (the room in Marylebone can change while I settle on a permanent one) and any updates, and you can ask for what you'd like to learn in class.`
                  : 'Join the WhatsApp group. I post the address, how to book and any changes there.'}
              </p>
            </div>

            <div>
              <h2 className="text-2xl md:text-[28px] font-light text-[#1C1410] mb-3">What to bring</h2>
              <p>Bring your own mat and water; I bring the props. Doors open at 11:15.</p>
            </div>

            <div>
              <h2 className="text-2xl md:text-[28px] font-light text-[#1C1410] mb-3">If you can't make it</h2>
              <p>Cancel at least 2 hours before class, and a class you've paid for rolls on to the next week.</p>
            </div>
          </div>
        </section>

        {/* Second photo */}
        <section className="px-8 md:px-12">
          <div className="max-w-3xl mx-auto">
            <img
              src="/images/saturday/class-savasana.webp"
              alt="Students resting in savasana at the end of class while Ammar sits at the front of the room"
              width="1086"
              height="724"
              loading="lazy"
              className="w-full h-auto rounded-lg"
            />
          </div>
        </section>

        <Testimonials page="saturday-class" heading="What students say" />

        {/* Final call to action */}
        <section className="bg-[#1C1410] px-8 md:px-12 py-12 md:py-18">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-light text-[#F4EFE6] mb-4">Come on Saturday</h2>
            <p className={`${TEXT.bodyOnDark} mb-8`}>
              Saturdays, 11:30–13:00 in {SATURDAY_AREA}. {saturdayPriceText()}.
            </p>
            <JoinButtons dark />
          </div>
        </section>
      </main>

      {/* Phones: the join button is always within reach */}
      <BookingBar>
        {SATURDAY_BOOKING_URL ? (
          <a href={SATURDAY_BOOKING_URL} target="_blank" rel="noopener noreferrer" className={`${BTN.primary} flex-1`}>
            Book your place
          </a>
        ) : (
          <WhatsAppGroupButton position="booking_bar" className="flex-1" />
        )}
      </BookingBar>

      <Footer />
    </div>
  );
}
