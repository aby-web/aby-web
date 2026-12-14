import BookCallButton from './BookCallButton';
import { BTN } from './ui';
import { SATURDAY_PAGE } from '../data/classes';

// Homepage hero: who Ammar is, where, the two offers, one main action.
//
// On phones the photo starts below the menu bar (84px), so the logo and menu
// never sit across Ammar, and the text sits under the photo. The photo takes
// whatever height is left once the bar, any holiday banner (--banner-h), the
// headline, the paragraph and the first button are on the first screen (the
// text block is about 26rem tall): .hero-photo in index.css. From tablet
// width up the text sits over the dark left side of the photo.
export default function Hero() {
  return (
    <section className="relative w-full bg-[#1C1410] pt-[84px] md:pt-0 md:h-screen md:min-h-[640px] overflow-hidden">
      {/* Photo: public/images/hero-1600.webp, cut from hero.webp (the full-size
          original). Phones show it as a short banner with Ammar in the middle. */}
      <div className="hero-photo relative min-h-[200px] max-h-[420px] md:absolute md:inset-0 md:h-auto md:min-h-0 md:max-h-none bg-gradient-to-br from-[#3A2E26] via-[#2A1E16] to-[#1C1410]">
        <img
          src="/images/hero-1600.webp"
          alt="Ammar Bass seated in meditation at the Barbican, London"
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        {/* Phones: fade the bottom of the photo into the text block */}
        <div className="md:hidden absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#1C1410]" />
        {/* Tablet and up: darken the left for the text and the right for the menu */}
        <div className="hidden md:block absolute inset-0 bg-black/20" />
        <div className="hidden md:block absolute inset-0 bg-gradient-to-r from-black/65 via-transparent to-transparent" />
        <div className="hidden md:block absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-black/50" />
      </div>

      <div className="relative md:h-full md:flex md:items-center">
        <div className="px-8 pt-2 pb-12 md:py-0 md:pl-16 lg:pl-[72px] max-w-xl">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#C9A878] mb-4 md:mb-5">
            Ammar Bass · Yoga teacher, London
          </p>
          <h1 className="text-[40px] sm:text-5xl md:text-6xl lg:text-[72px] font-light leading-none text-white mb-5 md:mb-6">
            Strong, structured yoga.
          </h1>
          <p className="text-[17px] text-white/90 leading-relaxed max-w-[400px] mb-7 md:mb-9">
            Private sessions in my West Hampstead studio, and my own Saturday class in Marylebone. I also teach weekly at HOME Wellness, BXR, Flo and Yogarise.
          </p>
          <div className="flex flex-col sm:flex-row sm:flex-wrap gap-4 sm:items-center">
            <BookCallButton position="hero" variant="primaryOnDark" />
            <a href={SATURDAY_PAGE} className={BTN.secondaryOnDark}>Join the Saturday class</a>
          </div>
        </div>
      </div>
    </section>
  );
}
