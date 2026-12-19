import { lazy, Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { AudioControl } from './components/AudioControl';
import { ClosingFooter } from './components/ClosingFooter';
import { CoupleSection } from './components/CoupleSection';
import { CoverGate } from './components/CoverGate';
import { DesktopSidePanel } from './components/DesktopSidePanel';
import { EventsSection } from './components/EventsSection';
import { GallerySection } from './components/GallerySection';
import { GiftSection } from './components/GiftSection';
import { HeroCountdown } from './components/HeroCountdown';
import { RsvpSection } from './components/RsvpSection';
import { weddingConfig } from './data/weddingConfig';

const AdminLinkGenerator = lazy(() =>
  import('./components/AdminLinkGenerator').then((m) => ({ default: m.AdminLinkGenerator }))
);

function getGuestNameFromUrl(fallbackName) {
  const params = new URLSearchParams(window.location.search);
  const rawName = params.get('to');
  if (!rawName) return fallbackName;
  const cleaned = rawName.trim();
  return cleaned.length > 0 ? cleaned : fallbackName;
}

export function App() {
  const isAdminRoute = window.location.pathname.replace(/\/+$/, '') === '/admin';

  const guestName = useMemo(
    () => getGuestNameFromUrl(weddingConfig.cover.defaultGuestName),
    []
  );

  const [isOpened, setIsOpened] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  useEffect(() => {
    if (isAdminRoute) {
      document.body.style.overflow = '';
      return undefined;
    }
    // Lock body scroll while cover curtain is closed
    document.body.style.overflow = isOpened ? '' : 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpened, isAdminRoute]);

  if (isAdminRoute) {
    return (
      <Suspense
        fallback={
          <div className="min-h-screen bg-[#FAF7F2] flex items-center justify-center text-sm text-[#5C4D42]">
            Memuat generator link...
          </div>
        }
      >
        <AdminLinkGenerator />
      </Suspense>
    );
  }

  async function handleOpenInvitation() {
    setIsOpened(true);
    if (audioRef.current) {
      try {
        audioRef.current.volume = 0.45;
        await audioRef.current.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
    }
  }

  async function handleToggleAudio() {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      try {
        audioRef.current.volume = 0.45;
        await audioRef.current.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
    }
  }

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#2A211B]">
      {/* Background Audio Element */}
      <audio ref={audioRef} src={weddingConfig.audio.src} loop preload="auto" />

      {/* Opening Curtain Gate */}
      <AnimatePresence>
        {!isOpened && (
          <CoverGate
            config={weddingConfig}
            guestName={guestName}
            onOpen={handleOpenInvitation}
          />
        )}
      </AnimatePresence>

      {/* Main Responsive Layout: Split-Screen on Desktop (lg+), Single Vertical Flow on Mobile */}
      <div className="lg:flex lg:min-h-screen">
        <DesktopSidePanel config={weddingConfig} />

        <main className="flex-1 min-w-0">
          <HeroCountdown config={weddingConfig} guestName={guestName} />
          <CoupleSection config={weddingConfig} />
          <EventsSection config={weddingConfig} />
          <GallerySection config={weddingConfig} />
          <RsvpSection
            defaultGuestName={guestName}
            backgroundConfig={weddingConfig.sectionBackgrounds?.rsvp}
          />
          <GiftSection config={weddingConfig} />
          <ClosingFooter config={weddingConfig} />
        </main>
      </div>

      {/* Floating Audio & Mobile Bottom Navigation */}
      {isOpened && (
        <AudioControl
          isPlaying={isPlaying}
          onToggle={handleToggleAudio}
          title={weddingConfig.audio.title}
        />
      )}
    </div>
  );
}

export default App;
