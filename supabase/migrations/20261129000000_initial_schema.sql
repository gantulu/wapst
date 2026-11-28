-- WAPST initial schema. Review before applying to any remote project.
-- Private business data is not directly accessible to anon/authenticated.

create extension if not exists pgcrypto;

create table if not exists public.app_settings (
  key text primary key,
  value jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);
create table if not exists public.contacts (
  id uuid primary key default gen_random_uuid(),
  wa_id text not null unique,
  display_name text,
  profile_picture_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint contacts_wa_id_nonempty check (length(trim(wa_id)) > 0)
);
create table if not exists public.conversations (
  id uuid primary key default gen_random_uuid(),
  contact_id uuid not null unique references public.contacts(id) on delete restrict,
  status text not null default 'open' check (status in ('open','closed','archived')),
  unread_count integer not null default 0 check (unread_count >= 0),
  last_message_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create table if not exists public.messages (
  id uuid primary key default gen_random_uuid(),
  conversation_id uuid not null references public.conversations(id) on delete restrict,
  wa_message_id text unique,
  client_request_id uuid unique,
  direction text not null check (direction in ('inbound','outbound')),
  message_type text not null check (message_type in ('text','image','video','audio','document','location','interactive','template','unknown')),
  text_body text,
  status text not null check (status in ('pending','received','sent','delivered','read','failed')),
  payload jsonb not null default '{}'::jsonb,
  error_code text,
  error_message text,
  sent_at timestamptz,
  delivered_at timestamptz,
  read_at timestamptz,
  created_at timestamptz not null default now(),
  constraint messages_text_length check (text_body is null or length(text_body) <= 4096)
);
create index if not exists messages_conversation_created_idx on public.messages(conversation_id,created_at desc);
create table if not exists public.message_templates (
  id uuid primary key default gen_random_uuid(),
  meta_template_id text unique,
  name text not null,
  language text not null,
  category text,
  status text,
  components jsonb not null default '[]'::jsonb,
  synced_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create table if not exists public.webhook_events (
  id uuid primary key default gen_random_uuid(),
  event_key text not null unique,
  payload jsonb not null,
  received_at timestamptz not null default now(),
  processed_at timestamptz,
  processing_error text
);
create table if not exists public.media_files (
  id uuid primary key default gen_random_uuid(),
  message_id uuid references public.messages(id) on delete set null,
  storage_bucket text not null,
  storage_path text not null,
  mime_type text not null,
  file_size_bytes bigint not null check (file_size_bytes >= 0),
  checksum text,
  created_at timestamptz not null default now(),
  unique(storage_bucket,storage_path)
);

do $$
declare table_name text;
begin
  foreach table_name in array array['app_settings','contacts','conversations','messages','message_templates','webhook_events','media_files']
  loop
    execute format('alter table public.%I enable row level security',table_name);
    execute format('revoke all on table public.%I from anon, authenticated',table_name);
    execute format('grant all on table public.%I to service_role',table_name);
  end loop;
end $$;

-- No policies are created for anon/authenticated. Privileged access must be
-- implemented only through authenticated and validated server-side functions.
