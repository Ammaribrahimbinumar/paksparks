-- Run AFTER creating the first administrator in Supabase Authentication.
-- Replace the UUID below with that user's auth.users.id, then run in SQL Editor.
-- Do not expose the service-role key or grant admin membership from the public website.
insert into public.admin_members(user_id, role)
values ('b582ebfa-b52a-4269-afc3-679c0b4f2de0'::uuid, 'admin')
on conflict (user_id) do update set role = excluded.role;

-- Optional: permit authenticated admins to manage their own staff roster.
-- The existing admin_members RLS policy only permits admins to read this table.
-- Add staff only through the Supabase SQL editor or a trusted server-side function.
