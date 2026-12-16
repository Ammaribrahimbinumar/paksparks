-- PakSpark public catalogue image storage.
-- Run once in Supabase SQL Editor after the main schema is installed.
insert into storage.buckets (id,name,public,file_size_limit,allowed_mime_types)
values ('catalog-images','catalog-images',true,8388608,array['image/jpeg','image/png','image/webp','image/avif'])
on conflict (id) do update set public=true,file_size_limit=8388608,allowed_mime_types=array['image/jpeg','image/png','image/webp','image/avif'];

drop policy if exists "Public can view catalogue images" on storage.objects;
create policy "Public can view catalogue images" on storage.objects
for select to anon, authenticated
using (bucket_id='catalog-images');

drop policy if exists "Admins upload catalogue images" on storage.objects;
create policy "Admins upload catalogue images" on storage.objects
for insert to authenticated
with check (bucket_id='catalog-images' and public.is_admin());

drop policy if exists "Admins update catalogue images" on storage.objects;
create policy "Admins update catalogue images" on storage.objects
for update to authenticated
using (bucket_id='catalog-images' and public.is_admin())
with check (bucket_id='catalog-images' and public.is_admin());

drop policy if exists "Admins delete catalogue images" on storage.objects;
create policy "Admins delete catalogue images" on storage.objects
for delete to authenticated
using (bucket_id='catalog-images' and public.is_admin());
