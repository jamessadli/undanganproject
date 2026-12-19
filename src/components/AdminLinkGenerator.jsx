import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  Check,
  Copy,
  ExternalLink,
  MessageCircle,
  Plus,
  RotateCcw,
  Trash2,
  Users,
} from 'lucide-react';
import { weddingConfig } from '../data/weddingConfig';

const STORAGE_KEY_GUESTS = 'undangan_admin_guests_v1';
const STORAGE_KEY_TEMPLATE = 'undangan_admin_wa_template_v1';

const DEFAULT_TEMPLATE = [
  'Assalamu\'alaikum Warahmatullahi Wabarakatuh',
  '',
  'Kepada Yth. Bapak/Ibu/Saudara/i *{nama}*,',
  '',
  `Tanpa mengurangi rasa hormat, perkenankan kami mengundang Bapak/Ibu/Saudara/i untuk menghadiri acara pernikahan kami (${weddingConfig.coupleShortName}) pada ${weddingConfig.eventDateLabel} di ${weddingConfig.cityLabel}.`,
  '',
  'Informasi lengkap & konfirmasi kehadiran dapat diakses melalui tautan berikut:',
  '{link}',
  '',
  'Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu.',
  '',
  'Terima kasih.',
].join('\n');

function buildInvitationUrl(baseUrl, guestName) {
  const cleanBase = baseUrl.trim().replace(/\/+$/, '');
  const url = new URL(cleanBase || window.location.origin);
  url.searchParams.set('to', guestName);
  return url.toString();
}

function buildWhatsAppMessage(template, guestName, link) {
  return template.replaceAll('{nama}', guestName).replaceAll('{link}', link);
}

function loadStoredGuests() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_GUESTS);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function AdminLinkGenerator() {
  const [baseUrl, setBaseUrl] = useState(() => window.location.origin);
  const [singleName, setSingleName] = useState('');
  const [bulkInput, setBulkInput] = useState('');
  const [guests, setGuests] = useState(loadStoredGuests);
  const [template, setTemplate] = useState(() => {
    try {
      return localStorage.getItem(STORAGE_KEY_TEMPLATE) || DEFAULT_TEMPLATE;
    } catch {
      return DEFAULT_TEMPLATE;
    }
  });
  const [copiedId, setCopiedId] = useState(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_GUESTS, JSON.stringify(guests));
    } catch {
      // Ignore storage quota errors
    }
  }, [guests]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_TEMPLATE, template);
    } catch {
      // Ignore storage quota errors
    }
  }, [template]);

  const guestEntries = useMemo(
    () =>
      guests.map((guest) => {
        const link = buildInvitationUrl(baseUrl, guest.name);
        const message = buildWhatsAppMessage(template, guest.name, link);
        return { ...guest, link, message };
      }),
    [guests, baseUrl, template]
  );

  function addGuestNames(names) {
    const cleaned = names.map((n) => n.trim()).filter(Boolean);
    if (cleaned.length === 0) return;

    setGuests((prev) => {
      const existingLower = new Set(prev.map((g) => g.name.toLowerCase()));
      const additions = cleaned
        .filter((name) => !existingLower.has(name.toLowerCase()))
        .map((name) => ({
          id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
          name,
          sent: false,
        }));
      return [...additions, ...prev];
    });
  }

  function handleAddSingle(e) {
    e.preventDefault();
    if (!singleName.trim()) return;
    addGuestNames([singleName]);
    setSingleName('');
  }

  function handleAddBulk() {
    if (!bulkInput.trim()) return;
    addGuestNames(bulkInput.split(/\r?\n/));
    setBulkInput('');
  }

  async function handleCopy(text, key) {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(key);
      setTimeout(() => setCopiedId((curr) => (curr === key ? null : curr)), 1800);
    } catch {
      // Fallback ignored if clipboard is blocked
    }
  }

  function handleSendWhatsApp(guest) {
    setGuests((prev) => prev.map((g) => (g.id === guest.id ? { ...g, sent: true } : g)));
    const waUrl = `https://wa.me/?text=${encodeURIComponent(guest.message)}`;
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  }

  function handleToggleSent(id) {
    setGuests((prev) => prev.map((g) => (g.id === id ? { ...g, sent: !g.sent } : g)));
  }

  function handleDeleteGuest(id) {
    setGuests((prev) => prev.filter((g) => g.id !== id));
  }

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#2A211B] px-4 py-8 sm:px-8">
      <div className="mx-auto max-w-4xl space-y-6">
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-[#B8924A]/30 pb-5">
          <div>
            <p className="text-[11px] uppercase tracking-[0.25em] text-[#6B4226] font-medium">
              Generator Link Undangan
            </p>
            <h1 className="mt-1 font-serif text-3xl sm:text-4xl font-semibold text-[#2A211B]">
              {weddingConfig.coupleShortName}
            </h1>
          </div>

          <a
            href="/"
            className="inline-flex items-center gap-2 rounded-full border border-[#B8924A]/45 bg-[#F3ECE1] px-4 py-2 text-xs font-medium text-[#2A211B] transition hover:bg-[#E8DEC8]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Lihat Undangan</span>
          </a>
        </header>

        {/* Base URL & Add Guest Form */}
        <section className="grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-[#B8924A]/30 bg-white/80 p-5 shadow-sm space-y-4">
            <div>
              <label
                htmlFor="base-url"
                className="block text-xs font-semibold uppercase tracking-wider text-[#6B4226]"
              >
                Domain / URL Undangan
              </label>
              <input
                id="base-url"
                type="url"
                value={baseUrl}
                onChange={(e) => setBaseUrl(e.target.value)}
                placeholder="https://undanganproject-ci95.vercel.app"
                className="mt-1.5 w-full rounded-xl border border-[#B8924A]/35 bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#2A211B] focus:border-[#B8924A] focus:outline-none"
              />
            </div>

            <form onSubmit={handleAddSingle} className="space-y-2">
              <label
                htmlFor="single-guest"
                className="block text-xs font-semibold uppercase tracking-wider text-[#6B4226]"
              >
                Tambah Satu Tamu
              </label>
              <div className="flex gap-2">
                <input
                  id="single-guest"
                  type="text"
                  value={singleName}
                  onChange={(e) => setSingleName(e.target.value)}
                  placeholder="Contoh: Bapak Hendra Suryadi & Keluarga"
                  className="flex-1 rounded-xl border border-[#B8924A]/35 bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#2A211B] focus:border-[#B8924A] focus:outline-none"
                />
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#2A211B] px-4 py-2.5 text-sm font-medium text-[#FAF7F2] transition hover:bg-[#6B4226] cursor-pointer"
                >
                  <Plus className="h-4 w-4" />
                  <span>Tambah</span>
                </button>
              </div>
            </form>

            <div className="space-y-2">
              <label
                htmlFor="bulk-guests"
                className="block text-xs font-semibold uppercase tracking-wider text-[#6B4226]"
              >
                Tambah Banyak Tamu Sekaligus (1 nama per baris)
              </label>
              <textarea
                id="bulk-guests"
                rows={4}
                value={bulkInput}
                onChange={(e) => setBulkInput(e.target.value)}
                placeholder={'Bapak Hendra Suryadi\nIbu Siti Aminah & Keluarga\nRaka Pratama'}
                className="w-full rounded-xl border border-[#B8924A]/35 bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#2A211B] focus:border-[#B8924A] focus:outline-none"
              />
              <button
                type="button"
                onClick={handleAddBulk}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#B8924A]/45 bg-[#F3ECE1] px-4 py-2 text-xs font-semibold text-[#2A211B] transition hover:bg-[#E8DEC8] cursor-pointer"
              >
                <Users className="h-3.5 w-3.5" />
                <span>Tambahkan Semua Baris</span>
              </button>
            </div>
          </div>

          {/* WhatsApp Message Template */}
          <div className="rounded-2xl border border-[#B8924A]/30 bg-white/80 p-5 shadow-sm flex flex-col">
            <div className="flex items-center justify-between gap-2">
              <label
                htmlFor="wa-template"
                className="text-xs font-semibold uppercase tracking-wider text-[#6B4226]"
              >
                Template Pesan WhatsApp
              </label>
              <button
                type="button"
                onClick={() => setTemplate(DEFAULT_TEMPLATE)}
                className="inline-flex items-center gap-1 text-xs text-[#6B4226] hover:underline cursor-pointer"
              >
                <RotateCcw className="h-3 w-3" />
                <span>Reset</span>
              </button>
            </div>
            <p className="mt-1 text-[11px] text-[#5C4D42]">
              Gunakan <code className="rounded bg-[#F3ECE1] px-1">{'{nama}'}</code> dan{' '}
              <code className="rounded bg-[#F3ECE1] px-1">{'{link}'}</code> sebagai placeholder otomatis.
            </p>
            <textarea
              id="wa-template"
              rows={11}
              value={template}
              onChange={(e) => setTemplate(e.target.value)}
              className="mt-2 flex-1 w-full rounded-xl border border-[#B8924A]/35 bg-[#FAF7F2] px-3.5 py-2.5 text-xs leading-relaxed text-[#2A211B] focus:border-[#B8924A] focus:outline-none"
            />
          </div>
        </section>

        {/* Generated Guest Links List */}
        <section className="rounded-2xl border border-[#B8924A]/30 bg-white/80 p-5 shadow-sm space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-serif text-2xl font-semibold text-[#2A211B]">
              Daftar Link Tamu ({guestEntries.length})
            </h2>
            {guestEntries.length > 0 && (
              <button
                type="button"
                onClick={() => setGuests([])}
                className="inline-flex items-center gap-1.5 rounded-lg border border-red-200 bg-red-50 px-3 py-1.5 text-xs font-medium text-red-700 hover:bg-red-100 cursor-pointer"
              >
                <Trash2 className="h-3.5 w-3.5" />
                <span>Bersihkan Daftar</span>
              </button>
            )}
          </div>

          {guestEntries.length === 0 ? (
            <p className="rounded-xl border border-dashed border-[#B8924A]/35 bg-[#FAF7F2] px-4 py-8 text-center text-sm text-[#5C4D42]">
              Belum ada nama tamu. Tambahkan nama tamu di atas untuk membuat link undangan personal.
            </p>
          ) : (
            <ul className="divide-y divide-[#B8924A]/20">
              {guestEntries.map((guest) => (
                <li key={guest.id} className="py-4 first:pt-1 last:pb-1 space-y-2.5">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-serif text-xl font-semibold text-[#2A211B]">
                          {guest.name}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleToggleSent(guest.id)}
                          className={`rounded-full border px-2.5 py-0.5 text-[11px] font-medium cursor-pointer ${
                            guest.sent
                              ? 'border-[#1F3A32]/25 bg-[#1F3A32]/10 text-[#1F3A32]'
                              : 'border-[#B8924A]/35 bg-[#F3ECE1] text-[#6B4226]'
                          }`}
                        >
                          {guest.sent ? 'Sudah Dikirim' : 'Belum Dikirim'}
                        </button>
                      </div>
                      <p className="mt-1 truncate text-xs text-[#5C4D42]">{guest.link}</p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleCopy(guest.link, `link-${guest.id}`)}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[#B8924A]/40 bg-[#FAF7F2] px-3 py-1.5 text-xs font-medium text-[#2A211B] hover:bg-[#F3ECE1] cursor-pointer"
                      >
                        {copiedId === `link-${guest.id}` ? (
                          <Check className="h-3.5 w-3.5 text-[#1F3A32]" />
                        ) : (
                          <Copy className="h-3.5 w-3.5" />
                        )}
                        <span>{copiedId === `link-${guest.id}` ? 'Tersalin' : 'Salin Link'}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => handleCopy(guest.message, `msg-${guest.id}`)}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[#B8924A]/40 bg-[#FAF7F2] px-3 py-1.5 text-xs font-medium text-[#2A211B] hover:bg-[#F3ECE1] cursor-pointer"
                      >
                        {copiedId === `msg-${guest.id}` ? (
                          <Check className="h-3.5 w-3.5 text-[#1F3A32]" />
                        ) : (
                          <Copy className="h-3.5 w-3.5" />
                        )}
                        <span>{copiedId === `msg-${guest.id}` ? 'Tersalin' : 'Salin Pesan'}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => handleSendWhatsApp(guest)}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[#1F3A32] px-3 py-1.5 text-xs font-medium text-[#FAF7F2] hover:bg-[#162b25] cursor-pointer"
                      >
                        <MessageCircle className="h-3.5 w-3.5" />
                        <span>Kirim WA</span>
                      </button>

                      <a
                        href={guest.link}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`Buka undangan untuk ${guest.name}`}
                        className="inline-flex items-center justify-center rounded-lg border border-[#B8924A]/40 bg-[#FAF7F2] p-1.5 text-[#5C4D42] hover:bg-[#F3ECE1]"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>

                      <button
                        type="button"
                        onClick={() => handleDeleteGuest(guest.id)}
                        aria-label={`Hapus ${guest.name}`}
                        className="inline-flex items-center justify-center rounded-lg border border-red-200 bg-red-50 p-1.5 text-red-700 hover:bg-red-100 cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
