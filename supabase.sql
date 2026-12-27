-- Strobe Riot: Spielerprofile, Freunde, Einladungen und Bestenlisten
-- Einmal komplett im SQL Editor ausführen. Nochmal ausführen schadet nicht, Daten bleiben erhalten.
-- Das Spiel kommt an keine Tabelle direkt heran, nur an die Funktionen unten.

create table if not exists public.sr_spieler (
  code text primary key check (code ~ '^[A-Z2-9]{8}$'),
  geheim text not null,
  name text not null default 'Raver',
  lv int not null default 0,
  pr int not null default 0,
  ou text not null default '',
  st jsonb not null default '{}',
  raum text not null default '',
  gesehen timestamptz not null default now(),
  seit timestamptz not null default now()
);
create table if not exists public.sr_best (
  code text not null references public.sr_spieler(code) on delete cascade,
  modus text not null check (modus in ('endlos','tour','zombie','duell')),
  wert int not null,
  zusatz int not null default 0,
  zeit timestamptz not null default now(),
  primary key (code, modus)
);
create index if not exists sr_best_rang on public.sr_best (modus, wert desc, zusatz desc, zeit);
create table if not exists public.sr_post (
  an text not null references public.sr_spieler(code) on delete cascade,
  von text not null references public.sr_spieler(code) on delete cascade,
  raum text not null,
  zeit timestamptz not null default now(),
  primary key (an, von)
);

alter table public.sr_spieler enable row level security;
alter table public.sr_best enable row level security;
alter table public.sr_post enable row level security;
revoke all on public.sr_spieler, public.sr_best, public.sr_post from public, anon, authenticated;

-- Gehört der Code zu diesem Gerät? Legt den Spieler beim ersten Mal an.
create or replace function public.sr_pruefe(p_code text, p_geheim text) returns boolean
language plpgsql security definer set search_path = '' as $$
declare h text := encode(sha256(convert_to(p_geheim, 'UTF8')), 'hex'); g text;
begin
  if p_code !~ '^[A-Z2-9]{8}$' or length(coalesce(p_geheim, '')) not between 20 and 80 then return false; end if;
  insert into public.sr_spieler (code, geheim) values (p_code, h) on conflict (code) do nothing;
  select geheim into g from public.sr_spieler where code = p_code;
  return g = h;
end $$;

create or replace function public.sr_melden(p_code text, p_geheim text, p_name text, p_lv int, p_pr int, p_ou text, p_st jsonb, p_raum text) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare s jsonb := '{}'; k text; r jsonb;
begin
  if not public.sr_pruefe(p_code, p_geheim) then return jsonb_build_object('ok', false); end if;
  foreach k in array array['spiele','toete','boss','mission','runde','punkte','sek','duell','duells','treffer'] loop
    if jsonb_typeof(p_st -> k) = 'number' then s := s || jsonb_build_object(k, least(greatest(floor((p_st ->> k)::numeric), 0), 2000000000)); end if;
  end loop;
  update public.sr_spieler set
    name = coalesce(nullif(left(regexp_replace(coalesce(p_name, ''), '[^[:alnum:] _-]', '', 'g'), 14), ''), 'Raver'),
    lv = least(greatest(coalesce(p_lv, 0), 0), 1000), pr = least(greatest(coalesce(p_pr, 0), 0), 999),
    ou = left(regexp_replace(coalesce(p_ou, ''), '[^0-9a-z]', '', 'g'), 24), st = s,
    raum = left(regexp_replace(coalesce(p_raum, ''), '[^A-Z0-9]', '', 'g'), 5), gesehen = now()
  where code = p_code;
  delete from public.sr_post where zeit < now() - interval '5 minutes';
  with weg as (delete from public.sr_post where an = p_code returning von, raum)
  select coalesce(jsonb_agg(jsonb_build_object('von', w.von, 'name', q.name, 'raum', w.raum)), '[]') into r from weg w join public.sr_spieler q on q.code = w.von;
  return jsonb_build_object('ok', true, 'post', r);
end $$;

create or replace function public.sr_wert(p_code text, p_geheim text, p_modus text, p_wert int, p_zusatz int) returns boolean
language plpgsql security definer set search_path = '' as $$
declare hoechst int := case p_modus when 'zombie' then 500 when 'duell' then 1000000 else 100000000 end;
begin
  if not public.sr_pruefe(p_code, p_geheim) or p_modus not in ('endlos','tour','zombie','duell') then return false; end if;
  if p_wert < 1 or p_wert > hoechst then return false; end if;
  insert into public.sr_best as b (code, modus, wert, zusatz) values (p_code, p_modus, p_wert, least(greatest(coalesce(p_zusatz, 0), 0), 10000000))
  on conflict (code, modus) do update set wert = excluded.wert, zusatz = excluded.zusatz, zeit = now()
  where (excluded.wert, excluded.zusatz) > (b.wert, b.zusatz);
  return true;
end $$;

create or replace function public.sr_liste(p_modus text, p_code text default '') returns jsonb
language sql stable security definer set search_path = '' as $$
  with r as (select b.code, b.wert, b.zusatz, q.name, q.lv, q.pr, row_number() over (order by b.wert desc, b.zusatz desc, b.zeit) as platz
             from public.sr_best b join public.sr_spieler q using (code) where b.modus = p_modus)
  select coalesce(jsonb_agg(jsonb_build_object('platz', platz, 'code', code, 'name', name, 'lv', lv, 'pr', pr, 'wert', wert, 'zusatz', zusatz) order by platz), '[]')
  from r where platz <= 50 or code = p_code;
$$;

create or replace function public.sr_freunde(p_codes text[]) returns jsonb
language sql stable security definer set search_path = '' as $$
  select coalesce(jsonb_agg(jsonb_build_object('code', q.code, 'name', q.name, 'lv', q.lv, 'pr', q.pr, 'ou', q.ou, 'st', q.st, 'raum', q.raum,
    'vor', extract(epoch from now() - q.gesehen)::int,
    'best', (select coalesce(jsonb_object_agg(b.modus, jsonb_build_array(b.wert, b.zusatz)), '{}') from public.sr_best b where b.code = q.code))), '[]')
  from public.sr_spieler q where q.code = any (p_codes[1:60]);
$$;

create or replace function public.sr_einladen(p_code text, p_geheim text, p_an text, p_raum text) returns boolean
language plpgsql security definer set search_path = '' as $$
begin
  if not public.sr_pruefe(p_code, p_geheim) or p_raum !~ '^[A-Z0-9]{5}$' or p_an = p_code then return false; end if;
  if not exists (select 1 from public.sr_spieler where code = p_an) then return false; end if;
  insert into public.sr_post (an, von, raum) values (p_an, p_code, p_raum)
  on conflict (an, von) do update set raum = excluded.raum, zeit = now();
  return true;
end $$;

create or replace function public.sr_loeschen(p_code text, p_geheim text) returns boolean
language plpgsql security definer set search_path = '' as $$
begin
  if not public.sr_pruefe(p_code, p_geheim) then return false; end if;
  delete from public.sr_spieler where code = p_code;
  return true;
end $$;

revoke all on function public.sr_pruefe(text, text) from public, anon, authenticated;
revoke all on function public.sr_melden(text, text, text, int, int, text, jsonb, text), public.sr_wert(text, text, text, int, int), public.sr_liste(text, text), public.sr_freunde(text[]), public.sr_einladen(text, text, text, text), public.sr_loeschen(text, text) from public;
grant execute on function public.sr_melden(text, text, text, int, int, text, jsonb, text), public.sr_wert(text, text, text, int, int), public.sr_liste(text, text), public.sr_freunde(text[]), public.sr_einladen(text, text, text, text), public.sr_loeschen(text, text) to anon, authenticated;

select 'Strobe Riot ist bereit' as ergebnis;
