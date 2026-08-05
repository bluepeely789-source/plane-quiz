-- Run this once in Supabase: SQL Editor -> New query -> Run.
-- It stores no names, emails, or other personal information.
create table public.quiz_scores (
  id bigint generated always as identity primary key,
  quiz_name text not null default 'plane-quiz' check (quiz_name = 'plane-quiz'),
  score smallint not null check (score between 0 and 10),
  question_total smallint not null default 10 check (question_total = 10),
  created_at timestamptz not null default now()
);

alter table public.quiz_scores enable row level security;

create policy "Anyone can save an anonymous plane quiz score"
on public.quiz_scores
for insert
to anon
with check (quiz_name = 'plane-quiz' and score between 0 and 10 and question_total = 10);
