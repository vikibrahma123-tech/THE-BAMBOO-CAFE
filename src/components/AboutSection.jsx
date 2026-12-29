import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Heart, Quote, Sparkles, Star } from 'lucide-react';
import { CAFE_INFO, VERIFIED_REVIEWS } from '../data/cafeData';

gsap.registerPlugin(ScrollTrigger);

export default function AboutSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const ctx = gsap.context(() => {
      if (!reducedMotion) {
        gsap.to('.about-parallax-back', {
          yPercent: -8,
          ease: 'none',
          scrollTrigger: {
            trigger: '.about-photo-stage',
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        });

        gsap.to('.about-parallax-front', {
          yPercent: 10,
          ease: 'none',
          scrollTrigger: {
            trigger: '.about-photo-stage',
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#F6F1E7] py-20 text-[#1A261D] wood-slat-light sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Split Story Copy */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#5C3B24]/25 bg-[#EAE0CF] px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#5C3B24]">
              <Heart className="h-3.5 w-3.5 text-[#1D5C46]" />
              <span>Our Story &amp; Sanctuary</span>
            </div>

            <h2 className="mt-5 font-display text-4xl font-semibold leading-[1.08] text-[#142319] sm:text-5xl">
              Crafted with bamboo warmth, home-style recipes &amp; open-mic soul.
            </h2>

            <p className="mt-6 text-base leading-relaxed text-[#38473C] sm:text-lg">
              Perched on the 1st floor of Dream City Hotel overlooking Guwahati&apos;s ISBT Flyover,{' '}
              <strong className="font-semibold text-[#1D5C46]">The Bamboo Cafe by Anaya</strong>{' '}
              blends natural woven cane chandeliers, slatted timber walls, macramé artistry, and
              emerald velvet seating into a space built for slow conversations.
            </p>

            <p className="mt-4 text-base leading-relaxed text-[#38473C]">
              Whether you drop in for morning French toast and cold coffee, linger over Anaya&apos;s
              signature biryanis and green masala prawns, or pick up the microphone during weekend
              live singing sessions, hospitality here feels warmly personal.
            </p>

            {/* Verified Attributes */}
            <div className="mt-7 flex flex-wrap gap-2.5">
              {CAFE_INFO.attributes.map((attr) => (
                <span
                  key={attr}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#1D5C46]/25 bg-white/75 px-3.5 py-1.5 text-xs font-semibold text-[#1D5C46] shadow-xs"
                >
                  <Sparkles className="h-3 w-3 text-[#C28425]" />
                  {attr}
                </span>
              ))}
            </div>
          </div>

          {/* Layered 2D Parallax Photography Stack */}
          <div className="about-photo-stage relative lg:col-span-6">
            <div className="relative mx-auto max-w-xl">
              <div
                aria-hidden="true"
                className="absolute -right-4 -top-4 h-full w-full rounded-3xl border border-[#5C3B24]/25 bg-[#EAE0CF]/60"
              />

              {/* Main background photo */}
              <div className="about-parallax-back relative overflow-hidden rounded-3xl shadow-2xl">
                <img
                  src="/images/maps/logo-wall-counter.jpg"
                  alt="Sage-green signature wall reading The Bamboo Cafe by Anaya beneath woven cane lamps"
                  className="aspect-[4/3] w-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0F1D16]/85 via-[#0F1D16]/25 to-transparent p-5 text-[#F6F1E7]">
                  <p className="font-display text-lg font-medium">
                    The Sage Counter &amp; Woven Chandeliers
                  </p>
                  <p className="text-xs text-[#F6F1E7]/75">Garchuk · Guwahati, Assam</p>
                </div>
              </div>

              {/* Overlapping foreground photo */}
              <div className="about-parallax-front relative -mt-12 ml-auto w-3/4 overflow-hidden rounded-2xl border-4 border-[#F6F1E7] shadow-[0_24px_60px_rgba(15,29,22,0.28)] sm:w-2/3">
                <img
                  src="/images/maps/emerald-banquette-neon.jpg"
                  alt="Emerald green tufted banquette, macramé wall hangings, and Good Vibes Only neon sign"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>

              {/* Floating badge */}
              <div className="animate-float-slow absolute -left-2 bottom-10 rounded-2xl border border-[#E3A84B]/40 bg-[#0F1D16] px-4 py-3 text-[#F6F1E7] shadow-xl sm:-left-6">
                <p className="font-display text-2xl font-semibold text-[#F2C97D]">4.9 ★</p>
                <p className="text-[11px] uppercase tracking-wider text-[#F6F1E7]/80">
                  215 Google Reviews
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Verified Google Reviews Row */}
        <div className="mt-20 border-t border-[#5C3B24]/15 pt-14">
          <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#5C3B24]">
                Verified Guest Voices
              </p>
              <h3 className="mt-1 font-display text-3xl font-semibold text-[#142319]">
                Loved by Guwahati&apos;s café regulars
              </h3>
            </div>
            <a
              href={CAFE_INFO.mapsPlaceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-semibold text-[#1D5C46] underline decoration-[#E3A84B] underline-offset-4 transition hover:text-[#5C3B24]"
            >
              Read all {CAFE_INFO.reviewCount} reviews on Google Maps →
            </a>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {VERIFIED_REVIEWS.map((review) => (
              <blockquote
                key={review.author}
                className="flex flex-col justify-between rounded-2xl border border-[#5C3B24]/15 bg-white/90 p-6 shadow-sm backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:shadow-md"
              >
                <div>
                  <div className="mb-3 flex items-center justify-between">
                    <div className="flex gap-0.5 text-[#E3A84B]" aria-label="5 out of 5 stars">
                      {[...Array(5)].map((_, idx) => (
                        <Star key={idx} className="h-4 w-4 fill-current" />
                      ))}
                    </div>
                    <Quote className="h-5 w-5 text-[#5C3B24]/25" />
                  </div>
                  <p className="text-sm leading-relaxed text-[#2F3D33]">&ldquo;{review.quote}&rdquo;</p>
                </div>
                <footer className="mt-5 border-t border-[#5C3B24]/10 pt-3">
                  <p className="text-sm font-semibold text-[#142319]">{review.author}</p>
                  <p className="text-xs text-[#5C3B24]">{review.badge}</p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
