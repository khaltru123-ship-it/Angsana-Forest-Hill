# Memasang login warga

1. Supabase Dashboard > SQL Editor > tempel isi `supabase/migrations/20261224000000_profiles.sql` > Run (cukup sekali).
2. Authentication > URL Configuration: isi Site URL dengan alamat website, dan tambahkan `https://ALAMAT-ANDA/pages/login.html` ke Redirect URLs.
3. Email: pengirim bawaan Supabase hanya untuk anggota tim proyek. Untuk uji coba, matikan "Confirm email" di pengaturan provider Email. Untuk dipakai warga, pasang custom SMTP lalu nyalakan lagi.
4. Daftar lewat `pages/daftar.html`.
5. Setujui warga: Table Editor > profiles > ubah `status` menjadi `disetujui`.

Alternatif langkah 1 dengan CLI (di folder proyek): `supabase login`, `supabase init`, `supabase link --project-ref ynmrurxfufopupmkjozb`, `supabase db push`.
