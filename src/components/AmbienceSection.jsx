import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Mic2, Music, Sparkles } from 'lucide-react';
import { AMBIENCE_CHAPTERS, CAFE_INFO } from '../data/cafeData';

gsap.registerPlugin(ScrollTrigger);

export default function AmbienceSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray('.ambience-row').forEach((row) => {
        const img = row.querySelector('.ambience-img');
        const card = row.querySelector('.ambience-card');

        if (img) {
          gsap.fromTo(
            img,
            { yPercent: -8, scale: 1.08 },
            {
              yPercent: 8,
              scale: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: row,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
              },
            }
          );
        }

        if (card) {
          gsap.from(card, {
            y: 24,
            duration: 0.75,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: row,
              start: 'top 85%',
              once: true,
            },
          });
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="ambience"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#13231B] py-20 text-[#F6F1E7] sm:py-28"
    >
      {/* Subtle wood-slat architectural backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 wood-slat-bg opacity-25"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0F1D16] via-transparent to-[#0F1D16]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#E3A84B]/30 bg-[#0F1D16]/75 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#F2C97D]">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Experience &amp; Ambience</span>
          </div>
          <h2 className="mt-4 font-display text-4xl font-semibold text-[#F6F1E7] sm:text-5xl">
            From sunlit mornings to glowing acoustic nights
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#F6F1E7]/78 sm:text-lg">
            Every corner of the café is layered with natural textures — hand-woven bamboo lamps,
            emerald lounge seating, trailing vines, and a stage built for music lovers.
          </p>
        </div>

        {/* Parallax Story Chapters */}
        <div className="mt-16 space-y-16 sm:space-y-24">
          {AMBIENCE_CHAPTERS.map((chapter, index) => {
            const isReversed = index % 2 === 1;
            return (
              <div
                key={chapter.id}
                className="ambience-row grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12"
              >
                {/* Parallax Image Frame */}
                <div
                  className={`relative overflow-hidden rounded-3xl border border-[#E3A84B]/20 shadow-[0_24px_60px_rgba(0,0,0,0.45)] lg:col-span-7 ${
                    isReversed ? 'lg:order-2' : ''
                  }`}
                >
                  <div className="aspect-[16/10] w-full overflow-hidden bg-[#0F1D16]">
                    <img
                      src={chapter.image}
                      alt={chapter.alt}
                      loading="lazy"
                      className="ambience-img h-full w-full object-cover object-center will-change-transform"
                    />
                  </div>
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0F1D16]/65 via-transparent to-transparent" />
                  <span className="absolute bottom-4 left-4 rounded-full border border-[#E3A84B]/35 bg-[#0F1D16]/85 px-4 py-1.5 text-xs font-semibold text-[#F2C97D] backdrop-blur-md">
                    {chapter.highlight}
                  </span>
                </div>

                {/* Narrative Card */}
                <div
                  className={`ambience-card rounded-3xl border border-[#F6F1E7]/12 bg-[#0F1D16]/78 p-7 backdrop-blur-xl sm:p-9 lg:col-span-5 ${
                    isReversed ? 'lg:order-1' : ''
                  }`}
                >
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E3A84B]">
                    {chapter.eyebrow}
                  </p>
                  <h3 className="mt-3 font-display text-3xl font-semibold text-[#F6F1E7] sm:text-4xl">
                    {chapter.title}
                  </h3>
                  <p className="mt-4 text-base leading-relaxed text-[#F6F1E7]/78">
                    {chapter.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Live Music Feature Banner */}
        <div className="mt-20 overflow-hidden rounded-3xl border border-[#E3A84B]/30 bg-gradient-to-r from-[#0F1D16] via-[#172A20] to-[#0F1D16] p-6 shadow-2xl sm:p-10">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-3 rounded-full bg-[#E3A84B]/15 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#F2C97D]">
                <span className="flex h-3.5 items-end gap-0.5" aria-hidden="true">
                  <span className="animate-eq-1 h-full w-0.5 rounded-full bg-[#E3A84B]" />
                  <span className="animate-eq-2 h-full w-0.5 rounded-full bg-[#E3A84B]" />
                  <span className="animate-eq-3 h-full w-0.5 rounded-full bg-[#E3A84B]" />
                  <span className="animate-eq-4 h-full w-0.5 rounded-full bg-[#E3A84B]" />
                </span>
                <span>Weekend Live Music</span>
              </div>

              <h3 className="mt-4 font-display text-3xl font-semibold text-[#F6F1E7] sm:text-4xl">
                Make your Fridays, Saturdays &amp; Sundays a little more musical.
              </h3>
              <p className="mt-3 text-base text-[#F6F1E7]/80">
                {CAFE_INFO.liveMusicSubtitle}. Grab a cup of frothy coffee or your favorite cooler
                and enjoy intimate acoustic performances from{' '}
                <strong className="text-[#F2C97D]">6:00 PM to 11:00 PM</strong>.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#F6F1E7]/15 bg-[#0F1D16]/70 px-4 py-2 text-xs font-medium text-[#F6F1E7]">
                  <Music className="h-4 w-4 text-[#E3A84B]" />
                  Fri · Sat · Sun · 6 PM – 11 PM
                </span>
                <span className="inline-flex items-center gap-2 rounded-full border border-[#F6F1E7]/15 bg-[#0F1D16]/70 px-4 py-2 text-xs font-medium text-[#F6F1E7]">
                  <Mic2 className="h-4 w-4 text-[#9FD0AB]" />
                  Open-Mic Guest Singing Welcomed
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-[#E3A84B]/25">
                <img
                  src="/images/instagram/post-01-live-music.jpg"
                  alt="Official live music weekend schedule poster for The Bamboo Cafe by Anaya"
                  loading="lazy"
                  className="aspect-[4/5] h-full w-full object-cover"
                />
              </div>
              <div className="overflow-hidden rounded-2xl border border-[#E3A84B]/25">
                <img
                  src="/images/maps/dining-evening-view.jpg"
                  alt="Evening tables with microphones ready beside window fairy lights"
                  loading="lazy"
                  className="aspect-[4/5] h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
