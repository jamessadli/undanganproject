import { useState } from 'react';
import { Check, Copy, Gift, MapPin } from 'lucide-react';
import { PhotoBackdrop, SectionDivider } from './JavaneseOrnaments';

export function GiftSection({ config }) {
  const [copiedId, setCopiedId] = useState(null);
  const [isOpen, setIsOpen] = useState(true);

  async function handleCopy(accountId, accountNumber) {
    try {
      await navigator.clipboard.writeText(accountNumber);
      setCopiedId(accountId);
      setTimeout(() => setCopiedId(null), 2200);
    } catch {
      // Fallback jika clipboard API dibatasi browser
      const input = document.createElement('input');
      input.value = accountNumber;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      setCopiedId(accountId);
      setTimeout(() => setCopiedId(null), 2200);
    }
  }

  return (
    <section
      id="tanda-kasih"
      className="relative overflow-hidden px-5 py-14 sm:px-10 sm:py-16 bg-batik-truntum border-t border-[#B8924A]/30"
    >
      <PhotoBackdrop config={config.sectionBackgrounds?.gift} />
      <div className="relative z-10 mx-auto max-w-2xl text-center">
        <SectionDivider label="Tanda Kasih" />

        <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#2A211B]">
          Amplop Digital
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-[#5C4D42] max-w-lg mx-auto">
          {config.gifts.description}
        </p>

        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#B8924A]/50 bg-[#FAF7F2] px-6 py-2.5 text-xs font-medium uppercase tracking-wider text-[#6B4226] transition hover:bg-[#E8DEC8]/40 cursor-pointer"
        >
          <Gift className="w-4 h-4 text-[#B8924A]" />
          <span>{isOpen ? 'Sembunyikan Rekening' : 'Kirim Tanda Kasih'}</span>
        </button>

        {isOpen && (
          <div className="mt-7 grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
            {config.gifts.accounts.map((account) => {
              const isCopied = copiedId === account.id;
              return (
                <div
                  key={account.id}
                  className="flex flex-col justify-between rounded-3xl border border-[#B8924A]/35 bg-[#FAF7F2] p-6 shadow-[0_12px_32px_-16px_rgba(42,33,27,0.12)]"
                >
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#B8924A]">
                      {account.bankName}
                    </p>
                    <p className="mt-3 font-serif text-2xl font-semibold tracking-wide text-[#2A211B] tabular-nums">
                      {account.accountNumber}
                    </p>
                    <p className="mt-1 text-xs text-[#5C4D42]">
                      a.n. <span className="font-medium text-[#2A211B]">{account.accountHolder}</span>
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleCopy(account.id, account.accountNumber)}
                    className={`mt-5 inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-full px-4 py-2 text-xs font-medium transition cursor-pointer ${
                      isCopied
                        ? 'bg-[#1F3A32] text-[#FAF7F2]'
                        : 'bg-[#2A211B] text-[#FAF7F2] hover:bg-[#6B4226]'
                    }`}
                  >
                    {isCopied ? (
                      <>
                        <Check className="w-4 h-4" />
                        <span>Nomor Disalin!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4 text-[#E8DEC8]" />
                        <span>Salin Nomor Rekening</span>
                      </>
                    )}
                  </button>
                </div>
              );
            })}

            {config.gifts.physicalAddress && (
              <div className="md:col-span-2 rounded-2xl border border-[#B8924A]/25 bg-[#FAF7F2]/80 px-5 py-4 text-center">
                <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#6B4226]">
                  <MapPin className="w-3.5 h-3.5 text-[#B8924A]" />
                  <span>Kirim Kado Fisik</span>
                </p>
                <p className="mt-1.5 text-xs sm:text-sm text-[#5C4D42]">
                  Penerima: <strong className="text-[#2A211B]">{config.gifts.physicalAddress.recipient}</strong> &bull; {config.gifts.physicalAddress.address}
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
