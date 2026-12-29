import { Clock, ExternalLink, Instagram, MapPin, Music, Navigation, Phone, ShoppingBag } from 'lucide-react';
import { CAFE_INFO } from '../data/cafeData';

export default function LocationFooter() {
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${CAFE_INFO.coordinates.lat},${CAFE_INFO.coordinates.lng}`;

  return (
    <>
      {/* F. Location & Contact */}
      <section id="location" className="relative bg-[#0F1D16] py-20 text-[#F6F1E7] sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#E3A84B]/30 bg-[#172A20] px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#F2C97D]">
              <MapPin className="h-3.5 w-3.5" />
              <span>Visit Us in Guwahati</span>
            </div>
            <h2 className="mt-4 font-display text-4xl font-semibold text-[#F6F1E7] sm:text-5xl">
              Find Your Table at The Bamboo Cafe
            </h2>
            <p className="mt-3 text-base text-[#F6F1E7]/78">
              Located right above the ISBT Flyover corridor in Garchuk — step inside for warm
              hospitality, hearty food, and acoustic evenings.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Details Card */}
            <div className="flex flex-col justify-between rounded-3xl border border-[#E3A84B]/25 bg-[#172A20]/90 p-7 shadow-2xl sm:p-9 lg:col-span-5">
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#E3A84B]/15 text-[#F2C97D]">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#F2C97D]">
                      Address
                    </p>
                    <p className="mt-1 text-base leading-relaxed text-[#F6F1E7]">
                      {CAFE_INFO.address}
                    </p>
                    <p className="mt-1 text-xs text-[#F6F1E7]/60">
                      Plus Code: {CAFE_INFO.plusCode}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#5F8D6B]/25 text-[#9FD0AB]">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#9FD0AB]">
                      Opening Hours
                    </p>
                    <p className="mt-1 text-base font-medium text-[#F6F1E7]">
                      {CAFE_INFO.hoursNote}: {CAFE_INFO.hoursDaily}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#E3A84B]/15 text-[#F2C97D]">
                    <Music className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#F2C97D]">
                      Live Music Sessions
                    </p>
                    <p className="mt-1 text-base font-medium text-[#F6F1E7]">
                      {CAFE_INFO.liveMusicSchedule}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#5F8D6B]/25 text-[#9FD0AB]">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#9FD0AB]">
                      Phone
                    </p>
                    <a
                      href={CAFE_INFO.phoneHref}
                      className="mt-1 inline-block text-lg font-semibold text-[#F6F1E7] transition hover:text-[#F2C97D]"
                    >
                      {CAFE_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <a
                  href={directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#E3A84B] px-5 py-3.5 text-sm font-semibold text-[#0F1D16] shadow-lg transition hover:-translate-y-0.5 hover:bg-[#F2C97D]"
                >
                  <Navigation className="h-4 w-4 shrink-0" />
                  <span>Get Directions</span>
                </a>
                <a
                  href={CAFE_INFO.zomatoOrderUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Order food from The Bamboo Cafe by Anaya on Zomato"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#E23744] px-5 py-3.5 text-sm font-semibold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-[#C81F2D]"
                >
                  <ShoppingBag className="h-4 w-4 shrink-0" />
                  <span>Order on Zomato</span>
                </a>
                <a
                  href={CAFE_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#F6F1E7]/25 bg-[#0F1D16]/70 px-5 py-3.5 text-sm font-semibold text-[#F6F1E7] transition hover:-translate-y-0.5 hover:border-[#E3A84B] hover:text-[#F2C97D] sm:col-span-2"
                >
                  <Instagram className="h-4 w-4" />
                  <span>Instagram</span>
                </a>
              </div>
            </div>

            {/* Interactive Location Map */}
            <div className="relative overflow-hidden rounded-3xl border border-[#E3A84B]/25 bg-[#172A20] shadow-2xl lg:col-span-7">
              <iframe
                title="Interactive map showing The Bamboo Cafe by Anaya in Garchuk, Guwahati"
                src="https://www.openstreetmap.org/export/embed.html?bbox=91.7131%2C26.1115%2C91.7251%2C26.1205&layer=mapnik&marker=26.1160817%2C91.7191159"
                loading="lazy"
                className="h-[420px] w-full border-0 lg:h-full lg:min-h-[480px]"
              />
              <a
                href={CAFE_INFO.mapsPlaceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute bottom-4 right-4 inline-flex items-center gap-2 rounded-full border border-[#E3A84B]/40 bg-[#0F1D16]/92 px-4 py-2 text-xs font-semibold text-[#F2C97D] shadow-lg backdrop-blur-md transition hover:bg-[#E3A84B] hover:text-[#0F1D16]"
              >
                <span>Open Google Maps Listing</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* G. Footer */}
      <footer className="relative border-t border-[#E3A84B]/18 bg-[#0A140F] text-[#F6F1E7]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-1.5 wood-slat-bg opacity-80"
        />

        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
            {/* Brand */}
            <div className="md:col-span-5">
              <div className="flex items-center gap-3.5">
                <img
                  src="/images/instagram/profile-avatar.jpg"
                  alt="The Bamboo Cafe by Anaya circular logo"
                  loading="lazy"
                  className="h-12 w-12 rounded-full border border-[#E3A84B]/60 object-cover"
                />
                <div>
                  <p className="font-display text-2xl font-semibold tracking-wider text-[#F6F1E7]">
                    THE BAMBOO CAFE
                  </p>
                  <p className="font-script text-xl leading-none text-[#F2C97D]">by Anaya</p>
                </div>
              </div>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#F6F1E7]/72">
                {CAFE_INFO.bio} {CAFE_INFO.tagline}.
              </p>
            </div>

            {/* Navigation */}
            <div className="md:col-span-3">
              <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E3A84B]">
                Explore
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#F6F1E7]/78">
                <li>
                  <a href="#about" className="transition hover:text-[#F2C97D]">
                    Our Story &amp; Reviews
                  </a>
                </li>
                <li>
                  <a href="#menu" className="transition hover:text-[#F2C97D]">
                    Food &amp; Drinks Menu
                  </a>
                </li>
                <li>
                  <a href="#ambience" className="transition hover:text-[#F2C97D]">
                    Experience &amp; Live Music
                  </a>
                </li>
                <li>
                  <a href="#gallery" className="transition hover:text-[#F2C97D]">
                    Photo Gallery
                  </a>
                </li>
                <li>
                  <a href="#location" className="transition hover:text-[#F2C97D]">
                    Location &amp; Hours
                  </a>
                </li>
              </ul>
            </div>

            {/* Contact */}
            <div className="md:col-span-4">
              <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E3A84B]">
                Connect &amp; Visit
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-[#F6F1E7]/75">
                {CAFE_INFO.address}
              </p>
              <p className="mt-2 text-sm text-[#F6F1E7]/75">
                Daily: <strong className="text-[#F6F1E7]">{CAFE_INFO.hoursDaily}</strong>
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                <a
                  href={CAFE_INFO.phoneHref}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#F6F1E7]/20 px-3.5 py-1.5 text-xs font-medium text-[#F6F1E7] transition hover:border-[#E3A84B] hover:text-[#F2C97D]"
                >
                  <Phone className="h-3.5 w-3.5" />
                  {CAFE_INFO.phoneDisplay}
                </a>
                <a
                  href={CAFE_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#F6F1E7]/20 px-3.5 py-1.5 text-xs font-medium text-[#F6F1E7] transition hover:border-[#E3A84B] hover:text-[#F2C97D]"
                >
                  <Instagram className="h-3.5 w-3.5" />
                  {CAFE_INFO.instagramHandle}
                </a>
                <a
                  href={CAFE_INFO.zomatoOrderUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Order food from The Bamboo Cafe by Anaya on Zomato"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#E23744] px-3.5 py-1.5 text-xs font-medium text-white transition hover:bg-[#C81F2D]"
                >
                  <ShoppingBag className="h-3.5 w-3.5" />
                  Order on Zomato
                </a>
              </div>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-[#F6F1E7]/10 pt-6 text-xs text-[#F6F1E7]/55 sm:flex-row">
            <p>© {new Date().getFullYear()} The Bamboo Cafe by Anaya · Guwahati, Assam.</p>
            <p>{CAFE_INFO.tagline}</p>
          </div>
        </div>
      </footer>
    </>
  );
}
