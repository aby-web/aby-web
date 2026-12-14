import { weekByDay, nextClassDays, classParts, WEEK, shortDate, SATURDAY_PAGE, SATURDAY_PRICE, SATURDAY_PACK_SIZE, SATURDAY_PACK_PRICE, SATURDAY_START, saturdayWhere, SATURDAY_VENUE_NAME } from '../data/classes';
import useToday, { useLondonNow } from '../lib/useToday';
import { BTN, TEXT, btn } from './ui';

// The weekly schedule, by day ("when can I come?"), with Ammar's own Saturday
// class set apart from the studio classes. Data: src/data/classes.js.

// Ammar's own class: a card with a photo, unlike the plain studio rows.
// `photo={false}` is the short version for the homepage, where the photo is
// already used on the Saturday class offer further up.
export function SaturdayCard({ photo = true }) {
  const today = useToday();
  const notStartedYet = today < SATURDAY_START;
  return (
    <a
      href={SATURDAY_PAGE}
      className={`group grid ${photo ? 'md:grid-cols-2' : ''} rounded-lg overflow-hidden bg-[#2A1E16] text-[#F4EFE6]`}
    >
      {photo && (
        <img
          loading="lazy"
          src="/images/saturday/class-savasana.webp"
          alt="Students resting in savasana at the end of class while Ammar sits at the front of the room"
          width="1086"
          height="724"
          className="w-full h-56 md:h-full object-cover"
        />
      )}
      <div className={photo ? 'p-7 md:p-10' : 'p-6 md:p-8'}>
        <p className={`${TEXT.eyebrowOnDark} mb-3`}>My own class · 90 minutes</p>
        <h3 className="text-2xl md:text-3xl font-light mb-3">Saturday class in Marylebone</h3>
        <p className={`${TEXT.bodyOnDark} ${photo ? 'mb-1' : 'mb-5'}`}>
          Saturdays, 11:30–13:00{notStartedYet ? `, from ${shortDate(SATURDAY_START)}` : ''}. £{SATURDAY_PRICE} drop-in, or {SATURDAY_PACK_SIZE} classes for £{SATURDAY_PACK_PRICE}.
        </p>
        {photo && (
          <p className={`${TEXT.bodyOnDark} mb-6`}>
            {saturdayWhere()}.{SATURDAY_VENUE_NAME ? '' : ' The exact address is shared in the WhatsApp group.'} Bring your own mat.
          </p>
        )}
        <span className={`${BTN.primaryOnDark} w-full sm:w-auto group-hover:bg-white`}>Class details</span>
      </div>
    </a>
  );
}

// A small label for Ammar's own class, so it stands out from the studio
// classes without being set apart from the rest of the day.
function OwnLabel() {
  return (
    <span className="inline-block align-middle whitespace-nowrap rounded-full bg-[#2A1E16] px-2.5 py-0.5 text-xs uppercase tracking-[0.08em] text-[#F4EFE6]">
      My own class
    </span>
  );
}

// One class on one line, for the homepage: time, name, where.
function ClassLine({ c }) {
  return (
    <li className="text-[16px] leading-snug">
      <span className="tabular-nums text-[#1C1410]">{c.time}</span>
      <span className="text-[#1C1410]"> · {c.name}</span>
      <span className="text-[#5C4A36]"> · {c.own ? c.area : c.studio}</span>
      {c.own && (
        <a href={SATURDAY_PAGE} aria-label="My own class: the Saturday class page" className="ml-2 hover:opacity-80">
          <OwnLabel />
        </a>
      )}
    </li>
  );
}

const rowClass = 'grid grid-cols-[5.5rem_1fr] sm:grid-cols-[9rem_1fr] gap-x-4 py-4 border-b border-[#C9B99A]';
const dayClass = 'text-xs uppercase tracking-[0.12em] text-[#785E3D] pt-1';

// 'Monday' for '2026-12-14'.
const weekdayOf = (iso) => WEEK[(new Date(iso + 'T12:00:00Z').getUTCDay() + 6) % 7];

// One class on the schedule page: start time, name and length, studio and
// area, and its own "Book" link to wherever that class is booked.
function ClassRow({ c, note }) {
  const { title, mins } = classParts(c.name);
  const start = c.time.split('–')[0];
  const external = /^https?:/.test(c.url);
  return (
    // Ammar's own class: a soft warm tint and a thin accent bar down the left,
    // so it draws the eye without competing with today's highlight.
    <li className={`flex items-center gap-3 sm:gap-4 px-4 sm:px-6 py-4 ${c.own ? 'bg-[#E9DCC4] shadow-[inset_4px_0_0_#785E3D]' : ''}`}>
      <p className="w-14 sm:w-16 shrink-0 tabular-nums">
        <span className="block text-[17px] text-[#1C1410]">{start}</span>
        {mins && <span className="block text-[13px] text-[#5C4A36]">{mins} min</span>}
      </p>
      <div className="flex-1 min-w-0">
        <p className="text-[17px] leading-snug text-[#1C1410]">
          {c.own ? <a href={SATURDAY_PAGE} className="underline underline-offset-4 decoration-[#C9B99A] hover:decoration-[#1C1410]">{title}</a> : title}
        </p>
        <p className="text-base leading-snug text-[#5C4A36]">{c.own ? c.area : `${c.studio}, ${c.area}`}</p>
        {c.own && <p className="mt-1.5"><OwnLabel /></p>}
        {note && <p className="text-base leading-snug text-[#785E3D]">{note}</p>}
      </div>
      <a
        href={c.url}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        aria-label={`Book ${title}, ${c.day} ${start}, ${c.own ? 'my own class' : `at ${c.studio}`}`}
        className={`${btn(c.own ? 'primary' : 'secondary', 'sm')} shrink-0`}
      >
        Book
      </a>
    </li>
  );
}

// Monday to Sunday, for the schedule page: each day a card, each class a row
// with its own booking link. Today's card is marked.
export function WeekByDay() {
  const today = useToday();
  const todayName = weekdayOf(today);
  return (
    <div className="space-y-5">
      {weekByDay(today).map(({ day, classes }) => {
        const isToday = day === todayName;
        return (
          <section
            key={day}
            aria-label={isToday ? `${day} (today)` : day}
            className={`rounded-lg bg-[#F4EFE6] overflow-hidden ${isToday ? 'ring-2 ring-[#785E3D]' : 'border border-[#C9B99A]'}`}
          >
            <h3 className={`flex items-center gap-3 px-4 sm:px-6 py-3 text-sm uppercase tracking-[0.12em] ${isToday ? 'bg-[#785E3D] text-[#F4EFE6]' : 'bg-[#E3D7C2] text-[#5C4A36]'}`}>
              {day}
              {isToday && <span className="rounded-full bg-[#F4EFE6] px-2.5 py-0.5 text-xs tracking-[0.08em] text-[#1C1410]">Today</span>}
            </h3>
            <ul className="divide-y divide-[#C9B99A]">
              {classes.map((c) => (
                <ClassRow
                  key={c.time + c.name}
                  c={c}
                  note={c.from && today < c.from ? `Starts ${shortDate(c.from)}` : null}
                />
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}

// The next three days with a class, for the homepage.
export function NextClasses() {
  const { today, time } = useLondonNow();
  return (
    <dl className="border-t border-[#C9B99A]">
      {nextClassDays(today, 3, time).map(({ date, label, classes }) => (
        <div key={date} className={rowClass}>
          <dt className={dayClass}>{label}</dt>
          <dd>
            <ul className="space-y-3">
              {classes.map((c) => (
                <ClassLine key={c.time + c.name} c={c} />
              ))}
            </ul>
          </dd>
        </div>
      ))}
    </dl>
  );
}
