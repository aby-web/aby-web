# ammarbass.com: improvement plan and backlog

Started 9 December 2026. This is the one list of what Ammar wants improved on the site, taken
from every website session since 8 November 2026, `docs/site-review.md`,
`docs/overnight-report.md`, `SEO_TASKS.md` and the open items in `CLAUDE.md`. Work is driven from
one Claude chat on Ammar's phone. Update this file whenever an item is done or added.

## How we work

1. **One item at a time.** Ammar names an item by its number ("do B2") or sends something new.
   Claude adds anything new to this list first.
2. **Claude builds and checks it.** It runs `npm run build` and checks the page at phone width
   (390px). Small changes go straight live (Ammar's standing rule); anything big or hard to undo
   gets a screenshot first.
3. **Live and ticked.** Claude pushes to `main`, checks the live page, ticks the item here and
   reports in two or three lines.
4. **Monthly check (first of the month).** Claude checks: events coming up and their prices,
   the class schedule against the studios, anything date-bound (holiday banner, sold-out
   notices), Search Console messages Ammar forwards, and the "chatbot test" in C4.

## Done since November (for reference)

Prices and session types (8 Nov); /onboard fields; Norfolk retreat page (14 Nov); Saturday class,
HOME Tuesday class, Indaba removed (21 Nov); site review Stages 1–4, pre-rendering, security
lock-down, admin login messages, analytics events, event prices and search data (21–23 Nov);
Norfolk "last spot" with 9 of 10 booked and Scott's Superprof review (9 Dec).

## A. Waiting on Ammar (Claude can't do these without something from you)

- [x] **A1. Saturday class venue name and booking link.** Done 9 Dec: booking is on Yorigam (£15, or 5 for £70 with no expiry). No venue name on purpose: the room changes while you look for a permanent one, so the site says Marylebone and the address goes in the WhatsApp group. Level confirmed 10 Dec: some yoga experience, not a beginners' class.
- [ ] **A2. A photo of you teaching one student in the loft studio.** The single biggest gap on
      `/private-sessions`; the hero uses the studio photo until then.
- [ ] **A3. A photo of you teaching from the front of a class** for the homepage (it uses the
      Barbican photo).
- [x] **A4. Yorigam logo** Decided 9 Dec: no logo for now; the footer keeps the name in text.
- [ ] **A5. Bookings-opened date for each new event** (`src/data/bookingsOpened.js`), for
      Google's event data.
- [ ] **A6. A second free video** for `/practice`, when you record one.
- [ ] **A8. Reviews from past retreat or bootcamp guests**, for `/norfolk-retreat` (Ammar is collecting).
- [ ] **A7. Retire the old Supabase `default` secret key.** Planned job in `CLAUDE.md` item 1:
      you create a new key, Claude moves the 7 functions to it, you test `/admin`, then you
      delete the old key. Then delete `SUPABASE_ACCESS_TOKEN` from `.env` and supabase.com.

## B. Claude can do now

- [x] **B1. Let Claude edit events from this chat.** Done 9 Dec: you approve each database write in this chat.
- [x] **B2. Retreat price in the database.** Set to £825 on 9 Dec, matching the retreat page.
- [x] **B3. Wording promises in the FAQ and private sessions:** Done 9 Dec: the FAQ no longer promises 8–12 or 10–15 sessions.
- [x] **B4. "Last updated" dates** Done 9 Dec: /schedule shows its last-updated date (`SCHEDULE_UPDATED` in classes.js) and the private prices show theirs (`PRICES_UPDATED` in privateSessions.js). Change them by hand when those change.
- [x] **B5. Search data:** Checked 9 Dec: studios, training and prices match the site; the Saturday 5-class pack was added.
- [ ] **B6. Handstand coaching page** (`/handstand-coaching`, planned in `SEO_TASKS.md` Phase 4
      and in the review as "a new page, later"). **Paused by Ammar, 10 Dec.**
- [ ] **B7. Once Norfolk sells out:** swap the strip to "Sold out", keep the page as a
      past-event page after May. Announce the next retreat only when you say so.
      Places now live in `src/data/eventExtras.js` (`places`, `booked`): set `booked: 10` and every card, `/events` and the retreat page say "Sold out" and the Book buttons go. "One place left" is still written by hand in `NorfolkRetreat.jsx`, `pages.js` (search description) and `llms.js`: change those too.
- [x] **B17. Events one tap from the homepage (14 Dec).** "Coming up" sits straight after the two offer cards, as cards with date, place, status and price, a Book button and Details. `/events` shows the same on each upcoming card; past events are a short list. Event pages show price and Book before the photo. `/events/spring-yoga-immersion-may-2027` redirects permanently (308) to `/norfolk-retreat`, the one retreat page.

- [x] **B18. About accuracy (14 Dec).** "Previously, and as a guest" line removed; training list now: 200-hour at Sivananda Kutir (2021); Rocket with David Kyle; assisted Stewart Gilchrist in his classes; ongoing study with mentors Stewart Gilchrist and Emi Tull. Same wording in structured data and llms.txt. Open: the private /cv still lists "Alignment, Assists & Adjusts, 40h, Stewart Gilchrist, 2025" as a certificate; it stays until Ammar confirms or removes it. The Ikigai Hong Kong event (never ran) is waiting on Ammar's yes to remove it from the database.

- [x] **B8. Content fixes, 10 Dec.** Saturday booking, pack price, cancellation (2 hours, paid class rolls on), props and level on the FAQ, /saturday-class, homepage and /schedule; private sessions' payment, 24-hour notice, no-expiry pack and clothing; Indian descent and Hong Kong moved into the About opening; Sivananda training year corrected to 2021; sentence-case headings.
- [x] **B10. Phone review fixes, 14 Dec.** Own Saturday class lined up with the other rows (with a "My own class" label); bigger About portrait; solid phone menu; "Teaching since 2021. Over 12 classes a week."; full-width photos on the two offer cards; no iPhone auto-link on the footer address; "Class details" button, and both schedule buttons full width on phones; hero photo starts below the menu bar. `/schedule` redesigned: each class is a row with its own Book link, today is marked, the separate studio block is gone. Checked at 360, 390 and 430px.
- [x] **B11. Class times:** Done 14 Dec: Saturday at Flo is now 08:00 Experienced (75 min) and 09:30 Power (60 min), replacing 09:15 Power (75).
- [x] **B12. Footer "Where" block removed, 14 Dec.** It repeated the sentence under the logo; that sentence is unchanged and the structured data still has the location.
- [x] **B13. Homepage hero on phones, 14 Dec.** Photo runs behind the transparent menu bar again (solid on scroll and with the menu open); cropped in so Ammar is about 1.6 times larger, head just below the logo line, logo and menu over the concrete. Holds with the holiday notice (the bar and photo move down together; the photo shrinks to keep the first button on screen). Upright tablets (below 1024px) now use the same stacked layout, because at 768px the headline sat across him. Desktop unchanged.
- [x] **B14. Next classes by the clock, 14 Dec.** The homepage list drops a class once it has started (London time, checked every minute) and leaves today out when nothing is left. Saturday labels now read "My own class · 90 minutes".
- [x] **B15. Private sessions card wording:** Done 14 Dec: "Built around you, whatever your level. In my West Hampstead studio, online, or at your home. From £80."
- [x] **B16. Own Saturday class row on /schedule** has a soft warm tint and a thin brown bar on the left (14 Dec).
- [ ] **B9. Once there are Google reviews, show the star rating near the top of the homepage** (after C2).

## C. Off the site (you do these; Claude can draft text or check)

- [ ] **C1. Google Business Profile** as a service business in West Hampstead, category
      "Yoga instructor", linked to `/private-sessions`.
- [ ] **C2. Google reviews:** ask private clients and Saturday regulars; aim for ten.
- [ ] **C3. Studio links:** ask HOME Wellness, BXR, Flo, Yogarise and MoreYoga to link your
      teacher profile to ammarbass.com.
- [ ] **C4. Monthly chatbot test:** ask ChatGPT, Claude, Perplexity and Google "Who teaches
      private yoga in West Hampstead?" and "Saturday yoga class in Marylebone"; note the answers.
- [ ] **C5. Same one-line description** on Instagram, the WhatsApp group and any directory.
- [ ] **C6. Search Console:** check the three Events issues you validated on 23 Nov have
      cleared; forward any new emails.
- [ ] **C7. Analytics:** mark `book_call_click` and `whatsapp_enquiry_click` as key events.
