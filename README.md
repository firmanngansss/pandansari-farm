# Pandansari Farm

React + Vite + TypeScript, CSS Modules, GSAP ScrollTrigger, Lenis. Tanpa backend.

```bash
npm install
npm run dev      # pengembangan
npm run build    # hasil di dist/
```

- Teks, tautan, dan foto: `src/content/site.ts`
- Ukuran per breakpoint: edit `scripts/make-tokens.py`, lalu `python3 scripts/make-tokens.py`
- Animasi: `src/animations/`, dibaca lewat atribut `data-*`

Foto dimuat langsung dari Unsplash (perlu internet) dan hanya sementara.
Sebelum rilis: ganti foto, isi `externalLinks` dan data produk, pasang film hero.

## Data yang masih perlu dikonfirmasi owner

Ubah semuanya di `src/content/site.ts`.

- `products`: nama, varian, proses, ukuran, harga, foto kemasan asli.
- `testimonials`: ulasan pelanggan asli beserta izin tayang (saat ini placeholder).
- `faqs`: isi bagian `pending`.
- `externalLinks`: Instagram, Shopee, WhatsApp, kontak.
- `location`: titik saat ini adalah titik referensi desa, bukan lokasi kebun.
