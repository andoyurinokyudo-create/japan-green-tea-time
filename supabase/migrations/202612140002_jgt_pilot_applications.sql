-- JGT Founding Students pilot application intake.
-- Additive only. Do not apply to production until privacy/contact details and access policies are reviewed.
create table if not exists public.jgt_pilot_applications (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 2 and 100),
  email text not null check (char_length(email) between 3 and 254),
  level text not null check (level in ('beginner','intermediate','advanced','unsure')),
  interest text not null check (char_length(interest) between 10 and 1200),
  privacy_acknowledged_at timestamptz not null,
  updates_opt_in boolean not null default false,
  status text not null default 'applied' check (status in ('applied','wave_1','wave_2','wave_3','invited','accepted','declined','withdrawn')),
  created_at timestamptz not null default now(),
  reviewed_at timestamptz,
  unique(email)
);
alter table public.jgt_pilot_applications enable row level security;
revoke all on public.jgt_pilot_applications from anon, authenticated;
grant insert (name,email,level,interest,privacy_acknowledged_at,updates_opt_in)
  on public.jgt_pilot_applications to anon, authenticated;
drop policy if exists "Public may submit pilot applications" on public.jgt_pilot_applications;
create policy "Public may submit pilot applications"
  on public.jgt_pilot_applications for insert
  to anon, authenticated
  with check (
    char_length(name) between 2 and 100
    and char_length(email) between 3 and 254
    and level in ('beginner','intermediate','advanced','unsure')
    and char_length(interest) between 10 and 1200
    and privacy_acknowledged_at is not null
  );
-- No public SELECT, UPDATE, or DELETE policy: applications remain private.
-- JGT administrators must review/manage applications through a trusted admin environment.


-- Restricted administrator review. Assign role only through trusted Supabase Auth app_metadata.
grant select, update on public.jgt_pilot_applications to authenticated;
drop policy if exists "JGT administrators review applications" on public.jgt_pilot_applications;
create policy "JGT administrators review applications"
  on public.jgt_pilot_applications for select to authenticated
  using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'jgt_admin');
drop policy if exists "JGT administrators update applications" on public.jgt_pilot_applications;
create policy "JGT administrators update applications"
  on public.jgt_pilot_applications for update to authenticated
  using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'jgt_admin')
  with check ((auth.jwt() -> 'app_metadata' ->> 'role') = 'jgt_admin');


grant delete on public.jgt_pilot_applications to authenticated;
drop policy if exists "JGT administrators delete applications" on public.jgt_pilot_applications;
create policy "JGT administrators delete applications"
  on public.jgt_pilot_applications for delete to authenticated
  using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'jgt_admin');
