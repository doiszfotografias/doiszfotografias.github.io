create table public.selection_albums (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users (id) on delete cascade,
  title text not null check (char_length(title) between 1 and 160),
  access_code text not null unique,
  included_photos integer not null check (included_photos >= 0),
  extra_photo_price_cents integer not null check (extra_photo_price_cents >= 0),
  is_published boolean not null default false,
  created_at timestamptz not null default now()
);

create table public.selection_photos (
  id uuid primary key default gen_random_uuid(),
  album_id uuid not null references public.selection_albums (id) on delete cascade,
  object_path text not null unique,
  display_order integer not null default 0,
  created_at timestamptz not null default now()
);

create table public.selection_responses (
  album_id uuid primary key references public.selection_albums (id) on delete cascade,
  customer_name text not null default '',
  selected_photo_ids uuid[] not null default '{}',
  photo_comments jsonb not null default '{}'::jsonb,
  final_comment text not null default '',
  extra_photos integer not null default 0 check (extra_photos >= 0),
  extra_price_per_photo_cents integer not null default 0 check (extra_price_per_photo_cents >= 0),
  extra_total_cents bigint not null default 0 check (extra_total_cents >= 0),
  submitted_at timestamptz not null default now()
);

grant select, insert, update, delete on public.selection_albums to authenticated;
grant select, insert, update, delete on public.selection_photos to authenticated;
grant select on public.selection_responses to authenticated;
grant all on public.selection_albums, public.selection_photos, public.selection_responses to service_role;

alter table public.selection_albums enable row level security;
alter table public.selection_photos enable row level security;
alter table public.selection_responses enable row level security;

create policy "Album owners can manage their albums"
  on public.selection_albums
  for all
  to authenticated
  using (owner_id = (select auth.uid()))
  with check (owner_id = (select auth.uid()));

create policy "Album owners can manage their photos"
  on public.selection_photos
  for all
  to authenticated
  using (
    exists (
      select 1
      from public.selection_albums
      where selection_albums.id = selection_photos.album_id
        and selection_albums.owner_id = (select auth.uid())
    )
  )
  with check (
    exists (
      select 1
      from public.selection_albums
      where selection_albums.id = selection_photos.album_id
        and selection_albums.owner_id = (select auth.uid())
    )
  );

create policy "Album owners can read their responses"
  on public.selection_responses
  for select
  to authenticated
  using (
    exists (
      select 1
      from public.selection_albums
      where selection_albums.id = selection_responses.album_id
        and selection_albums.owner_id = (select auth.uid())
    )
  );

insert into storage.buckets (id, name, public)
values ('selection-photos', 'selection-photos', false)
on conflict (id) do update set public = false;

create policy "Album owners can read their private photos"
  on storage.objects
  for select
  to authenticated
  using (
    bucket_id = 'selection-photos'
    and exists (
      select 1
      from public.selection_albums
      where selection_albums.id::text = split_part(storage.objects.name, '/', 1)
        and selection_albums.owner_id = (select auth.uid())
    )
  );

create policy "Album owners can upload private photos"
  on storage.objects
  for insert
  to authenticated
  with check (
    bucket_id = 'selection-photos'
    and exists (
      select 1
      from public.selection_albums
      where selection_albums.id::text = split_part(storage.objects.name, '/', 1)
        and selection_albums.owner_id = (select auth.uid())
    )
  );

create policy "Album owners can delete private photos"
  on storage.objects
  for delete
  to authenticated
  using (
    bucket_id = 'selection-photos'
    and exists (
      select 1
      from public.selection_albums
      where selection_albums.id::text = split_part(storage.objects.name, '/', 1)
        and selection_albums.owner_id = (select auth.uid())
    )
  );
