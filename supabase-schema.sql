-- Optional production schema for Supabase.
-- Use this when you replace demo localStorage login/enrollment with real accounts.

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text,
  full_name text,
  created_at timestamptz default now()
);

create table if not exists public.enrollments (
  id bigint generated always as identity primary key,
  user_id uuid references auth.users(id) on delete cascade,
  email text,
  course_slug text not null,
  stripe_session_id text unique,
  status text default 'active',
  created_at timestamptz default now()
);

create table if not exists public.lesson_progress (
  id bigint generated always as identity primary key,
  user_id uuid references auth.users(id) on delete cascade,
  lesson_slug text not null,
  completed_at timestamptz default now(),
  unique (user_id, lesson_slug)
);

create table if not exists public.quiz_attempts (
  id bigint generated always as identity primary key,
  user_id uuid references auth.users(id) on delete cascade,
  quiz_slug text not null,
  correct integer not null,
  total integer not null,
  score integer not null,
  created_at timestamptz default now()
);

alter table public.profiles enable row level security;
alter table public.enrollments enable row level security;
alter table public.lesson_progress enable row level security;
alter table public.quiz_attempts enable row level security;

create policy "Users can read own profile" on public.profiles for select using (auth.uid() = id);
create policy "Users can update own profile" on public.profiles for update using (auth.uid() = id);
create policy "Users can read own enrollments" on public.enrollments for select using (auth.uid() = user_id);
create policy "Users can read own lesson progress" on public.lesson_progress for select using (auth.uid() = user_id);
create policy "Users can manage own lesson progress" on public.lesson_progress for insert with check (auth.uid() = user_id);
create policy "Users can read own quiz attempts" on public.quiz_attempts for select using (auth.uid() = user_id);
create policy "Users can insert own quiz attempts" on public.quiz_attempts for insert with check (auth.uid() = user_id);
