# Our Little Universe ♡

Starter website hadiah romantis dengan React + Tailwind CSS + Vite.

## Menjalankan di laptop

1. Install Node.js versi LTS dari https://nodejs.org
2. Extract ZIP ini.
3. Buka folder project di VS Code.
4. Jalankan terminal:

```bash
npm install
npm run dev
```

5. Buka alamat lokal yang muncul (biasanya http://localhost:5173).

## Personalisasi konten

Edit `src/content.js`:
- `herName` dan `yourName`
- `anniversary` dengan format `YYYY-MM-DD`
- `intro` dan `letter`
- `memories`, `gallery`, dan `quiz`

## Menambahkan foto

Masukkan foto kalian ke `public/photos/` dengan nama file berikut:

- `cover.jpg`
- `memory-1.jpg`, `memory-2.jpg`, `memory-3.jpg`
- `photo-1.jpg` sampai `photo-6.jpg`

Kalau nama file berbeda, ubah path `photo` atau `src` di `src/content.js`.
Foto akan otomatis menggantikan placeholder.

## Menambahkan lagu

Taruh file audio yang memang boleh kamu gunakan di `public/music/` dan beri nama `our-song.mp3`.
Tombol **our song** di navbar akan memutar atau menghentikan lagu setelah pengunjung menekannya. Browser biasanya memblokir autoplay sebelum ada interaksi pengguna.

## Build untuk dipublikasikan

```bash
npm run build
```

Folder `dist/` adalah hasil build. Bisa dipublikasikan melalui Vercel atau Netlify.
