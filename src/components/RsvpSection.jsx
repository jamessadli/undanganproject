import { useEffect, useState } from 'react';
import { CheckCircle2, Database, Loader2, Send, Users } from 'lucide-react';
import { isSupabaseConfigured, supabase } from '../lib/supabaseClient';
import { PhotoBackdrop, SectionDivider } from './JavaneseOrnaments';

const LOCAL_STORAGE_KEY = 'undangan_rsvp_wishes_v1';

const SEED_WISHES = [
  {
    id: 'seed-1',
    guest_name: 'Raka Pratama & Keluarga',
    attendance: 'hadir',
    guest_count: 2,
    message: 'Sugeng mangayubagya Sekar & Arya! Semoga menjadi keluarga sakinah, mawaddah, warahmah.',
    created_at: '2026-12-01T09:30:00.000Z',
  },
  {
    id: 'seed-2',
    guest_name: 'Dian Kusuma',
    attendance: 'hadir',
    guest_count: 1,
    message: 'Selamat menempuh hidup baru ya Sekar dan Arya, langgeng sampai kakek nenek!',
    created_at: '2026-12-02T14:15:00.000Z',
  },
];

const ATTENDANCE_BADGE = {
  hadir: { label: 'Akan Hadir', className: 'bg-[#1F3A32]/10 text-[#1F3A32] border-[#1F3A32]/20' },
  ragu: { label: 'Masih Ragu', className: 'bg-[#B8924A]/15 text-[#6B4226] border-[#B8924A]/30' },
  tidak_hadir: { label: 'Berhalangan', className: 'bg-[#5C4D42]/10 text-[#5C4D42] border-[#5C4D42]/20' },
};

function formatDateTime(isoString) {
  try {
    return new Intl.DateTimeFormat('id-ID', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date(isoString));
  } catch {
    return '';
  }
}

export function RsvpSection({ defaultGuestName, backgroundConfig }) {
  const initialName = defaultGuestName === 'Tamu Undangan' ? '' : defaultGuestName;

  const [guestName, setGuestName] = useState(initialName);
  const [attendance, setAttendance] = useState('hadir');
  const [guestCount, setGuestCount] = useState(1);
  const [message, setMessage] = useState('');

  const [wishes, setWishes] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState(null);

  useEffect(() => {
    let active = true;

    async function fetchInitialWishes() {
      try {
        if (isSupabaseConfigured && supabase) {
          const { data, error } = await supabase
            .from('rsvp_wishes')
            .select('id, guest_name, attendance, guest_count, message, created_at')
            .order('created_at', { ascending: false })
            .limit(50);

          if (error) throw error;
          if (active) setWishes(data ?? []);
        } else {
          const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
          if (raw) {
            if (active) setWishes(JSON.parse(raw));
          } else {
            localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(SEED_WISHES));
            if (active) setWishes(SEED_WISHES);
          }
        }
      } catch (err) {
        console.error('Gagal memuat RSVP:', err);
        if (active) {
          setFeedback({
            type: 'error',
            text: 'Belum dapat memuat daftar ucapan. Periksa koneksi atau konfigurasi Supabase Anda.',
          });
        }
      } finally {
        if (active) setIsLoading(false);
      }
    }

    fetchInitialWishes();
    return () => {
      active = false;
    };
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    const trimmedName = guestName.trim();
    const trimmedMsg = message.trim();

    if (!trimmedName || !trimmedMsg) {
      setFeedback({ type: 'error', text: 'Mohon isi nama dan ucapan doa terlebih dahulu.' });
      return;
    }

    setIsSubmitting(true);
    setFeedback(null);

    const payload = {
      guest_name: trimmedName,
      attendance,
      guest_count: attendance === 'tidak_hadir' ? 1 : Number(guestCount) || 1,
      message: trimmedMsg,
    };

    try {
      if (isSupabaseConfigured && supabase) {
        const { data, error } = await supabase
          .from('rsvp_wishes')
          .insert([payload])
          .select('id, guest_name, attendance, guest_count, message, created_at')
          .single();

        if (error) throw error;
        setWishes((prev) => [data, ...prev]);
      } else {
        const localRecord = {
          id: `local-${Date.now()}`,
          ...payload,
          created_at: new Date().toISOString(),
        };
        setWishes((prev) => {
          const updated = [localRecord, ...prev];
          localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updated));
          return updated;
        });
      }

      setMessage('');
      setFeedback({
        type: 'success',
        text: 'Terima kasih! Konfirmasi kehadiran dan doa Anda telah tersimpan.',
      });
    } catch (err) {
      console.error('Gagal mengirim RSVP:', err);
      setFeedback({
        type: 'error',
        text: 'Gagal mengirim RSVP. Silakan coba beberapa saat lagi.',
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  const attendingTotal = wishes
    .filter((w) => w.attendance === 'hadir')
    .reduce((sum, w) => sum + (Number(w.guest_count) || 1), 0);

  return (
    <section id="rsvp" className="relative overflow-hidden px-5 py-14 sm:px-10 sm:py-16 bg-kawung-subtle">
      <PhotoBackdrop config={backgroundConfig} />
      <div className="relative z-10 mx-auto max-w-2xl">
        <div className="text-center">
          <SectionDivider label="RSVP &amp; Ucapan" />

          <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#2A211B]">
            Konfirmasi Kehadiran
          </h2>
          <p className="mt-2 text-sm text-[#5C4D42]">
            Mohon kesediaannya untuk mengonfirmasi kehadiran serta menuliskan doa restu bagi kami.
          </p>

          {!isSupabaseConfigured && (
            <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#B8924A]/40 bg-[#F3ECE1] px-3.5 py-1.5 text-[11px] text-[#6B4226]">
              <Database className="w-3.5 h-3.5 text-[#B8924A]" />
              <span>Mode Simulasi Lokal — isi file .env untuk sinkronisasi Supabase</span>
            </div>
          )}
        </div>

        {/* Summary Pills */}
        <div className="mt-7 grid grid-cols-2 gap-3 max-w-sm mx-auto">
          <div className="rounded-2xl border border-[#B8924A]/30 bg-[#FAF7F2] px-4 py-3 text-center">
            <p className="font-serif text-2xl font-semibold text-[#2A211B]">{wishes.length}</p>
            <p className="text-[11px] uppercase tracking-wider text-[#6B4226]">Ucapan Masuk</p>
          </div>
          <div className="rounded-2xl border border-[#B8924A]/30 bg-[#FAF7F2] px-4 py-3 text-center">
            <p className="font-serif text-2xl font-semibold text-[#1F3A32]">{attendingTotal}</p>
            <p className="text-[11px] uppercase tracking-wider text-[#6B4226]">Tamu Hadir</p>
          </div>
        </div>

        {/* Form Card */}
        <form
          onSubmit={handleSubmit}
          className="mt-7 rounded-3xl border border-[#B8924A]/35 bg-[#FAF7F2] p-6 sm:p-8 shadow-[0_12px_32px_-16px_rgba(42,33,27,0.12)] space-y-4"
        >
          <div>
            <label htmlFor="rsvp-name" className="block text-xs font-medium uppercase tracking-wider text-[#6B4226]">
              Nama Lengkap
            </label>
            <input
              id="rsvp-name"
              type="text"
              required
              maxLength={80}
              value={guestName}
              onChange={(e) => setGuestName(e.target.value)}
              placeholder="Contoh: Budi Santoso"
              className="mt-1.5 w-full rounded-xl border border-[#B8924A]/35 bg-white px-4 py-3 text-sm text-[#2A211B] placeholder:text-[#5C4D42]/50 focus:border-[#B8924A] focus:outline-none focus:ring-2 focus:ring-[#B8924A]/20"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="rsvp-attendance" className="block text-xs font-medium uppercase tracking-wider text-[#6B4226]">
                Konfirmasi Kehadiran
              </label>
              <select
                id="rsvp-attendance"
                value={attendance}
                onChange={(e) => setAttendance(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-[#B8924A]/35 bg-white px-4 py-3 text-sm text-[#2A211B] focus:border-[#B8924A] focus:outline-none focus:ring-2 focus:ring-[#B8924A]/20"
              >
                <option value="hadir">InsyaAllah Hadir</option>
                <option value="ragu">Masih Ragu</option>
                <option value="tidak_hadir">Maaf, Berhalangan Hadir</option>
              </select>
            </div>

            <div>
              <label htmlFor="rsvp-count" className="block text-xs font-medium uppercase tracking-wider text-[#6B4226]">
                Jumlah Tamu
              </label>
              <div className="relative mt-1.5">
                <Users className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#B8924A]" />
                <select
                  id="rsvp-count"
                  disabled={attendance === 'tidak_hadir'}
                  value={attendance === 'tidak_hadir' ? 1 : guestCount}
                  onChange={(e) => setGuestCount(Number(e.target.value))}
                  className="w-full rounded-xl border border-[#B8924A]/35 bg-white pl-10 pr-4 py-3 text-sm text-[#2A211B] disabled:bg-[#F3ECE1] disabled:text-[#5C4D42] focus:border-[#B8924A] focus:outline-none focus:ring-2 focus:ring-[#B8924A]/20"
                >
                  {[1, 2, 3, 4, 5].map((num) => (
                    <option key={num} value={num}>
                      {num} Orang
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div>
            <label htmlFor="rsvp-message" className="block text-xs font-medium uppercase tracking-wider text-[#6B4226]">
              Ucapan &amp; Doa Restu
            </label>
            <textarea
              id="rsvp-message"
              required
              rows={3}
              maxLength={400}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Tuliskan ucapan dan doa terbaik untuk kedua mempelai..."
              className="mt-1.5 w-full rounded-xl border border-[#B8924A]/35 bg-white px-4 py-3 text-sm text-[#2A211B] placeholder:text-[#5C4D42]/50 focus:border-[#B8924A] focus:outline-none focus:ring-2 focus:ring-[#B8924A]/20"
            />
          </div>

          {feedback && (
            <div
              role="status"
              className={`flex items-center gap-2 rounded-xl px-4 py-3 text-xs font-medium ${
                feedback.type === 'success'
                  ? 'bg-[#1F3A32]/10 text-[#1F3A32] border border-[#1F3A32]/20'
                  : 'bg-red-50 text-red-800 border border-red-200'
              }`}
            >
              {feedback.type === 'success' && <CheckCircle2 className="w-4 h-4 shrink-0" />}
              <span>{feedback.text}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-[#2A211B] px-6 py-3 text-sm font-medium text-[#FAF7F2] shadow-sm transition hover:bg-[#6B4226] disabled:opacity-60 cursor-pointer"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Mengirim...</span>
              </>
            ) : (
              <>
                <Send className="w-4 h-4 text-[#E8DEC8]" />
                <span>Kirim Konfirmasi &amp; Doa</span>
              </>
            )}
          </button>
        </form>

        {/* Wishes Feed */}
        <div className="mt-8 space-y-3 max-h-[420px] overflow-y-auto pr-1">
          {isLoading ? (
            <div className="py-8 text-center text-sm text-[#5C4D42]">
              Memuat ucapan tamu...
            </div>
          ) : wishes.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-[#B8924A]/40 bg-[#FAF7F2]/60 py-8 text-center text-sm text-[#5C4D42]">
              Belum ada ucapan. Jadilah yang pertama mengirimkan doa restu!
            </div>
          ) : (
            wishes.map((item) => {
              const badge = ATTENDANCE_BADGE[item.attendance] ?? ATTENDANCE_BADGE.hadir;
              return (
                <article
                  key={item.id}
                  className="rounded-2xl border border-[#B8924A]/25 bg-[#FAF7F2] p-4 sm:p-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h4 className="font-serif text-lg font-semibold text-[#2A211B]">
                      {item.guest_name}
                    </h4>
                    <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${badge.className}`}>
                      {badge.label}
                      {item.attendance === 'hadir' && item.guest_count > 1 ? ` (${item.guest_count} org)` : ''}
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[#5C4D42]">{item.message}</p>
                  <p className="mt-2 text-[11px] text-[#5C4D42]/70">{formatDateTime(item.created_at)}</p>
                </article>
              );
            })
          )}
        </div>
      </div>
    </section>
  );
}
