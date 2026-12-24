create table public.profiles (
  id uuid primary key references auth.users on delete cascade,
  nama text not null,
  blok text not null,
  status text not null default 'menunggu' check (status in ('menunggu','disetujui','ditolak')),
  dibuat timestamptz not null default now()
);

alter table public.profiles enable row level security;
revoke all on public.profiles from anon, authenticated;
grant select on public.profiles to authenticated;

create policy "warga melihat profil sendiri" on public.profiles
  for select to authenticated using ((select auth.uid()) = id);

create function public.buat_profil() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  insert into public.profiles (id, nama, blok)
  values (new.id,
          coalesce(new.raw_user_meta_data->>'nama', '-'),
          coalesce(new.raw_user_meta_data->>'blok', '-'));
  return new;
end;
$$;

create trigger setelah_daftar after insert on auth.users
  for each row execute function public.buat_profil();
