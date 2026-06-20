-- SQL script to add missing settings columns in case the table already existed
ALTER TABLE public.settings ADD COLUMN IF NOT EXISTS logo_url text;
ALTER TABLE public.settings ADD COLUMN IF NOT EXISTS banner_url text;
ALTER TABLE public.settings ADD COLUMN IF NOT EXISTS mobile_banner_url text;
ALTER TABLE public.settings ADD COLUMN IF NOT EXISTS banner_title text;
ALTER TABLE public.settings ADD COLUMN IF NOT EXISTS banner_subtitle text;

-- Re-sync initial row values in settings if they are null
UPDATE public.settings 
SET 
  banner_title = COALESCE(banner_title, 'Make Every Moment Picture Perfect Together'),
  banner_subtitle = COALESCE(banner_subtitle, 'Explore our curated collections of his & her coordinating outfits. Crafted to keep your styles aligned.')
WHERE id = 1;
