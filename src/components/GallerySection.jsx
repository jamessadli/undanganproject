import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { PhotoBackdrop, SectionDivider } from './JavaneseOrnaments';

export function GallerySection({ config }) {
  const [selectedIndex, setSelectedIndex] = useState(null);
  const items = config.gallery;

  useEffect(() => {
    if (selectedIndex === null) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') setSelectedIndex(null);
      if (e.key === 'ArrowRight') setSelectedIndex((prev) => (prev + 1) % items.length);
      if (e.key === 'ArrowLeft') setSelectedIndex((prev) => (prev - 1 + items.length) % items.length);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [selectedIndex, items.length]);

  const currentItem = selectedIndex !== null ? items[selectedIndex] : null;

  return (
    <section
      id="galeri"
      className="relative overflow-hidden px-5 py-14 sm:px-10 sm:py-16 bg-batik-truntum border-y border-[#B8924A]/30"
    >
      <PhotoBackdrop config={config.sectionBackgrounds?.gallery} />
      <div className="relative z-10 mx-auto max-w-2xl text-center">
        <SectionDivider label="Galeri Momen" />

        <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#2A211B]">
          Potret Bahagia
        </h2>
        <p className="mt-2 text-sm text-[#5C4D42]">
          Ketuk foto untuk melihat dalam ukuran penuh.
        </p>

        {/* Responsive Grid: 2 cols mobile, 3 cols desktop */}
        <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4 items-start">
          {items.map((photo, index) => {
            const aspectClass = photo.mobileFull
              ? 'aspect-[4/3] sm:aspect-[2/3]'
              : photo.aspect === '2/3'
                ? 'aspect-[2/3]'
                : photo.aspect === '4/3'
                  ? 'aspect-[4/3]'
                  : photo.aspect === 'auto'
                    ? ''
                    : 'aspect-[3/4]';

            const fitClass = photo.fit === 'contain' ? 'object-contain' : 'object-cover';
            const spanClass = photo.mobileFull ? 'col-span-2 sm:col-span-1' : '';

            return (
              <motion.button
                key={photo.id}
                type="button"
                onClick={() => setSelectedIndex(index)}
                initial={{ opacity: 0, scale: 0.96 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.45, delay: index * 0.05 }}
                className={`group relative overflow-hidden rounded-2xl border border-[#B8924A]/30 bg-[#FAF7F2] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B8924A] cursor-pointer ${aspectClass} ${spanClass}`}
              >
                <div className="w-full h-full transition duration-500 group-hover:scale-105">
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    loading="lazy"
                    style={{
                      objectPosition: photo.position ?? '50% 50%',
                      transform: `translate(${photo.offsetX ?? '0%'}, ${photo.offsetY ?? '0%'}) scale(${photo.zoom ?? 1})`,
                      transformOrigin: photo.position ?? '50% 50%',
                    }}
                    className={`w-full h-full ${fitClass}`}
                  />
                </div>
                <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#2A211B]/70 via-[#2A211B]/20 to-transparent p-3 opacity-0 transition group-hover:opacity-100">
                  <p className="text-left text-xs font-medium text-[#FAF7F2]">{photo.caption}</p>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {currentItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedIndex(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#2A211B]/90 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label="Pratinjau Foto Galeri"
          >
            <button
              type="button"
              onClick={() => setSelectedIndex(null)}
              aria-label="Tutup pratinjau"
              className="absolute top-4 right-4 inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#FAF7F2]/15 text-[#FAF7F2] hover:bg-[#FAF7F2]/25 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setSelectedIndex((selectedIndex - 1 + items.length) % items.length);
              }}
              aria-label="Foto sebelumnya"
              className="absolute left-3 sm:left-6 inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#FAF7F2]/15 text-[#FAF7F2] hover:bg-[#FAF7F2]/25 cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <div
              onClick={(e) => e.stopPropagation()}
              className="max-h-[82vh] max-w-xl w-full flex flex-col items-center"
            >
              <img
                src={currentItem.src}
                alt={currentItem.alt}
                className="max-h-[72vh] w-auto rounded-2xl border border-[#B8924A]/40 object-contain bg-[#FAF7F2]"
              />
              <p className="mt-3 text-sm text-[#F3ECE1] font-serif tracking-wide">
                {currentItem.caption} ({selectedIndex + 1}/{items.length})
              </p>
            </div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setSelectedIndex((selectedIndex + 1) % items.length);
              }}
              aria-label="Foto berikutnya"
              className="absolute right-3 sm:right-6 inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#FAF7F2]/15 text-[#FAF7F2] hover:bg-[#FAF7F2]/25 cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
