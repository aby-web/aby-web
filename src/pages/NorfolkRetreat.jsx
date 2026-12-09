import { Helmet } from 'react-helmet-async';
import PageMeta from '../components/PageMeta';
import Nav from '../components/Nav';
import Footer from '../components/Footer';
import { personRef } from '../data/schema';
import { NORFOLK_BOOKINGS_OPENED } from '../data/bookingsOpened';
import { btn } from '../components/ui';

// Spring Yoga Immersion 2027, from the pre-launch brochure (Google Drive:
// Yoga/Retreats/Norfolk 2027). ina-ammar.webp is from the original photo; the rest are cropped from the brochure pages,
// so they top out around 400–1360px wide; swap in the originals if they turn up.

const IMG = '/images/norfolk-2027';
const BOOK_URL = 'https://yorigam.com/book/0598a6673f16f55fa16313fc144b9453';

const DESCRIPTION =
  'A three-night yoga retreat near Norwich, 6–9 May 2027, with Ina and Ammar. 11 hours of practice, home-cooked vegetarian food, sauna, ice bath and hot tub. One place left.';

// The one place still free (December 2026). The other rooms are full.
const LAST_SPOT = 'Last spot: 1 bed in a twin shared room with ensuite, £825';
const PLACES = 10;
const BOOKED = 9;

// "10 places" struck through, then how many are booked and left.
const PlacesLine = ({ dark = false }) => (
  <>
    <s className={dark ? 'text-[#B8A584]' : 'text-[#5C4A36]'}>{PLACES} places</s>{' '}
    {BOOKED} booked · {PLACES - BOOKED} left
  </>
);

// A row of dots, one per place: filled for booked, an open ring for the place still free.
const PlacesDots = ({ dark = false }) => (
  <span role="img" aria-label={`${BOOKED} of ${PLACES} places booked, ${PLACES - BOOKED} left`} className="flex gap-1.5">
    {Array.from({ length: PLACES }, (_, i) =>
      i < BOOKED ? (
        <span key={i} className={`w-3 h-3 rounded-full ${dark ? 'bg-[#C9A878]' : 'bg-[#785E3D]'}`} />
      ) : (
        <span key={i} className={`w-3 h-3 rounded-full border-2 ${dark ? 'border-[#F4EFE6]' : 'border-[#1C1410]'}`} />
      )
    )}
  </span>
);

const stats = [
  ['3', 'nights away from the city'],
  ['11 h', 'of practice: 6 classes, 2 workshops'],
  ['2', 'teachers, one small group'],
  ['6', 'home-cooked meals, plus snacks'],
];

const practice = [
  ['Morning practice', 'With Ina. Starting the day with meditation and a breath-led vinyasa flow.'],
  ['Afternoon workshop', "With Ina and Ammar. Two hours of technique, breakdown and drills. Workshops are focused on inversions and backbends. They're built step by step so you leave with skills for your own practice."],
  ['Evening practice', 'With Ammar. Challenging practice, cultivating heat with a focus on the mind.'],
];

const day = [
  ['From 7:30', 'Optional self-serve light breakfast'],
  ['9:00–10:15', <><strong className="font-medium text-[#1C1410]">Morning practice</strong> · Ina</>],
  ['10:30', 'Wholesome vegetarian brunch*'],
  ['11:30–14:00', 'Free time: sauna, hot tub, ice bath, garden, walks, rest'],
  ['14:00–16:00', <><strong className="font-medium text-[#1C1410]">Workshop</strong> · Ina and Ammar</>],
  ['16:00–18:00', 'Free time and snacks'],
  ['18:00–19:15', <><strong className="font-medium text-[#1C1410]">Evening practice</strong> · Ammar</>],
  ['19:30', 'Delicious vegetarian dinner'],
  ['21:00', 'Socialising and board games'],
];

const food = [
  ['energy-balls', 'Homemade energy balls'],
  ['tapioca', 'Coconut tapioca pudding'],
  ['hummus', 'Hummus'],
  ['pancakes', 'Banana pancakes with blueberries'],
  ['curry', 'Vegetable and tofu curry'],
  ['quinoa-salad', 'Roasted vegetable quinoa salad'],
  ['pasta', 'Penne in tomato sauce'],
  ['omelette', 'Omelette with salad leaves'],
  ['greek-salad', 'Greek salad'],
];

const house = [
  ['studio', 'The studio'],
  ['lounge', 'The lounge'],
  ['dining', 'The dining table'],
  ['hot-tub', 'The hot tub'],
  ['bedroom', 'A bedroom'],
  ['bathroom', 'A bathroom'],
];

const rooms = [
  { name: 'Triple', detail: '3 single beds, shared bathroom', price: '£625', unit: 'pp', full: true },
  { name: 'Twin', detail: '2 single beds, shared bathroom', price: '£725', unit: 'pp', full: true },
  { name: 'Ensuite twin', detail: 'Your own shower room, shared with one other guest', price: '£825', unit: 'pp', note: '1 bed left', highlight: true },
  { name: 'The Cabin', detail: 'Private garden cabin, king bed, ensuite · for 1 or 2', price: '£1,195', unit: 'for one', full: true },
];

const included = [
  '3 nights at The House of Bohème',
  '11 hours of yoga: 6 classes, 2 workshops',
  '6 meals cooked by Ina + home-made snacks & granola',
  'Tea, coffee and mocktails',
  'Sauna, ice bath and hot tub',
  'Mats, props, towels and toiletries',
];

const Eyebrow = ({ children }) => (
  <p className="text-xs uppercase tracking-[0.2em] text-[#785E3D] mb-3">{children}</p>
);

const Photo = ({ name, alt, caption, className = '' }) => (
  <figure>
    <img src={`${IMG}/${name}.webp`} alt={alt} loading="lazy" className={`w-full object-cover rounded-lg ${className}`} />
    {caption && <figcaption className="text-base text-[#5C4A36] mt-2">{caption}</figcaption>}
  </figure>
);

export default function NorfolkRetreat() {
  return (
    <div className="min-h-screen bg-[#F4EFE6]">
      <PageMeta path="/norfolk-retreat" />
      <Helmet>
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Event",
            "name": "Spring Yoga Immersion 2027",
            "description": DESCRIPTION,
            "startDate": "2027-05-06T15:00:00+01:00",
            "endDate": "2027-05-09T12:00:00+01:00",
            "eventAttendanceMode": "https://schema.org/OfflineEventAttendanceMode",
            "eventStatus": "https://schema.org/EventScheduled",
            "location": {
              "@type": "Place",
              "name": "The House of Bohème",
              "address": { "@type": "PostalAddress", "addressLocality": "Near Norwich", "addressRegion": "Norfolk", "addressCountry": "GB" }
            },
            "image": "https://ammarbass.com/images/og-norfolk-2027.jpg",
            "organizer": personRef,
            "performer": [
              { "@type": "Person", "name": "Ina" },
              { "@type": "Person", "name": "Ammar Bass" }
            ],
            "offers": {
              "@type": "Offer",
              "name": "1 bed in a twin shared room with ensuite",
              "price": "825",
              "priceCurrency": "GBP",
              "availability": "https://schema.org/LimitedAvailability",
              "validFrom": NORFOLK_BOOKINGS_OPENED,
              "url": "https://ammarbass.com/norfolk-retreat"
            }
          })}
        </script>
      </Helmet>

      <Nav theme="light" />

      {/* Intro */}
      <section className="px-6 md:px-12 pt-32 pb-16">
        <div className="max-w-5xl mx-auto">
          <Eyebrow>UK retreat · Norfolk · Ina and Ammar</Eyebrow>
          <h1 className="text-5xl md:text-6xl font-light text-[#1C1410] leading-tight mb-6">
            Spring Yoga Immersion
          </h1>
          <p className="text-lg md:text-xl text-[#5C4A36] max-w-2xl mb-10">
            Three days of practice, learning and good company. A beautiful space in the English countryside.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6 mb-10">
            <Photo name="ina-ammar" alt="Ina and Ammar in triangle pose in a forest" caption="Ina and Ammar" className="aspect-[19/20]" />
            <Photo name="studio-wide" alt="The retreat studio with meditation cushions and a gong" caption="The space" className="aspect-[19/20]" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">
            {[
              ['6–9 May 2027', 'Thursday to Sunday, 3 nights'],
              ['Norfolk, UK', '2 hours away from London'],
            ].map(([head, sub]) => (
              <div key={head} className="border-t border-[#1C1410]/70 pt-3">
                <p className="text-lg text-[#1C1410]">{head}</p>
                <p className="text-base text-[#5C4A36]">{sub}</p>
              </div>
            ))}
            <div className="border-t border-[#1C1410]/70 pt-3">
              <p className="text-lg text-[#1C1410]"><PlacesLine /></p>
              <div className="mt-2 mb-1"><PlacesDots /></div>
              <p className="text-base text-[#5C4A36]">Last bed: ensuite twin</p>
            </div>
          </div>

          <p className="text-[17px] text-[#5C4A36] leading-relaxed max-w-3xl mb-10">
            This retreat brings together strong practice, workshops and home-cooked food. A small group of lovely people sharing a garden, sauna, ice bath and wood-fired hot tub.
          </p>

          <div className="bg-[#1C1410] rounded-lg p-6 md:p-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-[#C9A878] mb-3">6–9 May 2027 · Norfolk</p>
              <p className="text-[17px] text-[#F4EFE6] mb-2"><PlacesLine dark /></p>
              <div className="mb-4"><PlacesDots dark /></div>
              <p className="text-xl md:text-2xl font-light text-[#F4EFE6] leading-snug">{LAST_SPOT}</p>
            </div>
            <a href={BOOK_URL} target="_blank" rel="noopener noreferrer" className={`${btn('primaryOnDark')} shrink-0`}>
              Book the last place
            </a>
          </div>
        </div>
      </section>

      {/* Why */}
      <section className="bg-[#EAE0CF] px-6 md:px-12 py-20">
        <div className="max-w-5xl mx-auto">
          <Eyebrow>Why we're doing this</Eyebrow>
          <h2 className="text-3xl md:text-4xl font-light text-[#1C1410] mb-6 max-w-3xl leading-snug">
            A weekend of yoga practice, workshops, good food and good company
          </h2>
          <div className="space-y-4 text-[17px] text-[#5C4A36] leading-relaxed max-w-3xl mb-10">
            <p>
              Our favourite part of every retreat has been the people — conversations over dinner, practising side by side, walks in the garden, games, laughter and the friendships that carry on long after.
            </p>
            <p>
              This weekend is a chance to step out of a busy world and spend time together: yoga, good food, a lot of learning, board games, quality time and the space to take from it whatever you need.
            </p>
          </div>
          <Photo name="group-class" alt="Ammar and Ina leading a full yoga class in a London studio" caption="Leading 120 Power in London" className="aspect-[2/1] mb-10" />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map(([n, label]) => (
              <div key={n} className="border-t border-[#1C1410]/70 pt-3">
                <p className="text-3xl font-light text-[#1C1410] mb-1">{n}</p>
                <p className="text-base text-[#5C4A36]">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Practice */}
      <section className="px-6 md:px-12 py-20">
        <div className="max-w-5xl mx-auto">
          <Eyebrow>The practice</Eyebrow>
          <h2 className="text-3xl md:text-4xl font-light text-[#1C1410] mb-8">Strong practice, side by side</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
            {practice.map(([head, text]) => (
              <div key={head} className="bg-white border border-[#C9B99A] rounded-lg p-6">
                <p className="text-[#1C1410] font-medium mb-2">{head}</p>
                <p className="text-[17px] text-[#5C4A36] leading-relaxed">{text}</p>
              </div>
            ))}
          </div>
          <div className="grid grid-cols-3 gap-3 md:gap-4">
            <Photo name="practice-handstand" alt="Students practising handstands on an outdoor deck" className="aspect-[4/5]" />
            <Photo name="group-mountains" alt="A retreat group jumping for a photo in the mountains" className="aspect-[4/5]" />
            <Photo name="practice-deck" alt="Students in warrior pose on an outdoor deck among trees" className="aspect-[4/5]" />
          </div>
          <p className="text-base text-[#5C4A36] mt-4">Recommended for students who have yoga experience.</p>
        </div>
      </section>

      {/* Day on retreat */}
      <section className="bg-[#EAE0CF] px-6 md:px-12 py-20">
        <div className="max-w-3xl mx-auto">
          <div className="flex items-baseline justify-between border-b border-[#1C1410] pb-3 mb-1">
            <p className="text-xs uppercase tracking-[0.2em] text-[#785E3D]">A day on retreat</p>
            <p className="text-base text-[#5C4A36]">Friday and Saturday</p>
          </div>
          <dl className="divide-y divide-[#C9B99A] mb-3">
            {day.map(([time, what]) => (
              <div key={time} className="grid grid-cols-[110px_1fr] sm:grid-cols-[140px_1fr] gap-4 py-3">
                <dt className="text-[17px] text-[#5C4A36]">{time}</dt>
                <dd className="text-[17px] text-[#1C1410]">{what}</dd>
              </div>
            ))}
          </dl>
          <p className="text-xs text-[#5C4A36] mb-8">* Suitable for vegans</p>
          <div className="space-y-3 text-[16px] text-[#5C4A36] leading-relaxed mb-10">
            <p><strong className="font-medium text-[#1C1410]">Thursday</strong> · Arrive from 15:00, opening circle at 17:00, opening vinyasa with Ammar, then dinner.</p>
            <p><strong className="font-medium text-[#1C1410]">Sunday</strong> · Closing practice and circle at 9:00, then a farewell brunch.</p>
          </div>
          <div className="bg-[#F4EFE6] border border-[#C9B99A] rounded-lg p-6">
            <p className="text-[#1C1410] font-medium mb-2">Getting there</p>
            <p className="text-[17px] text-[#5C4A36] leading-relaxed">
              Liverpool Street to Norwich in about 1½ hours, then a 20-minute taxi. Parking on site, and we'll help you share lifts.
            </p>
          </div>
        </div>
      </section>

      {/* Food */}
      <section className="px-6 md:px-12 py-20">
        <div className="max-w-5xl mx-auto">
          <Eyebrow>The food</Eyebrow>
          <h2 className="text-3xl md:text-4xl font-light text-[#1C1410] mb-6">Meals cooked by Ina</h2>
          <div className="space-y-4 text-[17px] text-[#5C4A36] leading-relaxed max-w-3xl mb-10">
            <p>
              Nourishing, seasonal food made with care by a former professional chef: homemade granola and snacks, generous brunches, and long shared dinners around one table.
            </p>
            <p>Vegetarian, with vegan options. Tell us about any dietary needs when you book.</p>
          </div>
          <div className="grid grid-cols-3 gap-2 md:gap-4">
            {food.map(([name, alt]) => (
              <Photo key={name} name={`food-${name}`} alt={alt} className="aspect-square" />
            ))}
          </div>
        </div>
      </section>

      {/* House */}
      <section className="bg-[#EAE0CF] px-6 md:px-12 py-20">
        <div className="max-w-5xl mx-auto">
          <Eyebrow>The house</Eyebrow>
          <h2 className="text-3xl md:text-4xl font-light text-[#1C1410] mb-6">A calm, private home for the weekend</h2>
          <p className="text-[17px] text-[#5C4A36] leading-relaxed max-w-3xl mb-10">
            The House of Bohème, near Norwich, is our home for three nights. A bright studio, a lounge with a wood burner, a long table for meals, and 1.5 acres of garden with a{' '}
            <strong className="font-medium text-[#1C1410]">sauna, ice bath and wood-fired hot tub</strong>, yours to use in the free time each day.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
            {house.map(([name, caption]) => (
              <Photo key={name} name={`house-${name}`} alt={`${caption} at the retreat house in Norfolk`} caption={caption} className="aspect-[3/4]" />
            ))}
          </div>
        </div>
      </section>

      {/* Rooms and prices */}
      <section className="px-6 md:px-12 py-20">
        <div className="max-w-3xl mx-auto">
          <Eyebrow>Rooms and prices</Eyebrow>
          <h2 className="text-3xl md:text-4xl font-light text-[#1C1410] mb-6 pb-4 border-b border-[#1C1410]">
            Three nights, everything included
          </h2>
          <div className="divide-y divide-[#C9B99A] border-b border-[#C9B99A] mb-4">
            {rooms.map((r) => (
              <div key={r.name} className="flex justify-between items-start gap-6 py-5">
                <div>
                  <p className={`text-lg ${r.highlight ? 'text-[#785E3D]' : 'text-[#1C1410]'}`}>{r.name}</p>
                  <p className="text-[17px] text-[#5C4A36]">{r.detail}</p>
                </div>
                <div className="text-right shrink-0">
                  {r.full ? (
                    <p className="text-lg text-[#5C4A36]">Full</p>
                  ) : (
                    <p className="text-xl text-[#1C1410]">{r.price} <span className="text-base text-[#5C4A36]">{r.unit}</span></p>
                  )}
                  {r.note && <p className="text-base font-medium text-[#785E3D]">{r.note}</p>}
                </div>
              </div>
            ))}
          </div>
          <p className="text-base text-[#5C4A36] mb-8">You'll share the room with one other guest.</p>
          <div className="bg-white border border-[#C9B99A] rounded-lg p-6">
            <p className="text-[#1C1410] font-medium mb-3">Included</p>
            <ul className="space-y-2 mb-5">
              {included.map((item) => (
                <li key={item} className="flex items-start gap-3 text-[17px] text-[#5C4A36]">
                  <span className="text-[#785E3D]">—</span>{item}
                </li>
              ))}
            </ul>
            <p className="text-[17px] text-[#5C4A36] pt-4 border-t border-[#C9B99A]">
              <strong className="font-medium text-[#1C1410]">Not included</strong> · Travel
            </p>
          </div>
        </div>
      </section>

      {/* Book */}
      <section id="book" className="bg-[#EAE0CF] px-6 md:px-12 py-20 scroll-mt-20">
        <div className="max-w-3xl mx-auto">
          <Eyebrow>Book</Eyebrow>
          <h2 className="text-3xl md:text-4xl font-light text-[#1C1410] mb-6">How to book your place</h2>
          <ol className="border-t border-[#1C1410] mb-6">
            {[
              <>Choose the ensuite twin on the booking page.</>,
              <>Pay a <strong className="font-medium text-[#1C1410]">£300 deposit</strong> by bank transfer to hold your place.</>,
              <>Pay the balance by <strong className="font-medium text-[#1C1410]">31 March 2027</strong>. Payment plans possible.</>,
            ].map((step, i) => (
              <li key={i} className="flex gap-6 py-5 border-b border-[#1C1410]/70">
                <span className="text-2xl font-light text-[#785E3D] w-6 shrink-0">{i + 1}</span>
                <span className="text-[17px] text-[#5C4A36] leading-relaxed">{step}</span>
              </li>
            ))}
          </ol>
          <div className="bg-[#F4EFE6] rounded-lg p-5 mb-10 text-[17px] text-[#5C4A36]">
            <strong className="font-medium text-[#1C1410]">{LAST_SPOT}.</strong> The deposit is non-refundable.
          </div>
          <a href={BOOK_URL} target="_blank" rel="noopener noreferrer" className="inline-block px-8 py-4 rounded-full bg-[#1C1410] text-[#F4EFE6] hover:bg-[#2A1E16] transition-colors text-sm uppercase tracking-wide mb-16">
            Book the last place
          </a>

          <Eyebrow>Who's teaching</Eyebrow>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-10">
            <div>
              <p className="text-2xl font-light text-[#1C1410] mb-2">Ina</p>
              <p className="text-[17px] text-[#5C4A36]"><a href="mailto:me@inayoga.co.uk" className="hover:text-[#1C1410]">me@inayoga.co.uk</a></p>
              <p className="text-[17px] text-[#5C4A36]">
                <a href="https://instagram.com/inayo.ga" className="hover:text-[#1C1410]">@inayo.ga</a> ·{' '}
                <a href="https://inayoga.co.uk" className="hover:text-[#1C1410]">inayoga.co.uk</a>
              </p>
            </div>
            <div>
              <p className="text-2xl font-light text-[#1C1410] mb-2">Ammar</p>
              <p className="text-[17px] text-[#5C4A36]"><a href="mailto:ammar@ammarbass.com" className="hover:text-[#1C1410]">ammar@ammarbass.com</a></p>
              <p className="text-[17px] text-[#5C4A36]">
                <a href="https://instagram.com/ammarbass" className="hover:text-[#1C1410]">@ammarbass</a> ·{' '}
                <a href="/" className="hover:text-[#1C1410]">ammarbass.com</a>
              </p>
            </div>
          </div>
          <Photo name="ina-ammar-partner" alt="Ina and Ammar in a partner backbend on a mat" className="aspect-[5/2]" />
        </div>
      </section>

      <Footer />
    </div>
  );
}
