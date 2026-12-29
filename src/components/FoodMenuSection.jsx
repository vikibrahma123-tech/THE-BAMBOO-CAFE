import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Coffee, Eye, ShoppingBag, UtensilsCrossed, X } from 'lucide-react';
import { CAFE_INFO, MENU_CATEGORIES, SIGNATURE_SHOWCASE } from '../data/cafeData';

gsap.registerPlugin(ScrollTrigger);

function TiltShowcaseCard({ item }) {
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    if (window.matchMedia('(pointer: coarse)').matches) return;
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `perspective(900px) rotateX(${(-y * 8).toFixed(2)}deg) rotateY(${(
      x * 8
    ).toFixed(2)}deg) translateY(-4px)`;
  };

  const handleMouseLeave = () => {
    if (cardRef.current) {
      cardRef.current.style.transform =
        'perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0px)';
    }
  };

  return (
    <article
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="tilt-card menu-reveal group relative flex flex-col overflow-hidden rounded-3xl border border-[#E3A84B]/20 bg-[#172A20] shadow-xl transition-transform duration-300 ease-out"
    >
      <div className="relative aspect-[4/5] overflow-hidden">
        <img
          src={item.image}
          alt={item.alt}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0F1D16] via-[#0F1D16]/25 to-transparent" />
        <span className="absolute left-4 top-4 rounded-full border border-[#E3A84B]/40 bg-[#0F1D16]/80 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#F2C97D] backdrop-blur-md">
          {item.badge}
        </span>
      </div>

      <div className="tilt-card-inner flex flex-1 flex-col justify-between p-5">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#9FD0AB]">
            {item.category}
          </p>
          <h3 className="mt-1 font-display text-2xl font-semibold text-[#F6F1E7]">{item.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-[#F6F1E7]/75">{item.description}</p>
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-[#F6F1E7]/10 pt-3">
          <span className="text-xs uppercase tracking-wider text-[#F6F1E7]/55">Verified Menu</span>
          <span className="text-sm font-semibold text-[#F2C97D]">{item.price}</span>
        </div>
      </div>
    </article>
  );
}

export default function FoodMenuSection() {
  const sectionRef = useRef(null);
  const [activeCatId, setActiveCatId] = useState(MENU_CATEGORIES[0].id);
  const [showOriginalMenu, setShowOriginalMenu] = useState(false);

  const activeCategory =
    MENU_CATEGORIES.find((cat) => cat.id === activeCatId) || MENU_CATEGORIES[0];

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from('.menu-reveal', {
        y: 22,
        duration: 0.7,
        stagger: 0.08,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 85%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!showOriginalMenu) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setShowOriginalMenu(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [showOriginalMenu]);

  return (
    <section id="menu" ref={sectionRef} className="relative bg-[#0F1D16] py-20 text-[#F6F1E7] sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#E3A84B]/30 bg-[#172A20] px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#F2C97D]">
              <UtensilsCrossed className="h-3.5 w-3.5" />
              <span>Food &amp; Drinks</span>
            </div>
            <h2 className="mt-4 font-display text-4xl font-semibold text-[#F6F1E7] sm:text-5xl">
              Straight from Anaya&apos;s Kitchen &amp; Café Bar
            </h2>
            <p className="mt-3 text-base text-[#F6F1E7]/78">
              Every dish and price below is verified directly from our photographed printed café
              menu and official Instagram highlights.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 self-start lg:self-auto">
            <button
              type="button"
              onClick={() => setShowOriginalMenu(true)}
              className="inline-flex shrink-0 items-center gap-2 rounded-full border border-[#E3A84B]/50 bg-[#172A20] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#F2C97D] transition hover:bg-[#E3A84B] hover:text-[#0F1D16]"
            >
              <Eye className="h-4 w-4" />
              View Printed Menu Photo
            </button>
            <a
              href={CAFE_INFO.zomatoOrderUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Order food from The Bamboo Cafe by Anaya on Zomato"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#E23744] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white shadow-md transition hover:bg-[#C81F2D]"
            >
              <ShoppingBag className="h-4 w-4" />
              Order on Zomato
            </a>
          </div>
        </div>

        {/* Visual Signature Showcase */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SIGNATURE_SHOWCASE.map((item) => (
            <TiltShowcaseCard key={item.id} item={item} />
          ))}
        </div>

        {/* Full Verified Interactive Menu Board */}
        <div className="mt-16 rounded-3xl border border-[#E3A84B]/20 bg-[#F6F1E7] p-6 text-[#142319] shadow-2xl paper-grain sm:p-10">
          <div className="flex flex-col justify-between gap-4 border-b border-[#5C3B24]/15 pb-6 md:flex-row md:items-center">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#5C3B24]">
                Official Café Menu
              </p>
              <h3 className="mt-1 font-display text-3xl font-semibold text-[#142319]">
                Explore All Categories
              </h3>
            </div>
            <div className="inline-flex items-center gap-2 rounded-full bg-[#1D5C46]/10 px-4 py-1.5 text-xs font-medium text-[#1D5C46]">
              <Coffee className="h-3.5 w-3.5" />
              <span>Good Food · Good Mood · Good Company</span>
            </div>
          </div>

          {/* Category Filter Tabs */}
          <div
            role="tablist"
            aria-label="Menu categories"
            className="mt-6 flex flex-wrap gap-2"
          >
            {MENU_CATEGORIES.map((cat) => {
              const isActive = cat.id === activeCategory.id;
              return (
                <button
                  key={cat.id}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setActiveCatId(cat.id)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold tracking-wide transition sm:text-sm ${
                    isActive
                      ? 'bg-[#1D5C46] text-[#F6F1E7] shadow-md'
                      : 'border border-[#5C3B24]/20 bg-white/80 text-[#38473C] hover:border-[#1D5C46] hover:text-[#1D5C46]'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          {/* Active Category Panel */}
          <div role="tabpanel" className="mt-8">
            <p className="font-display text-xl italic text-[#5C3B24]">{activeCategory.subtitle}</p>

            <div className="mt-5 grid grid-cols-1 gap-x-10 gap-y-3 md:grid-cols-2">
              {activeCategory.items.map((dish) => (
                <div
                  key={dish.name}
                  className="flex items-baseline justify-between gap-4 border-b border-dashed border-[#5C3B24]/20 py-3"
                >
                  <div>
                    <span className="text-base font-medium text-[#142319]">{dish.name}</span>
                    {dish.note && (
                      <span className="ml-2 rounded-full bg-[#EAE0CF] px-2 py-0.5 text-[11px] font-medium text-[#5C3B24]">
                        {dish.note}
                      </span>
                    )}
                  </div>
                  <span className="shrink-0 font-semibold text-[#1D5C46]">{dish.price}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Original Printed Menu Photo Modal */}
      {showOriginalMenu && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Original printed menu photograph"
          onClick={() => setShowOriginalMenu(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] max-w-2xl overflow-hidden rounded-2xl border border-[#E3A84B]/30 bg-[#0F1D16] p-2 shadow-2xl"
          >
            <button
              type="button"
              aria-label="Close menu photo"
              onClick={() => setShowOriginalMenu(false)}
              className="absolute right-4 top-4 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#0F1D16]/85 text-[#F6F1E7] transition hover:bg-[#E3A84B] hover:text-[#0F1D16]"
            >
              <X className="h-5 w-5" />
            </button>
            <img
              src="/images/maps/printed-menu.jpg"
              alt="Official printed menu card of The Bamboo Cafe by Anaya"
              className="max-h-[84vh] w-auto rounded-xl object-contain"
            />
          </div>
        </div>
      )}
    </section>
  );
}
