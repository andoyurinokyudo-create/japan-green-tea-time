-- Close direct public application inserts.
-- The application form is intentionally disabled until the legal/privacy gate is complete.
-- When enabled later, the server action uses the server-only service_role key.
drop policy if exists "Public may submit pilot applications" on public.jgt_pilot_applications;
revoke insert on public.jgt_pilot_applications from anon, authenticated;
grant insert on public.jgt_pilot_applications to service_role;
