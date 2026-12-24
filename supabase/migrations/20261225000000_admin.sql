
-- Jalankan setelah tabel profiles ada. Aman dijalankan berulang.
create table if not exists public.laporan(id text primary key, kategori text not null, lokasi text not null, deskripsi text not null check (char_length(deskripsi)<=2000), status text not null default 'Diterima', dibuat timestamptz not null default now());
create table if not exists public.pengajuan(id text primary key, layanan text not null, nama text not null, blok text not null, keperluan text not null check (char_length(keperluan)<=1000), status text not null default 'Diterima', dibuat timestamptz not null default now());
create table if not exists public.pengumuman(id bigint generated always as identity primary key, judul text not null, tanggal date not null default current_date, kategori text not null, isi text not null);
create table if not exists public.transaksi(id bigint generated always as identity primary key, tanggal date not null, uraian text not null, jenis text not null check (jenis in ('masuk','keluar')), jumlah bigint not null check (jumlah>0));
create table if not exists public.pengaturan(kunci text primary key, nilai text);
create table if not exists public.admins(id uuid primary key references auth.users on delete cascade);
alter table public.laporan add column if not exists foto text;

create or replace function public.is_admin() returns boolean
language sql security definer stable set search_path = ''
as $$ select exists(select 1 from public.admins where id = auth.uid()) $$;
grant execute on function public.is_admin() to anon, authenticated;

alter table public.admins enable row level security;
revoke all on public.admins from anon, authenticated;

do $$
declare t text;
begin
  foreach t in array array['laporan','pengajuan','pengumuman','transaksi','pengaturan','profiles'] loop
    execute format('alter table public.%I enable row level security', t);
    execute format('drop policy if exists "admin penuh" on public.%I', t);
    execute format('create policy "admin penuh" on public.%I for all to authenticated using (public.is_admin()) with check (public.is_admin())', t);
  end loop;
  foreach t in array array['pengumuman','transaksi','pengaturan'] loop
    execute format('drop policy if exists "semua boleh baca" on public.%I', t);
    execute format('create policy "semua boleh baca" on public.%I for select to anon, authenticated using (true)', t);
    execute format('grant select on public.%I to anon, authenticated', t);
    execute format('grant insert, update, delete on public.%I to authenticated', t);
  end loop;
end $$;

grant select, delete on public.laporan, public.pengajuan to authenticated;
grant update (status) on public.laporan, public.pengajuan, public.profiles to authenticated;
grant select on public.profiles to authenticated;

-- kiriman dari website
grant insert (id, kategori, lokasi, deskripsi, foto) on public.laporan to anon;
grant insert (id, layanan, nama, blok, keperluan) on public.pengajuan to anon;
drop policy if exists "warga kirim laporan" on public.laporan;
create policy "warga kirim laporan" on public.laporan for insert to anon with check (status = 'Diterima');
drop policy if exists "warga kirim pengajuan" on public.pengajuan;
create policy "warga kirim pengajuan" on public.pengajuan for insert to anon with check (status = 'Diterima');

insert into storage.buckets (id,name,public,file_size_limit,allowed_mime_types)
values ('foto-laporan','foto-laporan',false,2097152,array['image/jpeg']) on conflict (id) do nothing;
drop policy if exists "kirim foto laporan" on storage.objects;
create policy "kirim foto laporan" on storage.objects for insert to anon, authenticated with check (bucket_id='foto-laporan');
drop policy if exists "admin lihat foto" on storage.objects;
create policy "admin lihat foto" on storage.objects for select to authenticated using (bucket_id='foto-laporan' and public.is_admin());
