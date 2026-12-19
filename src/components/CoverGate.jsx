import { motion } from 'framer-motion';
import { MailOpen } from 'lucide-react';
import { BatikCorner, GununganIcon, PhotoBackdrop } from './JavaneseOrnaments';

export function CoverGate({ config, guestName, onOpen }) {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, y: -40, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-kawung-subtle px-5 py-8 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label="Sampul Undangan Pernikahan"
    >
      <PhotoBackdrop config={config.sectionBackgrounds?.cover} />
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="relative w-full max-w-md rounded-t-[180px] rounded-b-3xl border border-[#B8924A]/50 bg-[#FAF7F2]/92 px-6 py-9 sm:px-9 sm:py-11 text-center shadow-[0_24px_60px_-20px_rgba(42,33,27,0.22)] backdrop-blur-[2px]"
      >
        {/* Inner hairline border */}
        <div className="pointer-events-none absolute inset-3 rounded-t-[170px] rounded-b-2xl border border-[#B8924A]/25" />
        {/* Bottom Javanese corner flourishes */}
        <BatikCorner className="pointer-events-none absolute bottom-3 left-3 w-10 h-10 -rotate-90 text-[#B8924A]/45" />
        <BatikCorner className="pointer-events-none absolute bottom-3 right-3 w-10 h-10 rotate-180 text-[#B8924A]/45" />

        <div className="relative z-10 flex flex-col items-center">
          <GununganIcon className="w-8 h-10 text-[#B8924A] mb-3" />

          <p className="text-[11px] uppercase tracking-[0.3em] text-[#6B4226] font-medium">
            {config.cover.subtitle}
          </p>

          <h1 className="mt-2 font-serif text-4xl sm:text-5xl font-semibold tracking-tight text-[#2A211B]">
            {config.coupleShortName}
          </h1>

          <p className="mt-1.5 text-xs tracking-[0.2em] uppercase text-[#5C4D42]">
            {config.eventDateLabel}
          </p>

          {/* Arch Portrait Frame */}
          <div className="mt-6 mb-6 w-40 h-52 sm:w-44 sm:h-56 overflow-hidden rounded-t-full rounded-b-2xl border border-[#B8924A]/45 bg-[#F3ECE1] shadow-inner">
            <img
              src={config.cover.heroImage}
              alt={config.coupleShortName}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="w-full rounded-2xl bg-[#F3ECE1]/85 border border-[#B8924A]/25 px-4 py-3.5">
            <p className="text-[11px] tracking-wide text-[#5C4D42]">
              {config.cover.greetingPrefix}
            </p>
            <p className="mt-1 font-serif text-2xl font-semibold text-[#2A211B] break-words">
              {guestName}
            </p>
          </div>

          <button
            type="button"
            onClick={onOpen}
            className="mt-6 inline-flex min-h-[46px] w-full sm:w-auto items-center justify-center gap-2.5 rounded-full bg-[#2A211B] px-8 py-3 text-sm font-medium tracking-wide text-[#FAF7F2] shadow-md transition hover:bg-[#6B4226] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B8924A] focus-visible:ring-offset-2 cursor-pointer"
          >
            <MailOpen className="w-4 h-4 text-[#E8DEC8]" />
            <span>{config.cover.buttonText}</span>
          </button>

          <p className="mt-3 text-[11px] text-[#5C4D42]/80">
            Mohon maaf apabila ada kesalahan penulisan nama &amp; gelar
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
}
