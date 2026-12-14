// Weekly class schedule, plus the details of my own Saturday class.
// Edit this file to change the timetable: the schedule page, the homepage,
// the Saturday class page, llms.txt and the menu all read from here.
//
// Dates are 'YYYY-MM-DD' in London time:
//   from  – first class. Before this date the entry shows "From Sat 5 Dec".
//   until – last class (optional). From the next day the entry disappears.
// The schedule is rendered in the visitor's browser, so these switch over on
// the day by themselves. No redeploy or follow-up commit is needed.

// When the timetable last changed; shown on /schedule. Change it by hand
// whenever you edit the schedule or the Saturday class details.
export const SCHEDULE_UPDATED = '2026-12-14';

// ── Ammar's Saturday class ────────────────────────────────────────────────
// Everything about the class is set here and read by /saturday-class, the
// homepage hero note, the schedule card, the menu and the footer.
export const SATURDAY_PAGE = '/saturday-class';
export const SATURDAY_AREA = 'Marylebone';
export const SATURDAY_START = '2026-12-05';
export const SATURDAY_PRICE = 15; // £, drop-in
// A pack of 5 classes for £70 (£14 a class), no expiry. Sold on Yorigam.
export const SATURDAY_PACK_SIZE = 5;
export const SATURDAY_PACK_PRICE = 70;
export const saturdayPriceText = () =>
  `£${SATURDAY_PRICE} drop-in, or ${SATURDAY_PACK_SIZE} classes for £${SATURDAY_PACK_PRICE} with no expiry`;

// Null on purpose (Ammar, 9 Dec 2026): the room in Marylebone changes while
// he looks for a permanent one, so the site says only "Marylebone" and the
// address is posted in the WhatsApp group each week. Set a name here once
// there is a permanent venue and it appears on the page, the schedule card
// and the search-engine data.
export const SATURDAY_VENUE_NAME = null;

// Indaba's last day. Until then the page says Indaba "closes at the end of
// November"; from the next day it says it "has closed". Switches by itself.
export const INDABA_LAST_DAY = '2026-11-30';

export const WHATSAPP_GROUP_URL = 'https://chat.whatsapp.com/CUYlKibLFgpFfFPRXp7O5t?s=qt&p=i&iam=2';
export const WHATSAPP_GROUP_NAME = "Ammar's Saturday 11:30";

// The Yorigam booking page (single class or 5-class pack). The main button on
// /saturday-class is "Book your place"; the WhatsApp group is the second link.
// Set to null to go back to booking through WhatsApp.
export const SATURDAY_BOOKING_URL = 'https://yorigam.com/class/C5FHPslGlgXn0xOYFJWyct-Q5ie7EBrIDFQUwOZ4ySU';

// "Marylebone, W1" or "St Example Hall, Marylebone, W1".
export const saturdayWhere = () =>
  (SATURDAY_VENUE_NAME ? `${SATURDAY_VENUE_NAME}, ` : '') + `${SATURDAY_AREA}, W1`;

export const YORIGAM_URL = 'https://yorigam.com';

const HOME_URL = 'https://homewellness.uk/book-yoga/';
// Flo's West Hampstead studio page: live timetable with booking.
const FLO_URL = 'https://www.floyogastudio.co.uk/west-hampstead';

// Venue addresses, shown on event pages held there.
// `match` is tested against the event's location text.
export const VENUES = [
  {
    match: /home wellness/i,
    name: 'HOME Wellness',
    streetAddress: '7 Erskine Road',
    locality: 'Primrose Hill, London',
    postalCode: 'NW3 3AJ',
    line: '7 Erskine Road, Primrose Hill, NW3 3AJ',
  },
];
export const venueFor = (location) => VENUES.find((v) => v.match.test(location || '')) ?? null;

// The first entry is Ammar's own Saturday class; the rest are the studios,
// each with ONE booking link (`url`).
export const schedule = [
  {
    id: 'saturday-class',
    own: true,
    location: "Ammar's Saturday class",
    area: SATURDAY_AREA,
    url: SATURDAY_PAGE,
    classes: [
      { day: 'Saturday', time: '11:30–13:00', name: 'Vinyasa (90)', from: SATURDAY_START },
    ],
  },
  {
    location: 'HOME Wellness',
    area: 'Primrose Hill',
    address: '7 Erskine Road, Primrose Hill, NW3 3AJ',
    url: HOME_URL,
    classes: [
      { day: 'Tuesday', time: '07:15', name: 'Warm Vinyasa', from: '2026-12-01' },
      { day: 'Wednesday', time: '18:00', name: 'Vinyasa' },
      { day: 'Friday', time: '18:00', name: 'Vinyasa (75)' },
      { day: 'Sunday', time: '10:00', name: 'Vinyasa (75)' },
    ],
  },
  {
    location: 'Flo',
    area: 'West Hampstead',
    url: FLO_URL,
    classes: [
      // "Flo" not "Flow" — named after the studio.
      { day: 'Monday', time: '07:15', name: 'Flo' },
      { day: 'Thursday', time: '16:30', name: 'Handstands' },
      { day: 'Saturday', time: '08:00', name: 'Experienced (75)' },
      { day: 'Saturday', time: '09:30', name: 'Power (60)' },
    ],
  },
  {
    location: 'BXR',
    area: 'Marylebone',
    url: 'https://www.bxrlondon.com/',
    classes: [
      { day: 'Thursday', time: '20:00', name: 'Power' },
    ],
  },
  {
    location: 'Yogarise',
    area: 'Queens Park',
    url: 'https://yogarise.london/book/',
    classes: [
      { day: 'Monday', time: '18:30', name: 'Dynamic Flow' },
    ],
  },
];

// Today's date in London as 'YYYY-MM-DD', whatever the visitor's time zone.
export function londonToday(now = new Date()) {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/London' }).format(now);
}

// The time in London as 'HH:MM' (24-hour), whatever the visitor's time zone.
export function londonTime(now = new Date()) {
  return new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/London', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).format(now);
}

// Dates are formatted by hand, not with toLocaleDateString: the pages are
// pre-rendered at build time and browsers format dates slightly differently
// ("Sat 5 Dec" vs "Sat, 5 Dec"), which would make the built page and the
// browser's version disagree.
const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const parts = (iso) => {
  const d = new Date(iso + 'T12:00:00Z');
  return { day: DAYS[d.getUTCDay()], date: d.getUTCDate(), month: MONTHS[d.getUTCMonth()], year: d.getUTCFullYear() };
};

// "Sat 5 Dec" from '2026-12-05'.
export function shortDate(iso) {
  const { day, date, month } = parts(iso);
  return `${day} ${date} ${month.slice(0, 3)}`;
}

// "5 December 2026" from '2026-12-05'; pass false to leave the year off.
export function longDate(iso, withYear = true) {
  const { date, month, year } = parts(iso);
  return `${date} ${month}` + (withYear ? ` ${year}` : '');
}

// Blocks with only the classes still running today; empty blocks dropped.
export function currentSchedule(today = londonToday()) {
  return schedule
    .map((block) => ({
      ...block,
      classes: block.classes.filter((c) => !c.until || today <= c.until),
    }))
    .filter((block) => block.classes.length > 0);
}

export const WEEK = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

// A class name split into its title and length: 'Vinyasa (75)' gives
// { title: 'Vinyasa', mins: 75 }; a name without a length gives mins null.
export function classParts(name) {
  const m = name.match(/^(.*?)\s*\((\d+)\)$/);
  return m ? { title: m[1], mins: Number(m[2]) } : { title: name, mins: null };
}

// The week by day, for the schedule page and the homepage:
// [{ day, classes: [{ time, name, studio, area, own, from, url }] }], days
// with no class left out, each day's classes in time order. `url` is where
// that class is booked: the studio's booking page, or for the Saturday class
// its Yorigam page (or the class page if there is no booking link).
export function weekByDay(today = londonToday()) {
  const all = currentSchedule(today).flatMap((block) =>
    block.classes.map((c) => ({
      ...c,
      studio: block.own ? 'My own class' : block.location,
      area: block.area,
      own: !!block.own,
      url: block.own ? SATURDAY_BOOKING_URL || SATURDAY_PAGE : block.url,
    }))
  );
  return WEEK.map((day) => ({
    day,
    classes: all.filter((c) => c.day === day).sort((x, y) => x.time.localeCompare(y.time)),
  })).filter((d) => d.classes.length > 0);
}

// The next `count` days that have a class, starting today, for the homepage:
// [{ date, label, classes }] with label "Mon 23 Nov" (always the date, never
// "Today": the built page can be a day old before the browser refreshes it).
// A class is listed on a date only if it is running by then. `time` is the
// London time now ('HH:MM'): on today's date a class drops off once it has
// started, and today is left out if nothing is still to come. '00:00' (the
// default) keeps all of today's classes.
export function nextClassDays(today = londonToday(), count = 3, time = '00:00') {
  const days = [];
  for (let i = 0; i < 21 && days.length < count; i++) {
    const d = new Date(today + 'T12:00:00Z');
    d.setUTCDate(d.getUTCDate() + i);
    const date = d.toISOString().slice(0, 10);
    const weekday = WEEK[(d.getUTCDay() + 6) % 7];
    const classes = (weekByDay(date).find((w) => w.day === weekday)?.classes ?? []).filter(
      (c) => (!c.from || date >= c.from) && (i > 0 || c.time.split('–')[0] > time)
    );
    if (classes.length > 0) days.push({ date, label: shortDate(date), classes });
  }
  return days;
}

// The studios, each with its one booking link.
export const studios = (today = londonToday()) => currentSchedule(today).filter((b) => !b.own);
