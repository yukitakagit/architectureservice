-- Buildings table for architecture database
CREATE TABLE IF NOT EXISTS public.buildings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name_ja TEXT NOT NULL,
  name_en TEXT,
  architect_ja TEXT NOT NULL,
  architect_en TEXT,
  completion_year INTEGER,
  completion_month INTEGER,
  location_ja TEXT NOT NULL,
  location_en TEXT,
  country TEXT NOT NULL DEFAULT 'Japan',
  latitude DOUBLE PRECISION NOT NULL,
  longitude DOUBLE PRECISION NOT NULL,
  building_type TEXT,
  architectural_style TEXT,
  description_ja TEXT,
  description_en TEXT,
  image_url TEXT,
  wikipedia_url TEXT,
  is_world_heritage BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- User visited buildings table
CREATE TABLE IF NOT EXISTS public.visited_buildings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  building_id UUID NOT NULL REFERENCES public.buildings(id) ON DELETE CASCADE,
  visited_at TIMESTAMPTZ DEFAULT now(),
  notes TEXT,
  UNIQUE(user_id, building_id)
);

-- Enable RLS
ALTER TABLE public.buildings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.visited_buildings ENABLE ROW LEVEL SECURITY;

-- Drop existing policies if they exist
DROP POLICY IF EXISTS "buildings_select_all" ON public.buildings;
DROP POLICY IF EXISTS "visited_select_own" ON public.visited_buildings;
DROP POLICY IF EXISTS "visited_insert_own" ON public.visited_buildings;
DROP POLICY IF EXISTS "visited_delete_own" ON public.visited_buildings;

-- Buildings are readable by everyone (public data)
CREATE POLICY "buildings_select_all" ON public.buildings FOR SELECT USING (true);

-- Visited buildings policies (only own records)
CREATE POLICY "visited_select_own" ON public.visited_buildings FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "visited_insert_own" ON public.visited_buildings FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "visited_delete_own" ON public.visited_buildings FOR DELETE USING (auth.uid() = user_id);
