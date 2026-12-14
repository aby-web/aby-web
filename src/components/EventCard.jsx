import { longDate } from '../data/classes';
import { eventPriceText } from '../lib/events';
import { eventBookUrl, eventLink, eventStatus } from '../data/eventExtras';
import { btn } from './ui';

// One upcoming event, with everything needed to decide: date, title, place,
// price and status ("1 place left · £825"), a Book button straight to the
// booking page and a Details link. Used on the homepage and on /events.
// `photo` adds the event's photo across the top (on /events).
export default function EventCard({ event, photo = false }) {
  const details = eventLink(event);
  const book = eventBookUrl(event);
  const price = eventPriceText(event);
  const status = eventStatus(event);
  return (
    <article className="flex flex-col bg-[#F4EFE6] border border-[#C9B99A] rounded-lg overflow-hidden">
      {photo && (
        <a href={details} tabIndex={-1} aria-hidden="true">
          {event.image_url ? (
            <img
              src={event.image_url}
              alt=""
              loading="lazy"
              className="w-full aspect-[3/2] md:aspect-auto md:h-56 object-cover"
            />
          ) : (
            <div className="w-full aspect-[3/2] md:aspect-auto md:h-56 bg-gradient-to-br from-[#785E3D] to-[#6B5740]" />
          )}
        </a>
      )}
      <div className="flex flex-col flex-1 p-6 md:p-7">
        <p className="text-xs uppercase tracking-[0.12em] text-[#785E3D] mb-2">{longDate(event.date)}</p>
        <h3 className="text-2xl md:text-[28px] font-light leading-tight text-[#1C1410] mb-1">
          <a href={details} className="hover:text-[#785E3D] transition-colors">{event.title}</a>
        </h3>
        <p className="text-base text-[#5C4A36] mb-3">{event.location}</p>
        {(status || price) && (
          <p className="text-[17px] text-[#1C1410] mb-5">
            {status && <span className="font-medium text-[#785E3D]">{status}</span>}
            {status && price && ' · '}
            {price}
          </p>
        )}
        <div className="mt-auto flex flex-wrap gap-3">
          {book && (
            <a
              href={book}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Book ${event.title}, ${longDate(event.date)}`}
              className={btn('primary', 'sm')}
            >
              Book
            </a>
          )}
          <a href={details} aria-label={`Details: ${event.title}`} className={btn('secondary', 'sm')}>
            Details
          </a>
        </div>
      </div>
    </article>
  );
}
