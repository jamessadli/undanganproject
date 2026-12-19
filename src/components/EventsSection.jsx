import { motion } from 'framer-motion';
import { CalendarPlus, Clock, MapPin } from 'lucide-react';
import { PhotoBackdrop, SectionDivider } from './JavaneseOrnaments';

function buildGoogleCalendarUrl(event, coupleName) {
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: `${event.title} — ${coupleName}`,
    dates: `${event.calendarStart}/${event.calendarEnd}`,
    details: `${event.subtitle} pernikahan ${coupleName}`,
    location: `${event.venue}, ${event.address}`,
    ctz: 'Asia/Jakarta',
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export function EventsSection({ config }) {
  return (
    <section id="acara" className="relative overflow-hidden px-5 py-14 sm:px-10 sm:py-16 bg-kawung-subtle">
      <PhotoBackdrop config={config.sectionBackgrounds?.events} />
      <div className="relative z-10 mx-auto max-w-2xl text-center">
        <SectionDivider label="Rangkaian Acara" />

        <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#2A211B]">
          Waktu &amp; Lokasi
        </h2>
        <p className="mt-2 text-sm text-[#5C4D42]">
          Dengan penuh rasa syukur, berikut adalah rangkaian acara bahagia kami:
        </p>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          {config.events.map((event, idx) => (
            <motion.article
              key={event.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="flex flex-col justify-between rounded-3xl border border-[#B8924A]/35 bg-[#FAF7F2] p-6 sm:p-7 text-center shadow-[0_12px_32px_-16px_rgba(42,33,27,0.12)]"
            >
              <div>
                <span className="text-[10px] uppercase tracking-[0.26em] text-[#B8924A] font-semibold">
                  {event.subtitle}
                </span>
                <h3 className="mt-1.5 font-serif text-2xl sm:text-3xl font-semibold text-[#2A211B]">
                  {event.title}
                </h3>

                <div className="mt-5 space-y-2.5 text-sm text-[#2A211B]">
                  <p className="font-semibold text-[#6B4226]">{event.date}</p>
                  <p className="inline-flex items-center justify-center gap-1.5 text-[#5C4D42]">
                    <Clock className="w-4 h-4 text-[#B8924A]" />
                    <span>{event.time}</span>
                  </p>
                </div>

                <div className="my-5 h-px bg-[#B8924A]/20" />

                <div className="space-y-1 text-sm">
                  <p className="font-semibold text-[#2A211B]">{event.venue}</p>
                  <p className="text-xs leading-relaxed text-[#5C4D42]">
                    {event.address}
                  </p>
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-2.5">
                <a
                  href={event.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#2A211B] px-5 py-2.5 text-xs font-medium tracking-wide text-[#FAF7F2] transition hover:bg-[#6B4226]"
                >
                  <MapPin className="w-4 h-4 text-[#E8DEC8]" />
                  <span>Buka Google Maps</span>
                </a>

                <a
                  href={buildGoogleCalendarUrl(event, config.coupleShortName)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-[#B8924A]/50 bg-transparent px-5 py-2.5 text-xs font-medium tracking-wide text-[#6B4226] transition hover:bg-[#F3ECE1]"
                >
                  <CalendarPlus className="w-4 h-4 text-[#B8924A]" />
                  <span>Simpan ke Kalender</span>
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
