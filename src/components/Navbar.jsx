import { useEffect, useState } from 'react';
import { Instagram, MapPin, Menu, ShoppingBag, X } from 'lucide-react';
import { CAFE_INFO } from '../data/cafeData';

const NAV_LINKS = [
  { label: 'Story', href: '#about' },
  { label: 'Food & Menu', href: '#menu' },
  { label: 'Ambience', href: '#ambience' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Visit Us', href: '#location' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = () => setMobileOpen(false);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#0F1D16]/95 backdrop-blur-xl border-b border-[#E3A84B]/25 shadow-[0_10px_40px_rgba(0,0,0,0.45)]'
          : 'bg-[#0F1D16]/70 backdrop-blur-md border-b border-[#F6F1E7]/10'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <a
          href="#hero"
          className="group flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E3A84B] rounded-full pr-2"
        >
          <img
            src="/images/instagram/profile-avatar.jpg"
            alt="The Bamboo Cafe by Anaya emblem"
            className="h-10 w-10 rounded-full border border-[#E3A84B]/60 object-cover shadow-md transition-transform duration-300 group-hover:scale-105"
          />
          <div className="leading-tight">
            <span className="block font-display text-lg font-semibold tracking-wider text-[#F6F1E7] sm:text-xl">
              THE BAMBOO CAFE
            </span>
            <span className="block font-script text-base leading-none text-[#F2C97D] -mt-0.5">
              by Anaya
            </span>
          </div>
        </a>

        <nav aria-label="Primary navigation" className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative text-sm font-medium tracking-wide text-[#F6F1E7]/85 transition-colors hover:text-[#F2C97D] after:absolute after:-bottom-1 after:left-0 after:h-[1.5px] after:w-0 after:bg-[#E3A84B] after:transition-all after:duration-300 hover:after:w-full"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={CAFE_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit The Bamboo Cafe by Anaya on Instagram"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#F6F1E7]/20 text-[#F6F1E7]/85 transition hover:border-[#E3A84B] hover:bg-[#E3A84B]/15 hover:text-[#F2C97D]"
          >
            <Instagram className="h-4 w-4" />
          </a>
          <a
            href="#location"
            className="inline-flex items-center gap-2 rounded-full bg-[#E3A84B] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#0F1D16] shadow-md transition hover:bg-[#F2C97D]"
          >
            <MapPin className="h-3.5 w-3.5" />
            Directions
          </a>
        </div>

        <button
          type="button"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#F6F1E7]/20 bg-[#0F1D16]/60 text-[#F6F1E7] lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#E3A84B]/15 bg-[#0F1D16]/96 px-6 pb-6 pt-4 backdrop-blur-xl lg:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleLinkClick}
                className="rounded-xl px-3 py-2.5 text-base font-medium text-[#F6F1E7]/90 transition hover:bg-[#1D5C46]/35 hover:text-[#F2C97D]"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-[#F6F1E7]/10 pt-4">
            <a
              href={CAFE_INFO.zomatoOrderUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Order food from The Bamboo Cafe by Anaya on Zomato"
              onClick={handleLinkClick}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#E23744] px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-[#C81F2D]"
            >
              <ShoppingBag className="h-4 w-4" />
              Order on Zomato
            </a>
            <a
              href={CAFE_INFO.mapsShortUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#E3A84B] px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#0F1D16]"
            >
              <MapPin className="h-4 w-4" />
              Get Directions
            </a>
            <a
              href={CAFE_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-[#F6F1E7]/25 px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#F6F1E7]"
            >
              <Instagram className="h-4 w-4" />
              Instagram
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
