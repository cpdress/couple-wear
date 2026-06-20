-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- 1. PRODUCTS TABLE
create table if not exists public.products (
  id uuid default uuid_generate_v4() primary key,
  name text not null,
  price numeric not null,
  description text,
  sizes text[] not null default '{}', -- e.g., {'S', 'M', 'L', 'XL'}
  images text[] not null default '{}', -- Array of image URLs
  category text not null default 'All', -- e.g., 'Casual', 'Ethnic', 'Formal'
  in_stock boolean default true,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 2. ORDERS TABLE
create table if not exists public.orders (
  id uuid default uuid_generate_v4() primary key,
  customer_name text not null,
  phone text not null,
  address text not null,
  items jsonb not null, -- Array of objects: [{id, name, price, quantity, size, image}]
  total_amount numeric not null,
  payment_method text not null check (payment_method in ('qr', 'upi')),
  txn_ref text not null, -- UPI Transaction ID or path to screenshot
  status text not null default 'Pending' check (status in ('Pending', 'Paid', 'Shipped', 'Delivered')),
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 3. SETTINGS TABLE
create table if not exists public.settings (
  id integer primary key default 1 check (id = 1), -- Enforces single-row configuration
  upi_id text not null,
  qr_image_url text,
  shop_name text not null default 'TwoHearts Matching',
  logo_url text, -- Custom shop logo image URL
  banner_url text, -- Custom hero banner background image URL
  banner_title text, -- Custom hero banner title
  banner_subtitle text, -- Custom hero banner subtitle
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Seed Initial Settings Row
insert into public.settings (id, upi_id, qr_image_url, shop_name, logo_url, banner_url, banner_title, banner_subtitle)
values (1, 'shop@upi', null, 'TwoHearts Matching', null, null, 'Make Every Moment Picture Perfect Together', 'Explore our curated collections of his & her coordinating outfits. Crafted to keep your styles aligned.')
on conflict (id) do nothing;

-- Enable Row Level Security
alter table public.products enable row level security;
alter table public.orders enable row level security;
alter table public.settings enable row level security;

-- Policies for products
create policy "Allow public read access to products" on public.products
  for select using (true);

create policy "Allow authenticated admin write access to products" on public.products
  for all using (auth.role() = 'authenticated');

-- Policies for orders
create policy "Allow public write access to orders" on public.orders
  for insert with check (true);

create policy "Allow authenticated admin read/write access to orders" on public.orders
  for all using (auth.role() = 'authenticated');

-- Policies for settings
create policy "Allow public read access to settings" on public.settings
  for select using (true);

create policy "Allow authenticated admin write access to settings" on public.settings
  for all using (auth.role() = 'authenticated');
