-- Sync new Supabase Auth users into public.users
-- Run in Supabase Dashboard → SQL Editor
-- When a user signs up via Supabase Auth (auth.users), a row is created in public.users

create or replace function public.handle_new_auth_user()
returns trigger
language plpgsql
security definer set search_path = ''
as $$
begin
  insert into public.users (id, email, hashed_password, created_at)
  values (
    new.id,
    new.email,
    '',  -- password is in auth.users; placeholder for NOT NULL column
    coalesce(new.created_at, now())
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

create or replace trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_auth_user();

-- Backfill: create public.users rows for any existing auth.users that don't have one
insert into public.users (id, email, hashed_password, created_at)
select id, email, '', created_at
from auth.users
on conflict (id) do nothing;
