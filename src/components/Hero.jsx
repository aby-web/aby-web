import BookCallButton from './BookCallButton';
import { BTN } from './ui';
import { SATURDAY_PAGE } from '../data/classes';

// Homepage hero: who Ammar is, where, the two offers, one main action.
//
// On phones the photo runs behind the transparent menu bar, with the text
// under it. The photo is cropped in on Ammar and placed so his head sits
// below the bar (84px) and the logo and menu sit over the concrete, not over
// him; the holiday banner moves the bar and the photo down together. Sizes
// are in index.css (.hero-photo, .hero-img): the photo takes the height left
// once any holiday banner (--banner-h), the headline, the paragraph and the
// first button are on the first screen. Upright tablets use the same layout.
// From 1024px wide the photo fills the hero and the text sits over its dark
// left side, with Ammar in the middle.
export default function Hero() {
  return (
    <section className="relative w-full bg-[#1C1410] lg:h-screen lg:min-h-[640px] overflow-hidden">
      {/* Photo: public/images/hero-1600.webp, cut from hero.webp (the full-size
          original). Phones show it as a short banner with Ammar in the middle. */}
      <div className="hero-photo relative overflow-hidden lg:absolute lg:inset-0 lg:h-auto lg:min-h-0 lg:max-h-none bg-gradient-to-br from-[#3A2E26] via-[#2A1E16] to-[#1C1410]">
        <img
          src="/images/hero-1600.webp"
          alt="Ammar Bass seated in meditation at the Barbican, London"
          fetchPriority="high"
          decoding="async"
          className="hero-img absolute inset-0 w-full h-full object-cover object-center"
        />
        {/* Phones: a light shade at the top for the logo and menu, and the
            bottom of the photo fading into the text block */}
        <div className="lg:hidden absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-black/45 to-transparent" />
        <div className="lg:hidden absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-b from-transparent to-[#1C1410]" />
        {/* Tablet and up: darken the left for the text and the right for the menu */}
        <div className="hidden lg:block absolute inset-0 bg-black/20" />
        <div className="hidden lg:block absolute inset-0 bg-gradient-to-r from-black/65 via-transparent to-transparent" />
        <div className="hidden lg:block absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-black/50" />
      </div>

      <div className="relative lg:h-full lg:flex lg:items-center">
        <div className="px-8 pt-2 pb-12 lg:py-0 lg:pl-[72px] max-w-xl">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#C9A878] mb-4 lg:mb-5">
            Ammar Bass · Yoga teacher, London
          </p>
          <h1 className="text-[40px] sm:text-5xl lg:text-[72px] font-light leading-none text-white mb-5 lg:mb-6">
            Strong, structured yoga.
          </h1>
          <p className="text-[17px] text-white/90 leading-relaxed max-w-[400px] mb-7 lg:mb-9">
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
