# Website Undangan Pernikahan Online (Minimalis Modern × Adat Jawa)

Dibangun menggunakan **React JS + Vite + Tailwind CSS + Framer Motion + Supabase**, responsif di layar HP (1 kolom *mobile-first* dengan dock navigasi jempol) maupun layar komputer (*Split-Screen* dengan panel kiri tetap/*sticky*).

---

## 1. Menjalankan Proyek Secara Lokal

```bash
npm install
npm run dev
```

Lalu buka alamat lokal yang muncul (biasanya `http://localhost:5173`).

### Menguji Personalisasi Nama Tamu (`?to=...`)
Tambahkan parameter `?to=Nama+Tamu` pada URL browser:
- `http://localhost:5173/?to=Bapak+Hendra+Suryadi`
- `http://localhost:5173/?to=Ibu+Siti+%26+Keluarga`

---

## 2. Mengubah Data Mempelai, Foto, Rekening & Lagu

1. **Teks, Jadwal, Maps, Rekening:** Edit file `src/data/weddingConfig.js`.
2. **Foto Pre-Wedding:** Simpan foto asli Anda (`.jpg`, `.webp`, atau `.png` terkompresi) ke dalam folder `public/images/`, lalu perbarui path di `src/data/weddingConfig.js` (serta `og:image` di `index.html`).
3. **Musik Latar:** Simpan file lagu instrumental Anda (`.mp3`) ke `public/audio/`, lalu ubah `audio.src` di `src/data/weddingConfig.js`.

---

## 3. Menghubungkan RSVP & Ucapan ke Supabase

Tanpa konfigurasi Supabase, form RSVP otomatis berjalan dalam **Mode Simulasi Lokal** (`localStorage`). Agar data ucapan tersimpan nyata secara online:

1. Buat proyek gratis di [Supabase](https://supabase.com).
2. Buka menu **SQL Editor** di dashboard Supabase, salin seluruh isi file `supabase/schema.sql`, lalu klik **Run**.
3. Buka **Project Settings → API**, salin **Project URL** dan **anon public key**.
4. Salin `.env.example` menjadi `.env`, lalu isi kredensial Anda:
   ```env
   VITE_SUPABASE_URL=https://xxxxx.supabase.co
   VITE_SUPABASE_ANON_KEY=eyJhbGciOi...
   ```
5. Restart server lokal (`npm run dev`). Badge simulasi lokal akan hilang otomatis dan RSVP langsung tersimpan ke Supabase.

---

## 4. Publikasi Gratis (Deploy ke Vercel / Netlify)

1. Push proyek ini ke GitHub (pastikan `.env` tidak ikut ter-upload).
2. Hubungkan repositori ke **Vercel** atau **Netlify** (Build Command: `npm run build`, Output Directory: `dist`).
3. Masukkan `VITE_SUPABASE_URL` dan `VITE_SUPABASE_ANON_KEY` di menu **Environment Variables** pada dashboard Vercel/Netlify, lalu klik **Deploy**.
