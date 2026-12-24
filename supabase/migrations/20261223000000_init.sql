create table public.laporan(
  id text primary key check (char_length(id) <= 20),
  kategori text not null check (char_length(kategori) <= 50),
  lokasi text not null check (char_length(lokasi) <= 200),
  deskripsi text not null check (char_length(deskripsi) between 10 and 2000),
  status text not null default 'Diterima',
  dibuat timestamptz not null default now()
);
create table public.pengajuan(
  id text primary key check (char_length(id) <= 20),
  layanan text not null check (char_length(layanan) <= 80),
  nama text not null check (char_length(nama) <= 100),
  blok text not null check (char_length(blok) <= 50),
  keperluan text not null check (char_length(keperluan) <= 1000),
  status text not null default 'Diterima',
  dibuat timestamptz not null default now()
);
create table public.pengumuman(
  id bigint generated always as identity primary key,
  judul text not null,
  tanggal date not null default current_date,
  kategori text not null,
  isi text not null
);

alter table public.laporan enable row level security;
alter table public.pengajuan enable row level security;
alter table public.pengumuman enable row level security;

revoke all on public.laporan, public.pengajuan, public.pengumuman from anon, authenticated;
grant insert (id, kategori, lokasi, deskripsi) on public.laporan to anon;
grant insert (id, layanan, nama, blok, keperluan) on public.pengajuan to anon;
grant select on public.pengumuman to anon;

create policy "warga kirim laporan" on public.laporan for insert to anon with check (true);
create policy "warga kirim pengajuan" on public.pengajuan for insert to anon with check (true);
create policy "baca pengumuman" on public.pengumuman for select to anon using (true);

create function public.cek_status(tiket text) returns text
language sql security definer set search_path = '' stable
as $$ select status from public.laporan where id = tiket $$;
revoke all on function public.cek_status(text) from public;
grant execute on function public.cek_status(text) to anon;
