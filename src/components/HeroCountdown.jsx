import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { GununganIcon, PhotoBackdrop } from './JavaneseOrnaments';

function getRemainingTime(targetISO) {
  const diff = new Date(targetISO).getTime() - Date.now();
  if (Number.isNaN(diff) || diff <= 0) {
    return { expired: true, days: 0, hours: 0, minutes: 0, seconds: 0 };
  }
  return {
    expired: false,
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

function padTwo(num) {
  return String(num).padStart(2, '0');
}

export function HeroCountdown({ config, guestName }) {
  const [timeLeft, setTimeLeft] = useState(() => getRemainingTime(config.eventDateISO));

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(getRemainingTime(config.eventDateISO));
    }, 1000);
    return () => clearInterval(timer);
  }, [config.eventDateISO]);

  const timeUnits = [
    { label: 'Hari', value: timeLeft.days },
    { label: 'Jam', value: timeLeft.hours },
    { label: 'Menit', value: timeLeft.minutes },
    { label: 'Detik', value: timeLeft.seconds },
  ];

  return (
    <section
      id="hero"
      className="relative overflow-hidden px-5 pt-10 pb-14 sm:px-10 sm:pt-14 sm:pb-16 text-center bg-kawung-subtle"
    >
      <PhotoBackdrop config={config.sectionBackgrounds?.hero} />
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="relative z-10 mx-auto max-w-xl"
      >
        <div className="inline-flex items-center gap-2 rounded-full border border-[#B8924A]/35 bg-[#F3ECE1]/90 px-4 py-1.5 text-[11px] uppercase tracking-[0.22em] text-[#6B4226]">
          <span>Sugeng Rawuh, {guestName}</span>
        </div>

        {/* Mobile-only portrait showcase (desktop uses sticky left panel) */}
        <div className="mt-7 lg:hidden flex justify-center">
          <div className="w-56 aspect-[3/4] overflow-hidden rounded-t-full rounded-b-2xl border border-[#B8924A]/45 bg-[#F3ECE1] shadow-md">
            <img
              src={config.cover.heroImage}
              alt={config.coupleShortName}
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <div className="mt-7 lg:mt-4 flex justify-center">
          <GununganIcon className="w-7 h-9 text-[#B8924A]" />
        </div>

        <p className="mt-3 text-xs uppercase tracking-[0.28em] text-[#6B4226]">
          {config.openingQuote.javaneseNote}
        </p>

        <h1 className="mt-3 font-serif text-5xl sm:text-6xl font-semibold text-[#2A211B] tracking-tight">
          {config.coupleShortName}
        </h1>

        <p className="mt-2 text-sm sm:text-base text-[#5C4D42]">
          {config.eventDateLabel} &bull; {config.cityLabel}
        </p>

        {/* Countdown Timer */}
        <div className="mt-8">
          {timeLeft.expired ? (
            <div className="inline-block rounded-2xl border border-[#B8924A]/40 bg-[#F3ECE1] px-6 py-4 font-serif text-xl text-[#6B4226]">
              Hari Bahagia Telah Tiba
            </div>
          ) : (
            <div className="grid grid-cols-4 gap-2.5 sm:gap-4 max-w-md mx-auto">
              {timeUnits.map((unit) => (
                <div
                  key={unit.label}
                  className="rounded-2xl border border-[#B8924A]/35 bg-[#FAF7F2] px-2 py-3.5 sm:py-4 shadow-[0_8px_24px_-12px_rgba(42,33,27,0.12)]"
                >
                  <div className="font-serif text-2xl sm:text-3xl font-semibold text-[#2A211B] tabular-nums">
                    {padTwo(unit.value)}
                  </div>
                  <div className="mt-0.5 text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-[#6B4226]">
                    {unit.label}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </motion.div>
    </section>
  );
}
