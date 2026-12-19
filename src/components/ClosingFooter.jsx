import { GununganIcon, PhotoBackdrop } from './JavaneseOrnaments';

export function ClosingFooter({ config }) {
  return (
    <footer className="relative overflow-hidden px-5 pt-12 pb-28 lg:pb-14 sm:px-10 text-center bg-batik-dark text-[#F3ECE1]">
      <PhotoBackdrop config={config.sectionBackgrounds?.closing} variant="dark" />
      <div className="relative z-10 mx-auto max-w-lg">
        <GununganIcon className="w-7 h-9 text-[#B8924A] mx-auto" />

        <p className="mt-4 text-sm leading-relaxed text-[#E8DEC8]/90">
          {config.closing.thanks}
        </p>

        <p className="mt-4 font-serif text-lg italic text-[#B8924A]">
          {config.closing.salutation}
        </p>

        <h3 className="mt-6 font-serif text-3xl sm:text-4xl font-semibold text-[#FAF7F2]">
          {config.coupleShortName}
        </h3>

        <p className="mt-2 text-xs text-[#E8DEC8]/75">
          {config.closing.families}
        </p>

        <div className="mt-8 border-t border-[#B8924A]/20 pt-5 text-[11px] text-[#E8DEC8]/50">
          Dibuat dengan penuh cinta &bull; {config.eventDateLabel}
        </div>
      </div>
    </footer>
  );
}
