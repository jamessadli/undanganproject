/**
 * Konfigurasi Utama Undangan Pernikahan
 * ------------------------------------------------------------------
 * Ubah data di file ini untuk mengganti nama mempelai, jadwal acara,
 * foto, rekening amplop digital, serta lagu latar tanpa perlu
 * mengubah kode komponen tampilan.
 */
export const weddingConfig = {
  // Identitas singkat & inisial monogram
  coupleShortName: "Sabil & James",
  monogram: {
    brideInitial: "S",
    groomInitial: "A",
  },

  // Tanggal & jam acara utama untuk Countdown Timer (Format ISO +07:00 WIB)
  eventDateISO: "2027-03-14T09:00:00+07:00",
  eventDateLabel: "Minggu, 14 Maret 2027",
  cityLabel: "Kebumen",

  // Salam pembuka & kutipan
  cover: {
    subtitle: "The Wedding Of",
    greetingPrefix: "Kepada Yth. Bapak/Ibu/Saudara/i",
    defaultGuestName: "Tamu Undangan",
    buttonText: "Buka Undangan",
    heroImage: "/images/prewed3.jpeg",
  },

  openingQuote: {
    javaneseNote: "Mugi tansah pinaringan berkah lan karahayon",
    salutation: "Assalamu'alaikum Warahmatullahi Wabarakatuh",
    intro:
      "Dengan memohon rahmat dan ridho Tuhan Yang Maha Esa, kami bermaksud mengundang Bapak/Ibu/Saudara/i untuk menghadiri acara pernikahan kami:",
    verse:
      "“Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan untukmu pasangan-pasangan dari jenismu sendiri, supaya kamu cenderung dan merasa tenteram kepadanya, dan dijadikan-Nya di antaramu rasa kasih dan sayang.”",
    verseSource: "Q.S. Ar-Rum: 21",
  },

  // Profil Kedua Mempelai
  bride: {
    shortName: "Sabil",
    fullName: "Adis Putri Sabililah",
    childOrder: "Putri Pertama dari",
    parents: "Bapak Suparmin & Ibu Subaeti",
    origin: "Kebumen, Jawa Tengah",
    instagram: "https://instagram.com",
    instagramHandle: "@Sabi",
    photo: "/images/sabilsendiri.jpeg",
    photoZoom: 1.15,
    photoOffsetY: "-9%",
    photoPosition: "50% 25%",
  },

  groom: {
    shortName: "James",
    fullName: "James Sadli, S.Pi.",
    childOrder: "Putra Pertama dari",
    parents: "Bapak Hendra sadli & Ibu Yuliani",
    origin: "DKI Jakarta",
    instagram: "https://instagram.com",
    instagramHandle: "@Jamessadli",
    photo: "/images/jamessendiri.jpeg",
    photoZoom: 1.6,
    photoOffsetX: "6%",
    photoOffsetY: "-15%",
    photoPosition: "50% 18%",
  },

  // Jadwal Acara & Tautan Peta/Kalender
  events: [
    {
      id: "akad",
      title: "Akad Nikah",
      subtitle: "Pemberkatan & Ijab Qobul",
      date: "Minggu, 14 Maret 2027",
      time: "08.00 – 10.00 WIB",
      venue: "Pendopo Agung Kedaton",
      address: "Jl. Kaliurang KM 9,5, Ngaglik, kebumen, DI Yogyakarta",
      mapsUrl: "https://maps.google.com/?q=-7.7167,110.3992",
      calendarStart: "20261220T080000",
      calendarEnd: "20261220T100000",
    },
    {
      id: "resepsi",
      title: "Resepsi Pernikahan",
      subtitle: "Ramah Tamah & Doa Restu",
      date: "Minggu, 14 Maret 2027",
      time: "11.00 – 14.00 WIB",
      venue: "Pendopo Agung Kedaton",
      address: "Jl. Kaliurang KM 9,5, Ngaglik, Sleman, DI Yogyakarta",
      mapsUrl: "https://maps.google.com/?q=-7.7167,110.3992",
      calendarStart: "20261220T110000",
      calendarEnd: "20261220T140000",
    },
  ],

  // Galeri Foto Pre-Wedding
  gallery: [
    {
      id: 1,
      src: "/images/prambanan.jpeg",
      alt: "Potret Sabil dan James dalam busana Jawa modern",
      caption: "Menuju Hari Bahagia",
      aspect: "2/3",
      fit: "cover",
      zoom: 1.5,
      offsetX: "0%",
      offsetY: "-4%",
      position: "50% 45%",
    },
    {
      id: 2,
      src: "/images/depanpendopo.jpeg",
      alt: "Sabil dan James berjalan di pendopo kayu jati",
      caption: "Langkah Bersama di Pendopo",
      aspect: "2/3",
      fit: "cover",
      zoom: 1.3,
      offsetX: "0%",
      offsetY: "0%",
      position: "50% 45%",
    },
    {
      id: 5,
      src: "/images/cincin.jpeg",
      alt: "Cincin pernikahan di atas kain batik sogan dan bunga melati",
      caption: "Ikatan Suci & Tradisi",
      mobileFull: true,
      fit: "cover",
      position: "50% 50%",
    },
  ],

  // Amplop Digital / Tanda Kasih
  gifts: {
    description:
      "Doa restu Anda merupakan karunia yang sangat berarti bagi kami. Namun jika Bapak/Ibu/Saudara/i hendak mengirimkan tanda kasih, dapat melalui rekening berikut:",
    accounts: [
      {
        id: "bca",
        bankName: "Bank BCA",
        accountNumber: "4140025785",
        accountHolder: "James Sadli",
      },
      {
        id: "blu",
        bankName: "BLU BCA Digital",
        accountNumber: "003889205247",
        accountHolder: "Adis Putri Sabililah",
      },
    ],
    physicalAddress: {
      recipient: "James & Sabil",
      address: "Jalan Kelapa Muda IX blok I no 6, kec Koja, Jakarta Utara",
    },
  },

  // Musik Latar (gamelan lembut / instrumental; taruh MP3 sendiri di public/audio/)
  audio: {
    src: "/audio/lagujawa1.mp3",
    title: "Gending Pengantin — Instrumental",
  },

  // Foto Latar Samar per Bagian (ganti dengan foto Anda di public/images/)
  // - opacity: 0.08 s.d. 0.25 (makin kecil makin samar agar teks tetap terbaca jelas)
  // - blurPx : tingkat kekaburan/blur dalam piksel (0 = tajam, 3-6 = samar lembut)
  // - Kosongkan image: "" jika hanya ingin menampilkan motif wallpaper batik saja
  sectionBackgrounds: {
    cover: { image: "/images/background1.jpeg", opacity: 0.5, blurPx: 2 },
    hero: { image: "/images/background1.jpeg", opacity: 0.25, blurPx: 2 },
    couple: { image: "/images/background1.jpeg", opacity: 1, blurPx: 2 },
    events: { image: "/images/background1.jpeg", opacity: 1, blurPx: 2 },
    gallery: { image: "/images/background1.jpeg", opacity: 0.25, blurPx: 2 },
    rsvp: { image: "/images/background1.jpeg", opacity: 0.25, blurPx: 2 },
    gift: { image: "/images/background1.jpeg", opacity: 0.25, blurPx: 2 },
    closing: { image: "/images/background1.jpeg", opacity: 0.25, blurPx: 2 },
  },

  // Penutup
  closing: {
    thanks:
      "Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir untuk memberikan doa restu.",
    salutation: "Wassalamu'alaikum Warahmatullahi Wabarakatuh",
    families: "Keluarga Besar Bapak Suparmin & Bapak Hendra Sadli",
  },
};
