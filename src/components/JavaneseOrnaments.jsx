/**
 * Ornamen garis tipis bernuansa Gunungan & Kawung Jawa
 * Dirancang agar tetap bersih, ringan, dan tidak mendominasi teks.
 */
export function GununganIcon({ className = "w-8 h-10 text-[#B8924A]" }) {
  return (
    <svg
      viewBox="0 0 64 80"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M32 4C42 18 54 32 54 52C54 63 46 72 32 74C18 72 10 63 10 52C10 32 22 18 32 4Z"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <path
        d="M32 14C39 24 46 35 46 50C46 58 40 65 32 67C24 65 18 58 18 50C18 35 25 24 32 14Z"
        stroke="currentColor"
        strokeWidth="1"
        strokeOpacity="0.6"
      />
      <line
        x1="32"
        y1="14"
        x2="32"
        y2="74"
        stroke="currentColor"
        strokeWidth="1"
        strokeOpacity="0.65"
      />
      <circle cx="32" cy="46" r="3" fill="currentColor" fillOpacity="0.75" />
    </svg>
  );
}

export function SectionDivider({ label }) {
  return (
    <div className="flex items-center justify-center gap-3 my-4" aria-hidden="true">
      <span className="h-px w-12 sm:w-16 bg-gradient-to-r from-transparent to-[#B8924A]/60" />
      <GununganIcon className="w-5 h-6 text-[#B8924A]" />
      {label && (
        <span className="text-[11px] uppercase tracking-[0.25em] text-[#6B4226] font-medium">
          {label}
        </span>
      )}
      <span className="h-px w-12 sm:w-16 bg-gradient-to-l from-transparent to-[#B8924A]/60" />
    </div>
  );
}

export function BatikCorner({ className = "w-14 h-14 text-[#B8924A]/45" }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <path
        d="M4 60V20C4 11.163 11.163 4 20 4H60"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <path
        d="M12 52V24C12 17.373 17.373 12 24 12H52"
        stroke="currentColor"
        strokeWidth="1"
        strokeOpacity="0.65"
      />
      <circle cx="20" cy="20" r="3" fill="currentColor" fillOpacity="0.6" />
      <path d="M20 12C24 16 24 20 20 24" stroke="currentColor" strokeWidth="1" />
      <path d="M12 20C16 24 20 24 24 20" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}

/**
 * Lapisan foto latar yang disamarkan (opacity + blur + veil tipis)
 * agar tetap menyatu dengan motif batik tanpa bertabrakan dengan teks konten.
 */
export function PhotoBackdrop({ config, variant = 'light' }) {
  if (!config?.image) return null;

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <img
        src={config.image}
        alt=""
        loading="lazy"
        style={{
          opacity: config.opacity ?? 0.15,
          filter: `blur(${config.blurPx ?? 3}px)`,
          transform: 'scale(1.06)',
        }}
        className="h-full w-full object-cover"
      />
      <div
        className={
          variant === 'dark'
            ? 'absolute inset-0 bg-[#241B15]/65'
            : 'absolute inset-0 bg-[#FAF7F2]/40'
        }
      />
    </div>
  );
}
