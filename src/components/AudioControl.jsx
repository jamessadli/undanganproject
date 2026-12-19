import { Calendar, Gift, Heart, Image, MessageSquareHeart, Pause, Play } from 'lucide-react';

const mobileNavItems = [
  { href: '#mempelai', label: 'Mempelai', Icon: Heart },
  { href: '#acara', label: 'Acara', Icon: Calendar },
  { href: '#galeri', label: 'Galeri', Icon: Image },
  { href: '#rsvp', label: 'RSVP', Icon: MessageSquareHeart },
  { href: '#tanda-kasih', label: 'Hadiah', Icon: Gift },
];

export function AudioControl({ isPlaying, onToggle, title }) {
  return (
    <>
      {/* Desktop Floating Audio Pill */}
      <button
        type="button"
        onClick={onToggle}
        aria-label={isPlaying ? 'Jeda musik latar' : 'Putar musik latar'}
        title={title}
        className="hidden lg:inline-flex fixed bottom-6 right-6 z-40 min-h-[44px] items-center gap-2.5 rounded-full border border-[#B8924A]/45 bg-[#2A211B]/95 px-4 py-2.5 text-xs font-medium text-[#FAF7F2] shadow-lg backdrop-blur-sm transition hover:bg-[#6B4226] cursor-pointer"
      >
        <span className={`inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#B8924A] text-[#2A211B] ${isPlaying ? 'animate-pulse' : ''}`}>
          {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 ml-0.5" />}
        </span>
        <span className="max-w-[170px] truncate">{isPlaying ? 'Musik Aktif' : 'Putar Musik'}</span>
      </button>

      {/* Mobile Bottom Dock: Thumb-friendly Navigation + Audio Toggle */}
      <nav
        aria-label="Navigasi Cepat HP"
        className="lg:hidden fixed bottom-3 inset-x-3 z-40 mx-auto max-w-md rounded-full border border-[#B8924A]/35 bg-[#2A211B]/95 px-2 py-1.5 shadow-xl backdrop-blur-md"
      >
        <div className="flex items-center justify-between gap-1">
          {mobileNavItems.map(({ href, label, Icon }) => (
            <a
              key={href}
              href={href}
              className="flex flex-1 flex-col items-center justify-center rounded-full py-1.5 text-[10px] text-[#E8DEC8] hover:text-[#FAF7F2] active:bg-white/10"
            >
              <Icon className="w-4 h-4 mb-0.5 text-[#B8924A]" />
              <span>{label}</span>
            </a>
          ))}

          <button
            type="button"
            onClick={onToggle}
            aria-label={isPlaying ? 'Jeda musik latar' : 'Putar musik latar'}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#B8924A] text-[#2A211B] shadow-sm cursor-pointer"
          >
            {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
          </button>
        </div>
      </nav>
    </>
  );
}
