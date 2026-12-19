import { BatikCorner, GununganIcon } from './JavaneseOrnaments';

const navLinks = [
  { href: '#mempelai', label: 'Mempelai' },
  { href: '#acara', label: 'Acara' },
  { href: '#galeri', label: 'Galeri' },
  { href: '#rsvp', label: 'RSVP' },
  { href: '#tanda-kasih', label: 'Tanda Kasih' },
];

export function DesktopSidePanel({ config }) {
  return (
    <aside className="relative hidden lg:flex lg:w-[42%] xl:w-[44%] lg:sticky lg:top-0 lg:h-screen flex-col justify-between border-r border-[#B8924A]/35 bg-batik-truntum p-10 xl:p-14">
      <BatikCorner className="pointer-events-none absolute top-4 left-4 w-12 h-12 text-[#B8924A]/45" />
      <BatikCorner className="pointer-events-none absolute top-4 right-4 w-12 h-12 rotate-90 text-[#B8924A]/45" />
      {/* Top Monogram */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <GununganIcon className="w-6 h-7 text-[#B8924A]" />
          <span className="font-serif text-lg tracking-[0.18em] text-[#2A211B] font-semibold">
            {config.monogram.brideInitial} &amp; {config.monogram.groomInitial}
          </span>
        </div>
        <span className="text-[11px] uppercase tracking-[0.25em] text-[#6B4226]">
          {config.cityLabel}
        </span>
      </div>

      {/* Center Featured Portrait */}
      <div className="my-auto flex flex-col items-center text-center">
        <div className="relative w-64 xl:w-72 aspect-[3/4] overflow-hidden rounded-t-full rounded-b-2xl border border-[#B8924A]/45 bg-[#FAF7F2] shadow-[0_20px_50px_-15px_rgba(42,33,27,0.18)]">
          <img
            src={config.cover.heroImage}
            alt={config.coupleShortName}
            className="w-full h-full object-cover"
          />
        </div>

        <p className="mt-6 text-[11px] uppercase tracking-[0.3em] text-[#6B4226]">
          Pawiwahan Ageng
        </p>
        <h2 className="mt-1 font-serif text-4xl xl:text-5xl font-semibold text-[#2A211B]">
          {config.coupleShortName}
        </h2>
        <p className="mt-2 text-sm text-[#5C4D42] tracking-wide">
          {config.eventDateLabel}
        </p>
      </div>

      {/* Bottom Desktop Anchor Navigation */}
      <nav aria-label="Navigasi Undangan" className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 pt-4 border-t border-[#B8924A]/20">
        {navLinks.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className="text-xs uppercase tracking-[0.18em] text-[#5C4D42] hover:text-[#6B4226] transition-colors py-1"
          >
            {item.label}
          </a>
        ))}
      </nav>
    </aside>
  );
}
