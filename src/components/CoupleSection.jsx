import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { PhotoBackdrop, SectionDivider } from './JavaneseOrnaments';

function PersonCard({ person, roleLabel }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6 }}
      className="flex flex-col items-center rounded-3xl border border-[#B8924A]/30 bg-[#FAF7F2] px-6 py-8 text-center shadow-[0_12px_32px_-16px_rgba(42,33,27,0.12)]"
    >
      <div className="w-44 sm:w-48 aspect-[2/3] overflow-hidden rounded-t-full rounded-b-2xl border border-[#B8924A]/45 bg-[#F3ECE1] shadow-sm">
        <img
          src={person.photo}
          alt={person.fullName}
          loading="lazy"
          style={{
            objectPosition: person.photoPosition ?? '50% 15%',
            transform: `translate(${person.photoOffsetX ?? '0%'}, ${person.photoOffsetY ?? '0%'}) scale(${person.photoZoom ?? 1.25})`,
            transformOrigin: person.photoPosition ?? '50% 15%',
          }}
          className="w-full h-full object-cover transition duration-500"
        />
      </div>

      <span className="mt-5 text-[10px] uppercase tracking-[0.26em] text-[#B8924A] font-semibold">
        {roleLabel}
      </span>

      <h3 className="mt-1.5 font-serif text-2xl sm:text-3xl font-semibold text-[#2A211B]">
        {person.fullName}
      </h3>

      <p className="mt-3 text-xs text-[#5C4D42]">{person.childOrder}</p>
      <p className="mt-0.5 text-sm font-medium text-[#2A211B] leading-relaxed">
        {person.parents}
      </p>
      <p className="mt-1 text-xs text-[#6B4226]">{person.origin}</p>

      {person.instagram && (
        <a
          href={person.instagram}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[#B8924A]/35 px-4 py-1.5 text-xs font-medium text-[#6B4226] transition hover:bg-[#F3ECE1]"
        >
          <ExternalLink className="w-3.5 h-3.5" />
          <span>{person.instagramHandle}</span>
        </a>
      )}
    </motion.div>
  );
}

export function CoupleSection({ config }) {
  return (
    <section
      id="mempelai"
      className="relative overflow-hidden px-5 py-14 sm:px-10 sm:py-16 bg-batik-truntum border-y border-[#B8924A]/30"
    >
      <PhotoBackdrop config={config.sectionBackgrounds?.couple} />
      <div className="relative z-10 mx-auto max-w-2xl text-center">
        <SectionDivider label="Mempelai" />

        <p className="mt-4 font-serif text-xl sm:text-2xl italic text-[#6B4226]">
          {config.openingQuote.salutation}
        </p>
        <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#5C4D42]">
          {config.openingQuote.intro}
        </p>

        {/* Quran / Blessing Quote */}
        <blockquote className="mt-7 rounded-2xl border border-[#B8924A]/30 bg-[#FAF7F2]/90 px-5 py-5 sm:px-7">
          <p className="font-serif text-base sm:text-lg italic leading-relaxed text-[#2A211B]">
            {config.openingQuote.verse}
          </p>
          <footer className="mt-2 text-xs font-medium tracking-[0.2em] uppercase text-[#B8924A]">
            — {config.openingQuote.verseSource} —
          </footer>
        </blockquote>

        {/* Couple Grid: 1 col mobile, 2 cols tablet/desktop */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          <PersonCard person={config.bride} roleLabel="Mempelai Wanita" />
          <PersonCard person={config.groom} roleLabel="Mempelai Pria" />
        </div>
      </div>
    </section>
  );
}
