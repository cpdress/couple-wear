-- 1. Create categories table
create table if not exists public.categories (
  id uuid default uuid_generate_v4() primary key,
  name text not null unique,
  image_url text,
  icon text not null default '✨',
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 2. Seed initial category rows
insert into public.categories (name, icon, image_url)
values
  ('Casual Combos', '☀️', 'https://images.unsplash.com/photo-1621184455862-c163dfb30e0f?auto=format&fit=crop&q=80&w=300'),
  ('Floral Collection', '📸', 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=300'),
  ('Wedding Special', '👑', 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&q=80&w=300'),
  ('Pastel Picks', '🌸', 'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&q=80&w=300')
on conflict (name) do nothing;

-- 3. Enable RLS
alter table public.categories enable row level security;

-- 4. Set security policies
create policy "Allow public read access to categories" on public.categories
  for select using (true);

create policy "Allow authenticated admin write access to categories" on public.categories
  for all using (auth.role() = 'authenticated');

-- 5. Map existing products categories to the new ones
UPDATE public.products SET category = 'Casual Combos' WHERE category = 'Casual Wear';
UPDATE public.products SET category = 'Wedding Special' WHERE category = 'Ethnic Wear';
UPDATE public.products SET category = 'Floral Collection' WHERE category = 'Photoshoot Specials';
