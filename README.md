# wisata-kolut
# Pesona Kolaka Utara

Website wisata statis berbahasa Indonesia. Dibuat dengan HTML, CSS, dan JavaScript tanpa dependency.

## Jalankan lokal

Butuh Node.js. Dari folder proyek, jalankan:

```powershell
node serve.mjs
```

Buka <http://localhost:8000>. Tekan `Ctrl+C` untuk menghentikan server.

## Struktur

- `index.html` — konten dan struktur halaman.
- `styles.css` — tampilan responsif.
- `app.js` — filter, pencarian, modal, galeri, dan tautan WhatsApp.
- `data/destinations.json` — data destinasi.
- `serve.mjs` — server lokal tanpa paket tambahan.

## Sebelum publikasi

Ganti `WHATSAPP_NUMBER` di `app.js` dengan nomor WhatsApp aktif dalam format internasional tanpa tanda `+`. Periksa harga, jam kunjungan, lokasi, serta ulasan contoh di `data/destinations.json` dan `index.html`.

## GitHub Pages

Setelah file diunggah ke repository, buka **Settings → Pages**, pilih **Deploy from a branch**, lalu pilih branch `main` dan folder `/ (root)`. Halaman dan data JSON dimuat langsung sebagai situs statis.
