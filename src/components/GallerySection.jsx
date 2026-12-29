import { useEffect, useRef, useState } from 'react';
import { Camera, ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { GALLERY_PHOTOS } from '../data/cafeData';

const CATEGORIES = ['All', 'Interior & Vibe', 'Food & Drinks', 'Live Music'];

export default function GallerySection() {
  const sectionRef = useRef(null);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const visiblePhotos =
    selectedCategory === 'All'
      ? GALLERY_PHOTOS
      : GALLERY_PHOTOS.filter((p) => p.category === selectedCategory);

  const activePhoto = lightboxIndex !== null ? visiblePhotos[lightboxIndex] : null;

  useEffect(() => {
    if (lightboxIndex === null) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev + 1) % visiblePhotos.length);
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) => (prev - 1 + visiblePhotos.length) % visiblePhotos.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, visiblePhotos.length]);

  return (
    <section
      id="gallery"
      ref={sectionRef}
      className="relative bg-[#F6F1E7] py-20 text-[#142319] wood-slat-light sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header + Filter */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#5C3B24]/25 bg-[#EAE0CF] px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#5C3B24]">
              <Camera className="h-3.5 w-3.5 text-[#1D5C46]" />
              <span>Real Moments Gallery</span>
            </div>
            <h2 className="mt-4 font-display text-4xl font-semibold text-[#142319] sm:text-5xl">
              Inside The Bamboo Cafe
            </h2>
            <p className="mt-2 max-w-xl text-base text-[#38473C]">
              Every frame is an authentic photograph from our Google Maps gallery and official
              Instagram feed — click any photo to inspect full screen.
            </p>
          </div>

          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter gallery photos">
            {CATEGORIES.map((cat) => {
              const active = cat === selectedCategory;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setSelectedCategory(cat);
                    setLightboxIndex(null);
                  }}
                  className={`rounded-full px-4 py-2 text-xs font-semibold tracking-wide transition ${
                    active
                      ? 'bg-[#1D5C46] text-[#F6F1E7] shadow-md'
                      : 'border border-[#5C3B24]/20 bg-white/85 text-[#38473C] hover:border-[#1D5C46] hover:text-[#1D5C46]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Responsive Editorial Grid (consistent row height + zero collapse) */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visiblePhotos.map((photo, idx) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => setLightboxIndex(idx)}
              className={`group relative h-72 sm:h-80 overflow-hidden rounded-2xl border border-[#5C3B24]/15 bg-[#0F1D16] text-left shadow-md transition duration-300 hover:-translate-y-1 hover:shadow-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1D5C46] ${
                selectedCategory === 'All' && idx === 0 ? 'sm:col-span-2 lg:col-span-2' : ''
              }`}
            >
              <img
                src={photo.src}
                alt={photo.title}
                loading="lazy"
                className="h-full w-full object-cover object-[50%_35%] transition duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F1D16]/90 via-[#0F1D16]/20 to-transparent opacity-85 transition-opacity duration-300 group-hover:opacity-100" />
              <div className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#0F1D16]/75 text-[#F2C97D] opacity-0 backdrop-blur-md transition duration-300 group-hover:opacity-100">
                <Expand className="h-4 w-4" />
              </div>
              <div className="absolute inset-x-0 bottom-0 p-5 text-[#F6F1E7]">
                <span className="inline-block rounded-full bg-[#E3A84B]/25 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#F2C97D]">
                  {photo.source}
                </span>
                <h3 className="mt-1.5 font-display text-2xl font-semibold leading-snug">
                  {photo.title}
                </h3>
                <p className="mt-1 line-clamp-2 text-xs text-[#F6F1E7]/80">{photo.caption}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activePhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          onClick={() => setLightboxIndex(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#09120D]/92 p-4 backdrop-blur-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-[#E3A84B]/30 bg-[#0F1D16] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#F6F1E7]/10 px-5 py-3.5 text-[#F6F1E7]">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F2C97D]">
                  {activePhoto.category} · {activePhoto.source}
                </p>
                <h3 className="font-display text-xl font-semibold">{activePhoto.title}</h3>
              </div>
              <button
                type="button"
                aria-label="Close lightbox"
                onClick={() => setLightboxIndex(null)}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#F6F1E7]/20 text-[#F6F1E7] transition hover:bg-[#E3A84B] hover:text-[#0F1D16]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="relative flex flex-1 items-center justify-center bg-black/50 p-3 sm:p-5">
              <img
                src={activePhoto.src}
                alt={activePhoto.title}
                className="max-h-[68vh] w-auto rounded-xl object-contain"
              />

              {visiblePhotos.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Previous photo"
                    onClick={() =>
                      setLightboxIndex(
                        (prev) => (prev - 1 + visiblePhotos.length) % visiblePhotos.length
                      )
                    }
                    className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#F6F1E7]/25 bg-[#0F1D16]/80 text-[#F6F1E7] transition hover:border-[#E3A84B] hover:text-[#F2C97D]"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next photo"
                    onClick={() => setLightboxIndex((prev) => (prev + 1) % visiblePhotos.length)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#F6F1E7]/25 bg-[#0F1D16]/80 text-[#F6F1E7] transition hover:border-[#E3A84B] hover:text-[#F2C97D]"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            <div className="flex items-center justify-between gap-4 border-t border-[#F6F1E7]/10 px-5 py-3 text-xs text-[#F6F1E7]/75">
              <p>{activePhoto.caption}</p>
              <span className="shrink-0 font-semibold text-[#F2C97D]">
                {lightboxIndex + 1} / {visiblePhotos.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
