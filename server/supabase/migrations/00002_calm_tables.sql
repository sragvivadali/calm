-- Calm / MCP Companion schema (from checklist)
-- Run after 00001_enable_pgvector.sql

-- Users: id, role, email, hashed_password, consent_flags, created_at
create table if not exists public.users (
  id uuid primary key default gen_random_uuid(),
  role text not null default 'user' check (role in ('user', 'therapist', 'admin')),
  email text not null unique,
  hashed_password text not null,
  consent_flags jsonb default '{}',
  created_at timestamptz not null default now()
);

-- Conversations: id, user_id, type, created_at
create table if not exists public.conversations (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id) on delete cascade,
  type text not null check (type in ('ai', 'group')),
  created_at timestamptz not null default now()
);

create index if not exists idx_conversations_user_id on public.conversations(user_id);

-- Messages: id, conversation_id, sender_id, role, content, status, shared_with_therapist, embedding_vector, created_at
create table if not exists public.messages (
  id uuid primary key default gen_random_uuid(),
  conversation_id uuid not null references public.conversations(id) on delete cascade,
  sender_id uuid references public.users(id) on delete set null,
  role text not null check (role in ('user', 'assistant')),
  content text not null default '',
  status text not null default 'pending' check (status in ('pending', 'complete')),
  shared_with_therapist boolean not null default false,
  embedding_vector extensions.vector(1536),
  created_at timestamptz not null default now()
);

create index if not exists idx_messages_conversation_id on public.messages(conversation_id);
create index if not exists idx_messages_sender_id on public.messages(sender_id);

-- Journals: id, user_id, answers_json, sentiment_score, created_at
create table if not exists public.journals (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id) on delete cascade,
  answers_json jsonb not null default '{}',
  sentiment_score float,
  created_at timestamptz not null default now()
);

create index if not exists idx_journals_user_id on public.journals(user_id);

-- Groups: id, name, description, visibility, member_count
create table if not exists public.groups (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  description text,
  visibility text check (visibility in ('public', 'private', 'unlisted')),
  member_count int not null default 0
);

-- Row Level Security (RLS): enable and basic policies
alter table public.users enable row level security;
alter table public.conversations enable row level security;
alter table public.messages enable row level security;
alter table public.journals enable row level security;
alter table public.groups enable row level security;

-- Users: users can read/update own row
create policy "Users can read own row"
  on public.users for select
  using (auth.uid() = id);

create policy "Users can update own row"
  on public.users for update
  using (auth.uid() = id);

-- Service role can do anything (server-side)
create policy "Service role full access users"
  on public.users for all
  using (auth.jwt() ->> 'role' = 'service_role');

-- Conversations: user can manage own
create policy "Users can manage own conversations"
  on public.conversations for all
  using (auth.uid() = user_id);

create policy "Service role full access conversations"
  on public.conversations for all
  using (auth.jwt() ->> 'role' = 'service_role');

-- Messages: via conversation ownership
create policy "Users can view messages in own conversations"
  on public.messages for select
  using (
    exists (
      select 1 from public.conversations c
      where c.id = messages.conversation_id and c.user_id = auth.uid()
    )
  );

create policy "Users can insert messages in own conversations"
  on public.messages for insert
  with check (
    exists (
      select 1 from public.conversations c
      where c.id = messages.conversation_id and c.user_id = auth.uid()
    )
  );

create policy "Service role full access messages"
  on public.messages for all
  using (auth.jwt() ->> 'role' = 'service_role');

-- Journals: user can manage own
create policy "Users can manage own journals"
  on public.journals for all
  using (auth.uid() = user_id);

create policy "Service role full access journals"
  on public.journals for all
  using (auth.jwt() ->> 'role' = 'service_role');

-- Groups: read for now; extend as needed
create policy "Anyone can read groups"
  on public.groups for select
  using (true);

create policy "Service role full access groups"
  on public.groups for all
  using (auth.jwt() ->> 'role' = 'service_role');
