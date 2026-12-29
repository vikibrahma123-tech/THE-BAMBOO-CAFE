import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, Clock, MapPin, Music, ShoppingBag, Sparkles, Star } from 'lucide-react';
import BambooAtmosphere3D from './BambooAtmosphere3D';
import { CAFE_INFO } from '../data/cafeData';

gsap.registerPlugin(ScrollTrigger);

export default function HeroSection() {
  const sectionRef = useRef(null);
  const bgRef = useRef(null);
  const contentRef = useRef(null);
  const floatingCardRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ctx = gsap.context(() => {
      if (!reducedMotion) {
        gsap.from('.hero-reveal', {
          y: 34,
          opacity: 0,
          duration: 1.05,
          stagger: 0.12,
          ease: 'power3.out',
          clearProps: 'transform',
        });

        gsap.to(bgRef.current, {
          yPercent: 18,
          scale: 1.12,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });

        gsap.to(contentRef.current, {
          yPercent: -14,
          opacity: 0.2,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: '20% top',
            end: 'bottom top',
            scrub: true,
          },
        });

        if (floatingCardRef.current) {
          gsap.to(floatingCardRef.current, {
            yPercent: -26,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top top',
              end: 'bottom top',
              scrub: true,
            },
          });
        }
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative flex min-h-[100svh] items-center justify-center overflow-hidden bg-[#0F1D16] pt-20 pb-16"
    >
      {/* Parallax hero backdrop */}
      <div
        ref={bgRef}
        className="absolute inset-0 z-0 scale-105 will-change-transform"
        aria-hidden="true"
      >
        <img
          src="/images/maps/table-interior-detail.jpg"
          alt=""
          className="h-full w-full object-cover object-center brightness-[0.58] contrast-[1.06]"
        />
      </div>

      {/* Layered atmospheric gradients & pendant glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[5] bg-gradient-to-b from-[#0F1D16]/75 via-[#0F1D16]/40 to-[#0F1D16]"
      />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[6] pendant-glow" />

      {/* Subtle Three.js floating warm-amber pendant embers */}
      <BambooAtmosphere3D />

      {/* Subtle vertical bamboo-slat edge framing */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-[7] hidden w-12 wood-slat-bg opacity-40 lg:block"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-[7] hidden w-12 wood-slat-bg opacity-40 lg:block"
      />

      {/* Main Content */}
      <div
        ref={contentRef}
        className="relative z-20 mx-auto flex w-full max-w-7xl flex-col items-center px-4 text-center sm:px-6 lg:px-8"
      >
        {/* Top pill */}
        <div className="hero-reveal mb-5 inline-flex flex-wrap items-center justify-center gap-2.5 rounded-full border border-[#E3A84B]/35 bg-[#0F1D16]/70 px-4 py-1.5 text-xs font-medium tracking-[0.2em] text-[#F2C97D] uppercase backdrop-blur-md">
          <Sparkles className="h-3.5 w-3.5 text-[#E3A84B]" />
          <span>{CAFE_INFO.tagline}</span>
        </div>

        {/* Main Brand Title */}
        <h1 className="hero-reveal font-display text-4xl font-semibold tracking-[0.06em] text-[#F6F1E7] drop-shadow-[0_4px_24px_rgba(0,0,0,0.6)] sm:text-6xl md:text-7xl lg:text-[5.25rem] lg:leading-[0.98]">
          THE BAMBOO CAFE
          <span className="mt-1 block font-script text-4xl font-normal tracking-normal text-[#F2C97D] sm:text-5xl md:text-6xl">
            by Anaya
          </span>
        </h1>

        {/* Compelling Subtitle */}
        <p className="hero-reveal mt-5 max-w-2xl text-base font-light leading-relaxed text-[#F6F1E7]/88 sm:text-lg md:text-xl">
          A cozy bamboo-lit sanctuary in Garchuk, Guwahati — where aromatic home-style recipes,
          chilled café pours, and weekend live vocals come together.
        </p>

        {/* Primary & Secondary CTAs */}
        <div className="hero-reveal mt-8 flex flex-wrap items-center justify-center gap-4">
          <a
            href="#about"
            className="group inline-flex items-center gap-2.5 rounded-full bg-[#E3A84B] px-7 py-3.5 text-sm font-semibold tracking-wide text-[#0F1D16] shadow-[0_10px_30px_rgba(227,168,75,0.35)] transition duration-300 hover:-translate-y-0.5 hover:bg-[#F2C97D]"
          >
            <span>Explore Our Café</span>
            <ArrowDown className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" />
          </a>
          <a
            href="#location"
            className="inline-flex items-center gap-2.5 rounded-full border border-[#F6F1E7]/35 bg-[#0F1D16]/55 px-7 py-3.5 text-sm font-semibold tracking-wide text-[#F6F1E7] backdrop-blur-md transition duration-300 hover:-translate-y-0.5 hover:border-[#E3A84B] hover:bg-[#1D5C46]/45"
          >
            <MapPin className="h-4 w-4 text-[#E3A84B]" />
            <span>Find Us</span>
          </a>
          <a
            href={CAFE_INFO.zomatoOrderUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Order food from The Bamboo Cafe by Anaya on Zomato"
            className="group inline-flex items-center gap-2.5 rounded-full bg-[#E23744] px-7 py-3.5 text-sm font-semibold tracking-wide text-white shadow-[0_10px_30px_rgba(226,55,68,0.35)] transition duration-300 hover:-translate-y-0.5 hover:bg-[#C81F2D]"
          >
            <ShoppingBag className="h-4 w-4 transition-transform duration-300 group-hover:scale-110" />
            <span>Order on Zomato</span>
          </a>
        </div>

        {/* Verified info strip */}
        <div
          ref={floatingCardRef}
          className="hero-reveal mt-12 grid w-full max-w-4xl grid-cols-1 gap-3 rounded-2xl border border-[#F6F1E7]/15 bg-[#0F1D16]/72 p-4 text-left backdrop-blur-xl sm:grid-cols-3 sm:gap-4 sm:p-5"
        >
          <div className="flex items-center gap-3 rounded-xl bg-[#172A20]/70 px-4 py-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#E3A84B]/15 text-[#F2C97D]">
              <Star className="h-5 w-5 fill-[#E3A84B] text-[#E3A84B]" />
            </div>
            <div>
              <p className="text-sm font-semibold text-[#F6F1E7]">
                {CAFE_INFO.rating} ★ Rating
              </p>
              <p className="text-xs text-[#F6F1E7]/70">
                {CAFE_INFO.reviewCount} Google Reviews · {CAFE_INFO.pricePerPerson} / person
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-xl bg-[#172A20]/70 px-4 py-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#5F8D6B]/25 text-[#9FD0AB]">
              <Clock className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-semibold text-[#F6F1E7]">{CAFE_INFO.hoursDaily}</p>
              <p className="text-xs text-[#F6F1E7]/70">{CAFE_INFO.hoursNote} · Garchuk, Guwahati</p>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-xl bg-[#172A20]/70 px-4 py-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#E3A84B]/15 text-[#F2C97D]">
              <Music className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-semibold text-[#F6F1E7]">Live Music Nights</p>
              <p className="text-xs text-[#F6F1E7]/70">Fri – Sun · 6:00 PM – 11:00 PM</p>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#about"
        aria-label="Scroll to About The Bamboo Cafe by Anaya"
        className="absolute bottom-5 left-1/2 z-20 -translate-x-1/2 flex flex-col items-center gap-1 text-[10px] uppercase tracking-[0.25em] text-[#F6F1E7]/60 transition hover:text-[#F2C97D]"
      >
        <span>Scroll</span>
        <span className="h-6 w-[1px] bg-gradient-to-b from-[#E3A84B] to-transparent" />
      </a>
    </section>
  );
}
