# SMART WARGA
Digital Community & Neighborhood Platform. Lebih Dekat, Lebih Terhubung, Lebih Peduli.

## Fitur
Beranda, profil, pengumuman (cari dan filter), pengajuan layanan, pengaduan bertiket, kalender, keuangan, galeri lightbox, kontak dan peta.

## Struktur
`index.html`, `pages/` (halaman), `css/`, `js/` (logika per fitur), `assets/images/`.

## Mengedit data
Kontak dan alamat: `js/storage.js`. Pengumuman, agenda, transaksi: file JS terkait.

## Deploy ke GitHub Pages
1. Buat repository, lalu unggah **isi** folder `smart-warga` (index.html di akar).
2. Settings > Pages > Deploy from a branch > `main`, `/ (root)`.
Semua path relatif, jadi aman di URL subpath.

## Keterbatasan dan keamanan
- LocalStorage hanya ada di satu browser, tidak aman, dan bukan database bersama. Riwayat tiket tidak pindah antarperangkat.
- Login membatasi tampilan halaman layanan dan pengaduan; data pengajuan/laporan tetap di browser. Jangan masukkan NIK atau data sensitif. Data di file JS terbaca publik.
- Nomor WhatsApp pengurus tampil publik; gunakan nomor layanan.

## Supabase
Jalankan di dalam folder ini:
```
supabase login
supabase init
supabase link --project-ref ynmrurxfufopupmkjozb
supabase db push
```
Atau tempel isi `supabase/migrations/20261223000000_init.sql` di SQL Editor (pilih salah satu).
Pengurus membaca laporan, mengubah status, dan menambah pengumuman lewat Table Editor.
Pengiriman terbuka untuk umum, jadi bisa disalahgunakan (spam). Jangan commit password database.
