create table if not exists games (
  id serial primary key,
  sport text,
  league text,
  home_team text,
  away_team text,
  date text,
  time text,
  status text,
  created_at timestamp default now()
);
