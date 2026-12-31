-- Run once in a new Supabase project, using SQL Editor.
begin;
create table public.food_roles (
 user_id uuid primary key references auth.users(id) on delete cascade,
 role text not null check(role in ('editor','admin'))
);
create function public.food_role() returns text language sql stable security definer set search_path='' as $$
 select coalesce((select role from public.food_roles where user_id=auth.uid()),'member')
$$;
create table public.food_stores (
 store_key text primary key, data jsonb not null, revision integer not null default 1,
 updated_at timestamptz not null default now()
);
create unique index food_stores_canonical_key on public.food_stores ((store_key::jsonb));
create table public.food_submissions (
 id uuid primary key default gen_random_uuid(), author uuid not null default auth.uid() references auth.users(id),
 store_key text not null, data jsonb not null, expected_revision integer not null default 0,
 status text not null default 'pending' check(status in ('pending','approved','rejected')),
 created_at timestamptz not null default now(), reviewed_at timestamptz, reviewer uuid references auth.users(id)
);
create table public.food_audit (
 id bigint generated always as identity primary key, store_key text not null, actor uuid not null references auth.users(id),
 submission_id uuid not null references public.food_submissions(id), before_data jsonb, after_data jsonb not null,
 created_at timestamptz not null default now()
);
create function public.food_valid(k text,d jsonb) returns boolean language sql immutable set search_path='' as $$
 select coalesce(jsonb_typeof(d)='object' and length(d::text)<=24000
 and jsonb_typeof(d->'name')='string' and length(trim(d->>'name')) between 1 and 100
 and jsonb_typeof(d->'addr')='string' and length(trim(d->>'addr')) between 1 and 200
 and jsonb_typeof(d->'type')='string' and length(trim(d->>'type')) between 1 and 60
 and k::jsonb=jsonb_build_array(d->>'name',d->>'addr')
 and (d->'price' is null or d->'price'='null'::jsonb or (jsonb_typeof(d->'price')='number' and (d->>'price')::numeric between 1 and 3000 and (d->>'price')::numeric=trunc((d->>'price')::numeric)))
 and not (coalesce(d->>'source','')='示範' or coalesce(d->>'demo','false')='true')
 and (coalesce(d->>'photo','')='' or d->>'photo' ~ '^https://')
 and (d->'menu' is null or jsonb_typeof(d->'menu')='array')
 and (d->'hours' is null or jsonb_typeof(d->'hours')='object'),false)
$$;
alter table public.food_submissions add constraint food_submission_valid check(public.food_valid(store_key,data) and expected_revision>=0);
alter table public.food_stores add constraint food_store_valid check(public.food_valid(store_key,data));
create table public.food_rooms (
 id uuid primary key default gen_random_uuid(), owner uuid not null default auth.uid() references auth.users(id),
 title text not null check(length(trim(title)) between 1 and 100),
 options jsonb not null check(jsonb_typeof(options)='array' and jsonb_array_length(options) between 2 and 10 and length(options::text)<12000),
 created_at timestamptz default now()
);
create table public.food_votes (
 room_id uuid references public.food_rooms(id) on delete cascade, voter uuid not null default auth.uid() references auth.users(id),
 choice integer not null check(choice between 0 and 9), primary key(room_id,voter)
);
alter table public.food_roles enable row level security;
alter table public.food_stores enable row level security;
alter table public.food_submissions enable row level security;
alter table public.food_audit enable row level security;
alter table public.food_rooms enable row level security;
alter table public.food_votes enable row level security;
revoke all on public.food_roles,public.food_stores,public.food_submissions,public.food_audit,public.food_rooms,public.food_votes from anon,authenticated;
grant select on public.food_stores to anon,authenticated;
grant select on public.food_submissions,public.food_audit,public.food_rooms to authenticated;
grant insert(store_key,data,expected_revision) on public.food_submissions to authenticated;
grant insert(title,options) on public.food_rooms to authenticated;
create policy food_public on public.food_stores for select using(true);
create policy food_submission_read on public.food_submissions for select to authenticated using(author=auth.uid() or public.food_role() in ('admin','editor'));
create policy food_submission_insert on public.food_submissions for insert to authenticated with check(author=auth.uid() and status='pending' and reviewer is null);
create policy food_audit_read on public.food_audit for select to authenticated using(public.food_role() in ('editor','admin'));
create policy food_room_read on public.food_rooms for select to authenticated using(true);
create policy food_room_create on public.food_rooms for insert to authenticated with check(owner=auth.uid());
-- Votes are written/read only through RPC; other voters' identifiers are not exposed.
create function public.food_vote(room uuid, pick integer) returns void language plpgsql security definer set search_path='' as $$
begin
 if auth.uid() is null or not exists(select 1 from public.food_rooms where id=room and pick>=0 and pick<jsonb_array_length(options)) then raise exception 'Invalid vote'; end if;
 insert into public.food_votes(room_id,voter,choice) values(room,auth.uid(),pick)
 on conflict(room_id,voter) do update set choice=excluded.choice;
end; $$;
create function public.food_tally(room uuid) returns table(choice integer,total bigint,mine boolean) language sql stable security definer set search_path='' as $$
 select v.choice,count(*),bool_or(v.voter=auth.uid()) from public.food_votes v where auth.uid() is not null and v.room_id=room group by v.choice
$$;
-- Moderation, optimistic concurrency and audit are atomic.
create function public.food_review(submission uuid, approve boolean) returns void language plpgsql security definer set search_path='' as $$
declare req public.food_submissions; old public.food_stores;
begin
 if auth.uid() is null or public.food_role() not in ('admin','editor') then raise exception 'Permission denied'; end if;
 select * into req from public.food_submissions where id=submission for update;
 if not found or req.status<>'pending' then raise exception 'Already reviewed or missing'; end if;
 if approve then
  perform pg_advisory_xact_lock(hashtextextended((req.store_key::jsonb)::text,0));
  select * into old from public.food_stores where store_key=req.store_key;
  if coalesce(old.revision,0)<>req.expected_revision then raise exception 'Version conflict; reject and resubmit using latest data'; end if;
  insert into public.food_stores(store_key,data,revision) values(req.store_key,req.data,coalesce(old.revision,0)+1)
  on conflict(store_key) do update set data=excluded.data,revision=excluded.revision,updated_at=now();
  insert into public.food_audit(store_key,actor,submission_id,before_data,after_data) values(req.store_key,auth.uid(),req.id,old.data,req.data);
 end if;
 update public.food_submissions set status=case when approve then 'approved' else 'rejected' end,reviewer=auth.uid(),reviewed_at=now() where id=req.id;
end; $$;
revoke execute on function public.food_role(),public.food_vote(uuid,integer),public.food_tally(uuid),public.food_review(uuid,boolean) from public,anon;
grant execute on function public.food_role(),public.food_vote(uuid,integer),public.food_tally(uuid),public.food_review(uuid,boolean) to authenticated;
commit;
