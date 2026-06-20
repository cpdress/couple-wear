-- Migration to add mobile banner background image column to settings table
ALTER TABLE public.settings ADD COLUMN IF NOT EXISTS mobile_banner_url text;
