-- SQL Script to create/recreate categories table, insert categories, and map product categories
-- Run this in your Supabase SQL Editor!

CREATE TABLE IF NOT EXISTS public.categories (
  id uuid DEFAULT uuid_generate_v4() PRIMARY KEY,
  name text NOT NULL UNIQUE,
  image_url text,
  icon text NOT NULL DEFAULT '✨',
  created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Enable RLS
ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;

-- Set security policies
DROP POLICY IF EXISTS "Allow public read access to categories" ON public.categories;
CREATE POLICY "Allow public read access to categories" ON public.categories
  FOR SELECT USING (true);

DROP POLICY IF EXISTS "Allow authenticated admin write access to categories" ON public.categories;
CREATE POLICY "Allow authenticated admin write access to categories" ON public.categories
  FOR ALL USING (auth.role() = 'authenticated');

-- Insert or Update Categories
INSERT INTO public.categories (name, icon, image_url)
VALUES
  ('Couple Shirts', '👕', 'https://dznbmocxkpgcodqvvovj.supabase.co/storage/v1/object/public/couple-dresses/categories/couple-shirts-1781964527049.jpg'),
  ('Winter Wear', '❄️', 'https://dznbmocxkpgcodqvvovj.supabase.co/storage/v1/object/public/couple-dresses/categories/winter-wear-1781964527923.jpg'),
  ('Ethnic & Festive', '👑', 'https://dznbmocxkpgcodqvvovj.supabase.co/storage/v1/object/public/couple-dresses/categories/ethnic-festive-1781964528414.jpg'),
  ('Couple T-Shirts', '👕', 'https://dznbmocxkpgcodqvvovj.supabase.co/storage/v1/object/public/couple-dresses/categories/couple-t-shirts-1781964528692.jpg')
ON CONFLICT (name) DO UPDATE
SET image_url = EXCLUDED.image_url, icon = EXCLUDED.icon;

-- Update products category column in the DB to map old category names to new ones
UPDATE public.products SET category = 'Couple Shirts' WHERE category IN ('Casual Wear', 'Casual Combos');
UPDATE public.products SET category = 'Winter Wear' WHERE category IN ('Winter Collection', 'Photoshoot Specials');
UPDATE public.products SET category = 'Ethnic & Festive' WHERE category IN ('Ethnic Wear', 'Wedding Special');
UPDATE public.products SET category = 'Couple T-Shirts' WHERE category IN ('Pastel Picks');
