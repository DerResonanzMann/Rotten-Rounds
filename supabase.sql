-- Rotten Rounds: Spielerprofile, Freunde, Einladungen und Bestenlisten
-- Einmal komplett im SQL Editor ausführen. Nochmal ausführen schadet nicht, Daten bleiben erhalten.
-- Das Spiel kommt an keine Tabelle direkt heran, nur an die Funktionen unten.

create table if not exists public.rottenrounds_spieler (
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
create table if not exists public.rottenrounds_best (
  code text not null references public.rottenrounds_spieler(code) on delete cascade,
  modus text not null check (modus in ('endlos','tour','zombie','duell')),
  wert int not null,
  zusatz int not null default 0,
  zeit timestamptz not null default now(),
  primary key (code, modus)
);
create index if not exists rottenrounds_best_rang on public.rottenrounds_best (modus, wert desc, zusatz desc, zeit);
create table if not exists public.rottenrounds_post (
  an text not null references public.rottenrounds_spieler(code) on delete cascade,
  von text not null references public.rottenrounds_spieler(code) on delete cascade,
  raum text not null,
  zeit timestamptz not null default now(),
  primary key (an, von)
);

alter table public.rottenrounds_spieler enable row level security;
alter table public.rottenrounds_best enable row level security;
alter table public.rottenrounds_post enable row level security;
revoke all on public.rottenrounds_spieler, public.rottenrounds_best, public.rottenrounds_post from public, anon, authenticated;

-- Gehört der Code zu diesem Gerät? Legt den Spieler beim ersten Mal an.
create or replace function public.rottenrounds_pruefe(p_code text, p_geheim text) returns boolean
language plpgsql security definer set search_path = '' as $$
declare h text := encode(sha256(convert_to(p_geheim, 'UTF8')), 'hex'); g text;
begin
  if p_code !~ '^[A-Z2-9]{8}$' or length(coalesce(p_geheim, '')) not between 20 and 80 then return false; end if;
  insert into public.rottenrounds_spieler (code, geheim) values (p_code, h) on conflict (code) do nothing;
  select geheim into g from public.rottenrounds_spieler where code = p_code;
  return g = h;
end $$;

create or replace function public.rottenrounds_melden(p_code text, p_geheim text, p_name text, p_lv int, p_pr int, p_ou text, p_st jsonb, p_raum text) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare s jsonb := '{}'; k text; r jsonb;
begin
  if not public.rottenrounds_pruefe(p_code, p_geheim) then return jsonb_build_object('ok', false); end if;
  foreach k in array array['spiele','toete','boss','mission','runde','punkte','sek','duell','duells','treffer'] loop
    if jsonb_typeof(p_st -> k) = 'number' then s := s || jsonb_build_object(k, least(greatest(floor((p_st ->> k)::numeric), 0), 2000000000)); end if;
  end loop;
  update public.rottenrounds_spieler set
    name = coalesce(nullif(left(regexp_replace(coalesce(p_name, ''), '[^[:alnum:] _-]', '', 'g'), 14), ''), 'Raver'),
    lv = least(greatest(coalesce(p_lv, 0), 0), 1000), pr = least(greatest(coalesce(p_pr, 0), 0), 999),
    ou = left(regexp_replace(coalesce(p_ou, ''), '[^0-9a-z]', '', 'g'), 64), st = s,
    raum = left(regexp_replace(coalesce(p_raum, ''), '[^A-Z0-9]', '', 'g'), 5), gesehen = now()
  where code = p_code;
  delete from public.rottenrounds_post where zeit < now() - interval '5 minutes';
  with weg as (delete from public.rottenrounds_post where an = p_code returning von, raum)
  select coalesce(jsonb_agg(jsonb_build_object('von', w.von, 'name', q.name, 'raum', w.raum)), '[]') into r from weg w join public.rottenrounds_spieler q on q.code = w.von;
  return jsonb_build_object('ok', true, 'post', r);
end $$;

create or replace function public.rottenrounds_wert(p_code text, p_geheim text, p_modus text, p_wert int, p_zusatz int) returns boolean
language plpgsql security definer set search_path = '' as $$
declare hoechst int := case p_modus when 'zombie' then 500 when 'duell' then 1000000 else 100000000 end;
begin
  if not public.rottenrounds_pruefe(p_code, p_geheim) or p_modus not in ('endlos','tour','zombie','duell') then return false; end if;
  if p_wert < 1 or p_wert > hoechst then return false; end if;
  insert into public.rottenrounds_best as b (code, modus, wert, zusatz) values (p_code, p_modus, p_wert, least(greatest(coalesce(p_zusatz, 0), 0), 10000000))
  on conflict (code, modus) do update set wert = excluded.wert, zusatz = excluded.zusatz, zeit = now()
  where (excluded.wert, excluded.zusatz) > (b.wert, b.zusatz);
  return true;
end $$;

create or replace function public.rottenrounds_liste(p_modus text, p_code text default '') returns jsonb
language sql stable security definer set search_path = '' as $$
  with r as (select b.code, b.wert, b.zusatz, q.name, q.lv, q.pr, row_number() over (order by b.wert desc, b.zusatz desc, b.zeit) as platz
             from public.rottenrounds_best b join public.rottenrounds_spieler q using (code) where b.modus = p_modus)
  select coalesce(jsonb_agg(jsonb_build_object('platz', platz, 'code', code, 'name', name, 'lv', lv, 'pr', pr, 'wert', wert, 'zusatz', zusatz) order by platz), '[]')
  from r where platz <= 50 or code = p_code;
$$;

create or replace function public.rottenrounds_freunde(p_codes text[]) returns jsonb
language sql stable security definer set search_path = '' as $$
  select coalesce(jsonb_agg(jsonb_build_object('code', q.code, 'name', q.name, 'lv', q.lv, 'pr', q.pr, 'ou', q.ou, 'st', q.st, 'raum', q.raum,
    'vor', extract(epoch from now() - q.gesehen)::int,
    'best', (select coalesce(jsonb_object_agg(b.modus, jsonb_build_array(b.wert, b.zusatz)), '{}') from public.rottenrounds_best b where b.code = q.code))), '[]')
  from public.rottenrounds_spieler q where q.code = any (p_codes[1:60]);
$$;

create or replace function public.rottenrounds_einladen(p_code text, p_geheim text, p_an text, p_raum text) returns boolean
language plpgsql security definer set search_path = '' as $$
begin
  if not public.rottenrounds_pruefe(p_code, p_geheim) or p_raum !~ '^[A-Z0-9]{5}$' or p_an = p_code then return false; end if;
  if not exists (select 1 from public.rottenrounds_spieler where code = p_an) then return false; end if;
  insert into public.rottenrounds_post (an, von, raum) values (p_an, p_code, p_raum)
  on conflict (an, von) do update set raum = excluded.raum, zeit = now();
  return true;
end $$;

create or replace function public.rottenrounds_loeschen(p_code text, p_geheim text) returns boolean
language plpgsql security definer set search_path = '' as $$
begin
  if not public.rottenrounds_pruefe(p_code, p_geheim) then return false; end if;
  delete from public.rottenrounds_spieler where code = p_code;
  return true;
end $$;

revoke all on function public.rottenrounds_pruefe(text, text) from public, anon, authenticated;
revoke all on function public.rottenrounds_melden(text, text, text, int, int, text, jsonb, text), public.rottenrounds_wert(text, text, text, int, int), public.rottenrounds_liste(text, text), public.rottenrounds_freunde(text[]), public.rottenrounds_einladen(text, text, text, text), public.rottenrounds_loeschen(text, text) from public;
grant execute on function public.rottenrounds_melden(text, text, text, int, int, text, jsonb, text), public.rottenrounds_wert(text, text, text, int, int), public.rottenrounds_liste(text, text), public.rottenrounds_freunde(text[]), public.rottenrounds_einladen(text, text, text, text), public.rottenrounds_loeschen(text, text) to anon, authenticated;

select 'Rotten Rounds ist bereit' as ergebnis;

-- Konten: Anmelden mit Name und Passwort, Fortschritt online. Das Passwort kommt schon im Browser gehasht an (PBKDF2)
-- und wird hier noch einmal mit bcrypt gespeichert. Tabellen sind nur ueber die Funktionen erreichbar.
create table if not exists public.rottenrounds_konto (
  name text primary key check (name = lower(name) and length(name) between 3 and 25),
  code text not null unique references public.rottenrounds_spieler(code) on delete cascade,
  salz text not null,
  pass text not null,
  stand jsonb not null default '{}',
  ver int not null default 1,
  fehl int not null default 0,
  sperre timestamptz,
  seit timestamptz not null default now(),
  zeit timestamptz not null default now()
);
create table if not exists public.rottenrounds_geraet (
  code text not null references public.rottenrounds_spieler(code) on delete cascade,
  geheim text not null,
  zeit timestamptz not null default now(),
  primary key (code, geheim)
);
alter table public.rottenrounds_konto enable row level security;
alter table public.rottenrounds_geraet enable row level security;
revoke all on public.rottenrounds_konto, public.rottenrounds_geraet from public, anon, authenticated;

-- Wie bisher, zusaetzlich gelten angemeldete Geraete
create or replace function public.rottenrounds_pruefe(p_code text, p_geheim text) returns boolean
language plpgsql security definer set search_path = '' as $$
declare h text := encode(sha256(convert_to(p_geheim, 'UTF8')), 'hex'); g text;
begin
  if p_code !~ '^[A-Z2-9]{8}$' or length(coalesce(p_geheim, '')) not between 20 and 80 then return false; end if;
  insert into public.rottenrounds_spieler (code, geheim) values (p_code, h) on conflict (code) do nothing;
  select geheim into g from public.rottenrounds_spieler where code = p_code;
  return g = h or exists (select 1 from public.rottenrounds_geraet d where d.code = p_code and d.geheim = h);
end $$;

create or replace function public.rottenrounds_konto_neu(p_code text, p_geheim text, p_name text, p_salz text, p_pass text, p_stand jsonb) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare v text := trim(coalesce(p_name, '')); n text := lower(v);
begin
  if n !~ '^[][[:alnum:] _(){}.,!?+*#=~^|/:;@%-]{3,25}$' or coalesce(p_salz, '') !~ '^[0-9a-f]{32}$' or coalesce(p_pass, '') !~ '^[0-9a-f]{64}$' or jsonb_typeof(p_stand) is distinct from 'object' or length(p_stand::text) > 60000 then return jsonb_build_object('ok', false, 'grund', 'form'); end if;
  if not public.rottenrounds_pruefe(p_code, p_geheim) then return jsonb_build_object('ok', false, 'grund', 'geraet'); end if;
  if exists (select 1 from public.rottenrounds_konto where code = p_code) then return jsonb_build_object('ok', false, 'grund', 'schon'); end if;
  perform pg_advisory_xact_lock(4711);
  insert into public.rottenrounds_konto (name, code, salz, pass, stand) values (n, p_code, p_salz, extensions.crypt(p_pass, extensions.gen_salt('bf', 9)), p_stand) on conflict do nothing;
  if not found then return jsonb_build_object('ok', false, 'grund', 'vergeben'); end if;
  -- Der Name gehoert jetzt diesem Konto. Wer ihn ohne Konto benutzt hat, bekommt einen Ersatznamen
  update public.rottenrounds_spieler set name = 'Raver-' || left(code, 4) where lower(name) = n and code <> p_code;
  update public.rottenrounds_spieler set name = v where code = p_code;
  return jsonb_build_object('ok', true, 'name', v, 'ver', 1);
end $$;

create or replace function public.rottenrounds_konto_salz(p_name text) returns text
language sql stable security definer set search_path = '' as $$ select salz from public.rottenrounds_konto where name = lower(trim(p_name)) $$;

-- Umbenennen: Anmeldename und sichtbarer Name sind derselbe
create or replace function public.rottenrounds_konto_name(p_code text, p_geheim text, p_name text) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare v text := trim(coalesce(p_name, '')); n text := lower(v);
begin
  if n !~ '^[][[:alnum:] _(){}.,!?+*#=~^|/:;@%-]{3,25}$' then return jsonb_build_object('ok', false, 'grund', 'form'); end if;
  if not public.rottenrounds_pruefe(p_code, p_geheim) then return jsonb_build_object('ok', false, 'grund', 'geraet'); end if;
  perform pg_advisory_xact_lock(4711);
  if exists (select 1 from public.rottenrounds_konto where name = n and code <> p_code) then return jsonb_build_object('ok', false, 'grund', 'vergeben'); end if;
  update public.rottenrounds_konto set name = n where code = p_code;
  if not found then return jsonb_build_object('ok', false, 'grund', 'keins'); end if;
  update public.rottenrounds_spieler set name = 'Raver-' || left(code, 4) where lower(name) = n and code <> p_code;
  update public.rottenrounds_spieler set name = v where code = p_code;
  return jsonb_build_object('ok', true, 'name', v);
end $$;

-- Anmelden: Das Geraet schickt ein neues eigenes Geheimnis mit, das ab dann gilt. Nach acht falschen Versuchen fuenf Minuten Pause.
create or replace function public.rottenrounds_konto_an(p_name text, p_pass text, p_geheim text) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare k public.rottenrounds_konto; n text := lower(trim(coalesce(p_name, '')));
begin
  if coalesce(p_pass, '') !~ '^[0-9a-f]{64}$' or length(coalesce(p_geheim, '')) not between 40 and 80 then return jsonb_build_object('ok', false, 'grund', 'form'); end if;
  select * into k from public.rottenrounds_konto where name = n for update;
  if not found then perform extensions.crypt(p_pass, extensions.gen_salt('bf', 9)); return jsonb_build_object('ok', false, 'grund', 'falsch'); end if;
  if k.sperre > now() then return jsonb_build_object('ok', false, 'grund', 'pause'); end if;
  if extensions.crypt(p_pass, k.pass) <> k.pass then
    update public.rottenrounds_konto set fehl = case when fehl >= 7 then 0 else fehl + 1 end, sperre = case when fehl >= 7 then now() + interval '5 minutes' end where name = n;
    return jsonb_build_object('ok', false, 'grund', 'falsch');
  end if;
  update public.rottenrounds_konto set fehl = 0, sperre = null where name = n;
  insert into public.rottenrounds_geraet (code, geheim) values (k.code, encode(sha256(convert_to(p_geheim, 'UTF8')), 'hex')) on conflict do nothing;
  delete from public.rottenrounds_geraet where code = k.code and geheim in (select d.geheim from public.rottenrounds_geraet d where d.code = k.code order by d.zeit desc offset 12);
  return jsonb_build_object('ok', true, 'name', (select q.name from public.rottenrounds_spieler q where q.code = k.code), 'code', k.code, 'ver', k.ver, 'stand', k.stand);
end $$;

-- Fortschritt abgleichen: passt die Fassung, wird gespeichert, sonst kommt der Stand vom Server zurueck und das Spiel legt beide zusammen
create or replace function public.rottenrounds_konto_stand(p_code text, p_geheim text, p_ver int, p_stand jsonb default null) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare k public.rottenrounds_konto;
begin
  if not public.rottenrounds_pruefe(p_code, p_geheim) then return jsonb_build_object('ok', false, 'grund', 'geraet'); end if;
  select * into k from public.rottenrounds_konto where code = p_code for update;
  if not found then return jsonb_build_object('ok', false, 'grund', 'keins'); end if;
  if k.ver is distinct from p_ver then return jsonb_build_object('ok', true, 'ver', k.ver, 'stand', k.stand); end if;
  if p_stand is not null then
    if jsonb_typeof(p_stand) <> 'object' or length(p_stand::text) > 60000 then return jsonb_build_object('ok', false, 'grund', 'form'); end if;
    update public.rottenrounds_konto set stand = p_stand, ver = ver + 1, zeit = now() where code = p_code;
    return jsonb_build_object('ok', true, 'ver', k.ver + 1);
  end if;
  return jsonb_build_object('ok', true, 'ver', k.ver);
end $$;

-- Neues Passwort setzen, von einem angemeldeten Geraet aus. Alle anderen Geraete werden dabei abgemeldet.
create or replace function public.rottenrounds_konto_pass(p_code text, p_geheim text, p_neu text) returns boolean
language plpgsql security definer set search_path = '' as $$
begin
  if coalesce(p_neu, '') !~ '^[0-9a-f]{64}$' or not public.rottenrounds_pruefe(p_code, p_geheim) then return false; end if;
  update public.rottenrounds_konto set pass = extensions.crypt(p_neu, extensions.gen_salt('bf', 9)), fehl = 0, sperre = null where code = p_code;
  if not found then return false; end if;
  delete from public.rottenrounds_geraet where code = p_code;
  update public.rottenrounds_spieler set geheim = encode(sha256(convert_to(p_geheim, 'UTF8')), 'hex') where code = p_code;
  return true;
end $$;

-- Nur dieses Geraet abmelden
create or replace function public.rottenrounds_konto_ab(p_code text, p_geheim text) returns boolean
language plpgsql security definer set search_path = '' as $$
declare h text := encode(sha256(convert_to(p_geheim, 'UTF8')), 'hex');
begin
  if not public.rottenrounds_pruefe(p_code, p_geheim) or not exists (select 1 from public.rottenrounds_konto where code = p_code) then return false; end if;
  delete from public.rottenrounds_geraet where code = p_code and geheim = h;
  update public.rottenrounds_spieler set geheim = encode(sha256(convert_to(gen_random_uuid()::text || gen_random_uuid()::text, 'UTF8')), 'hex') where code = p_code and geheim = h;
  return true;
end $$;

revoke all on function public.rottenrounds_pruefe(text,text) from public, anon, authenticated;
revoke all on function public.rottenrounds_konto_neu(text,text,text,text,text,jsonb), public.rottenrounds_konto_salz(text), public.rottenrounds_konto_name(text,text,text), public.rottenrounds_konto_an(text,text,text), public.rottenrounds_konto_stand(text,text,int,jsonb), public.rottenrounds_konto_pass(text,text,text), public.rottenrounds_konto_ab(text,text) from public;
grant execute on function public.rottenrounds_konto_neu(text,text,text,text,text,jsonb), public.rottenrounds_konto_salz(text), public.rottenrounds_konto_name(text,text,text), public.rottenrounds_konto_an(text,text,text), public.rottenrounds_konto_stand(text,text,int,jsonb), public.rottenrounds_konto_pass(text,text,text), public.rottenrounds_konto_ab(text,text) to anon, authenticated;

-- Lebenszeichen und Profil, jetzt mit eindeutigen Namen bis 25 Zeichen
create or replace function public.rottenrounds_melden(p_code text, p_geheim text, p_name text, p_lv int, p_pr int, p_ou text, p_st jsonb, p_raum text) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare s jsonb := '{}'; k text; r jsonb; v text := trim(left(regexp_replace(coalesce(p_name, ''), '[^][[:alnum:] _(){}.,!?+*#=~^|/:;@%-]', '', 'g'), 25));
begin
  if not public.rottenrounds_pruefe(p_code, p_geheim) then return jsonb_build_object('ok', false); end if;
  foreach k in array array['spiele','toete','boss','mission','runde','punkte','sek','duell','duells','treffer'] loop
    if jsonb_typeof(p_st -> k) = 'number' then s := s || jsonb_build_object(k, least(greatest(floor((p_st ->> k)::numeric), 0), 2000000000)); end if;
  end loop;
  -- Jeder Name nur einmal: Mit Konto gilt der Kontoname, sonst ein freier Name oder ein Ersatz
  if exists (select 1 from public.rottenrounds_konto where code = p_code) then select name into v from public.rottenrounds_spieler where code = p_code;
  elsif lower(v) in ('', 'raver') or exists (select 1 from public.rottenrounds_konto where name = lower(v)) or exists (select 1 from public.rottenrounds_spieler where lower(name) = lower(v) and code <> p_code) then v := 'Raver-' || left(p_code, 4); end if;
  update public.rottenrounds_spieler set
    name = v,
    lv = least(greatest(coalesce(p_lv, 0), 0), 1000), pr = least(greatest(coalesce(p_pr, 0), 0), 999),
    ou = left(regexp_replace(coalesce(p_ou, ''), '[^0-9a-z]', '', 'g'), 64), st = s,
    raum = left(regexp_replace(coalesce(p_raum, ''), '[^A-Z0-9]', '', 'g'), 5), gesehen = now()
  where code = p_code;
  delete from public.rottenrounds_post where zeit < now() - interval '5 minutes';
  with weg as (delete from public.rottenrounds_post where an = p_code returning von, raum)
  select coalesce(jsonb_agg(jsonb_build_object('von', w.von, 'name', q.name, 'raum', w.raum)), '[]') into r from weg w join public.rottenrounds_spieler q on q.code = w.von;
  return jsonb_build_object('ok', true, 'post', r, 'name', v);
end $$;

-- Admin: Aenderungen in der Tabelle rottenrounds_spieler (lv, pr, name) gelten auch im Spiel. fest = Zeitpunkt der letzten Aenderung von Hand,
-- bis das Geraet des Spielers sie uebernommen hat.
alter table public.rottenrounds_spieler add column if not exists fest text;
alter table public.rottenrounds_spieler add column if not exists leer text;
-- reset auf TRUE stellen = ganzes Profil auf null, auch auf den Geraeten. Name, Passwort und Freunde bleiben. Springt danach zurueck auf FALSE.
alter table public.rottenrounds_spieler add column if not exists reset boolean not null default false;

create or replace function public.rottenrounds_vonhand() returns trigger
language plpgsql security definer set search_path = '' as $$
declare t text := floor(extract(epoch from clock_timestamp()) * 1000)::bigint::text;
begin
  if new.reset then
    new.reset := false; new.lv := 0; new.pr := 0; new.st := '{}'; new.ou := ''; new.fest := null; new.leer := t;
    delete from public.rottenrounds_best where code = new.code;
    update public.rottenrounds_konto set stand = jsonb_build_object('profil', jsonb_build_object('leer', t), 'rek', '{}'::jsonb), ver = ver + 1, zeit = now() where code = new.code;
  elsif coalesce(current_setting('sr.spiel', true), '') <> '1' and (new.lv, new.pr) is distinct from (old.lv, old.pr) then
    new.lv := least(greatest(new.lv, 0), 1000); new.pr := least(greatest(new.pr, 0), 999);
    new.fest := t;
  end if;
  if new.name is distinct from old.name then update public.rottenrounds_konto set name = lower(trim(new.name)) where code = new.code and name <> lower(trim(new.name)); end if;
  return new;
end $$;
drop trigger if exists rottenrounds_vonhand on public.rottenrounds_spieler;
create trigger rottenrounds_vonhand before update on public.rottenrounds_spieler for each row execute function public.rottenrounds_vonhand();

create or replace function public.rottenrounds_melden(p_code text, p_geheim text, p_name text, p_lv int, p_pr int, p_ou text, p_st jsonb, p_raum text) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare s jsonb := '{}'; k text; r jsonb; v text := trim(left(regexp_replace(coalesce(p_name, ''), '[^][[:alnum:] _(){}.,!?+*#=~^|/:;@%-]', '', 'g'), 25)); q public.rottenrounds_spieler; warte boolean; weg_ boolean;
begin
  if not public.rottenrounds_pruefe(p_code, p_geheim) then return jsonb_build_object('ok', false); end if;
  foreach k in array array['spiele','toete','boss','mission','runde','punkte','sek','duell','duells','treffer'] loop
    if jsonb_typeof(p_st -> k) = 'number' then s := s || jsonb_build_object(k, least(greatest(floor((p_st ->> k)::numeric), 0), 2000000000)); end if;
  end loop;
  -- Jeder Name nur einmal: Mit Konto gilt der Kontoname, sonst ein freier Name oder ein Ersatz
  if exists (select 1 from public.rottenrounds_konto where code = p_code) then select name into v from public.rottenrounds_spieler where code = p_code;
  elsif lower(v) in ('', 'raver') or exists (select 1 from public.rottenrounds_konto where name = lower(v)) or exists (select 1 from public.rottenrounds_spieler where lower(name) = lower(v) and code <> p_code) then v := 'Raver-' || left(p_code, 4); end if;
  select * into q from public.rottenrounds_spieler where code = p_code for update;
  -- Level von Hand gesetzt und noch nicht beim Spieler angekommen: dann bleibt es so stehen
  warte := q.fest is not null and coalesce(p_st ->> 'fest', '') <> q.fest;
  -- Profil komplett zurueckgesetzt und das Geraet weiss es noch nicht: nichts Altes annehmen
  weg_ := q.leer is not null and coalesce(p_st ->> 'leer', '') <> q.leer;
  if weg_ then s := '{}'; end if;
  perform set_config('sr.spiel', '1', true);
  update public.rottenrounds_spieler set
    name = v,
    lv = case when warte or weg_ then lv else least(greatest(coalesce(p_lv, 0), 0), 1000) end, pr = case when warte or weg_ then pr else least(greatest(coalesce(p_pr, 0), 0), 999) end,
    ou = left(regexp_replace(coalesce(p_ou, ''), '[^0-9a-z]', '', 'g'), 64), st = s,
    raum = left(regexp_replace(coalesce(p_raum, ''), '[^A-Z0-9]', '', 'g'), 5), gesehen = now()
  where code = p_code;
  perform set_config('sr.spiel', '', true);
  delete from public.rottenrounds_post where zeit < now() - interval '5 minutes';
  with weg as (delete from public.rottenrounds_post where an = p_code returning von, raum)
  select coalesce(jsonb_agg(jsonb_build_object('von', w.von, 'name', q2.name, 'raum', w.raum)), '[]') into r from weg w join public.rottenrounds_spieler q2 on q2.code = w.von;
  return jsonb_build_object('ok', true, 'post', r, 'name', v) || case when warte then jsonb_build_object('fest', jsonb_build_object('t', q.fest, 'lv', q.lv, 'pr', q.pr)) else '{}'::jsonb end
    || case when weg_ then jsonb_build_object('leer', q.leer) else '{}'::jsonb end;
end $$;

revoke all on function public.rottenrounds_vonhand() from public, anon, authenticated;


-- Sicherheit: eingespielt am 30.12.2026 (OK von Oliver 16:32)
-- 1. Der Code einer (auch privaten) Lobby geht niemanden etwas an: nur noch ja oder nein
create or replace function public.rottenrounds_freunde(p_codes text[]) returns jsonb language sql stable security definer set search_path to '' as $$
  select coalesce(jsonb_agg(jsonb_build_object('code', q.code, 'name', q.name, 'lv', q.lv, 'pr', q.pr, 'ou', q.ou, 'st', q.st, 'raum', q.raum <> '',
    'vor', extract(epoch from now() - q.gesehen)::int,
    'best', (select coalesce(jsonb_object_agg(b.modus, jsonb_build_array(b.wert, b.zusatz)), '{}') from public.rottenrounds_best b where b.code = q.code))), '[]')
  from public.rottenrounds_spieler q where q.code = any (p_codes[1:60]);
$$;
-- 2. Niemand kann die Datenbank mit erfundenen Spielern fluten: hoechstens 300 neue in 10 Minuten
create or replace function public.rottenrounds_pruefe(p_code text, p_geheim text) returns boolean language plpgsql security definer set search_path to '' as $$
declare h text := encode(sha256(convert_to(p_geheim, 'UTF8')), 'hex'); g text;
begin
  if p_code !~ '^[A-Z2-9]{8}$' or length(coalesce(p_geheim, '')) not between 20 and 80 then return false; end if;
  select geheim into g from public.rottenrounds_spieler where code = p_code;
  if not found then
    if (select count(*) from public.rottenrounds_spieler where seit > now() - interval '10 minutes') >= 300 then return false; end if;
    insert into public.rottenrounds_spieler (code, geheim) values (p_code, h) on conflict (code) do nothing;
    select geheim into g from public.rottenrounds_spieler where code = p_code;
  end if;
  return g = h or exists (select 1 from public.rottenrounds_geraet d where d.code = p_code and d.geheim = h);
end $$;
