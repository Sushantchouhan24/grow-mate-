-- ==============================================================================
-- GrowMate – Supabase PostgreSQL Schema & Security Policies
-- Tagline: "Grow Your Own Green World."
-- ==============================================================================

-- 1. EXTENSIONS
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 2. PROFILES TABLE (Linked with Supabase Auth)
CREATE TABLE IF NOT EXISTS public.profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    full_name TEXT NOT NULL,
    email TEXT NOT NULL,
    city TEXT DEFAULT 'Garden City',
    experience_level TEXT DEFAULT 'Beginner' CHECK (experience_level IN ('Beginner', 'Intermediate', 'Expert')),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. GARDENS TABLE
CREATE TABLE IF NOT EXISTS public.gardens (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    garden_name TEXT NOT NULL,
    location_type TEXT NOT NULL CHECK (location_type IN ('Balcony', 'Terrace', 'Indoor', 'Backyard', 'Community Plot')),
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. PLANTS TABLE
CREATE TABLE IF NOT EXISTS public.plants (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    garden_id UUID REFERENCES public.gardens(id) ON DELETE SET NULL,
    plant_name TEXT NOT NULL,
    category TEXT NOT NULL CHECK (category IN ('Vegetables', 'Fruits', 'Herbs', 'Flowers', 'Succulents', 'Other')),
    variety TEXT,
    planting_date DATE NOT NULL DEFAULT CURRENT_DATE,
    sunlight_hours NUMERIC DEFAULT 6,
    watering_frequency INTEGER DEFAULT 2, -- in days
    pot_size TEXT DEFAULT 'Medium (10-12 inch)',
    growth_stage TEXT DEFAULT 'Seedling' CHECK (growth_stage IN ('Seedling', 'Vegetative', 'Flowering', 'Fruiting', 'Harvesting', 'Mature')),
    image_url TEXT,
    notes TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 5. PLANT SCANS TABLE (AI Scanner results)
CREATE TABLE IF NOT EXISTS public.plant_scans (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    plant_id UUID REFERENCES public.plants(id) ON DELETE SET NULL,
    image_url TEXT NOT NULL,
    health_score NUMERIC NOT NULL CHECK (health_score >= 0 AND health_score <= 100),
    health_status TEXT NOT NULL CHECK (health_status IN ('Healthy', 'Needs Attention', 'Critical')),
    analysis JSONB NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 6. CARE SCHEDULES TABLE
CREATE TABLE IF NOT EXISTS public.care_schedules (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    plant_id UUID NOT NULL REFERENCES public.plants(id) ON DELETE CASCADE,
    task_type TEXT NOT NULL CHECK (task_type IN ('Watering', 'Fertilizing', 'Pruning', 'Repotting', 'Pest Control', 'General Maintenance')),
    task_description TEXT,
    due_date DATE NOT NULL DEFAULT CURRENT_DATE,
    completed BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 7. GROWTH RECORDS TABLE
CREATE TABLE IF NOT EXISTS public.growth_records (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    plant_id UUID NOT NULL REFERENCES public.plants(id) ON DELETE CASCADE,
    plant_height NUMERIC, -- in cm
    growth_stage TEXT NOT NULL CHECK (growth_stage IN ('Seedling', 'Vegetative', 'Flowering', 'Fruiting', 'Harvesting', 'Mature')),
    notes TEXT,
    image_url TEXT,
    recorded_at DATE NOT NULL DEFAULT CURRENT_DATE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 8. HARVEST RECORDS TABLE
CREATE TABLE IF NOT EXISTS public.harvest_records (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    plant_id UUID NOT NULL REFERENCES public.plants(id) ON DELETE CASCADE,
    estimated_date DATE NOT NULL,
    actual_date DATE,
    notes TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 9. CHAT HISTORY TABLE
CREATE TABLE IF NOT EXISTS public.chat_history (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    message TEXT NOT NULL,
    response TEXT NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ==============================================================================
-- INDEXES FOR PERFORMANCE
-- ==============================================================================
CREATE INDEX IF NOT EXISTS idx_gardens_user_id ON public.gardens(user_id);
CREATE INDEX IF NOT EXISTS idx_plants_user_id ON public.plants(user_id);
CREATE INDEX IF NOT EXISTS idx_plants_garden_id ON public.plants(garden_id);
CREATE INDEX IF NOT EXISTS idx_plant_scans_user_id ON public.plant_scans(user_id);
CREATE INDEX IF NOT EXISTS idx_plant_scans_plant_id ON public.plant_scans(plant_id);
CREATE INDEX IF NOT EXISTS idx_care_schedules_user_id ON public.care_schedules(user_id);
CREATE INDEX IF NOT EXISTS idx_care_schedules_plant_id ON public.care_schedules(plant_id);
CREATE INDEX IF NOT EXISTS idx_care_schedules_due_date ON public.care_schedules(due_date);
CREATE INDEX IF NOT EXISTS idx_growth_records_user_id ON public.growth_records(user_id);
CREATE INDEX IF NOT EXISTS idx_growth_records_plant_id ON public.growth_records(plant_id);
CREATE INDEX IF NOT EXISTS idx_harvest_records_user_id ON public.harvest_records(user_id);
CREATE INDEX IF NOT EXISTS idx_harvest_records_plant_id ON public.harvest_records(plant_id);
CREATE INDEX IF NOT EXISTS idx_chat_history_user_id ON public.chat_history(user_id);

-- ==============================================================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- Strict Isolation: Users can ONLY access their own rows
-- ==============================================================================
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.gardens ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.plants ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.plant_scans ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.care_schedules ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.growth_records ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.harvest_records ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.chat_history ENABLE ROW LEVEL SECURITY;

-- PROFILES POLICIES
CREATE POLICY "Users can view own profile" ON public.profiles FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users can update own profile" ON public.profiles FOR UPDATE USING (auth.uid() = id);
CREATE POLICY "Users can insert own profile" ON public.profiles FOR INSERT WITH CHECK (auth.uid() = id);

-- GARDENS POLICIES
CREATE POLICY "Users can view own gardens" ON public.gardens FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can create own gardens" ON public.gardens FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update own gardens" ON public.gardens FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users can delete own gardens" ON public.gardens FOR DELETE USING (auth.uid() = user_id);

-- PLANTS POLICIES
CREATE POLICY "Users can view own plants" ON public.plants FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own plants" ON public.plants FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update own plants" ON public.plants FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users can delete own plants" ON public.plants FOR DELETE USING (auth.uid() = user_id);

-- PLANT SCANS POLICIES
CREATE POLICY "Users can view own scans" ON public.plant_scans FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own scans" ON public.plant_scans FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can delete own scans" ON public.plant_scans FOR DELETE USING (auth.uid() = user_id);

-- CARE SCHEDULES POLICIES
CREATE POLICY "Users can view own care tasks" ON public.care_schedules FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own care tasks" ON public.care_schedules FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update own care tasks" ON public.care_schedules FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users can delete own care tasks" ON public.care_schedules FOR DELETE USING (auth.uid() = user_id);

-- GROWTH RECORDS POLICIES
CREATE POLICY "Users can view own growth records" ON public.growth_records FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own growth records" ON public.growth_records FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update own growth records" ON public.growth_records FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users can delete own growth records" ON public.growth_records FOR DELETE USING (auth.uid() = user_id);

-- HARVEST RECORDS POLICIES
CREATE POLICY "Users can view own harvest records" ON public.harvest_records FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own harvest records" ON public.harvest_records FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update own harvest records" ON public.harvest_records FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users can delete own harvest records" ON public.harvest_records FOR DELETE USING (auth.uid() = user_id);

-- CHAT HISTORY POLICIES
CREATE POLICY "Users can view own chat history" ON public.chat_history FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own chat message" ON public.chat_history FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can delete own chat history" ON public.chat_history FOR DELETE USING (auth.uid() = user_id);

-- ==============================================================================
-- AUTOMATIC PROFILE TRIGGER ON SIGNUP
-- ==============================================================================
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name, email, city, experience_level)
  VALUES (
    new.id,
    COALESCE(new.raw_user_meta_data->>'full_name', 'Gardener'),
    new.email,
    COALESCE(new.raw_user_meta_data->>'city', 'Garden City'),
    COALESCE(new.raw_user_meta_data->>'experience_level', 'Beginner')
  );
  -- Also create a default Home Garden for the new gardener
  INSERT INTO public.gardens (user_id, garden_name, location_type)
  VALUES (
    new.id,
    'My Home Garden',
    COALESCE(new.raw_user_meta_data->>'location_type', 'Balcony')
  );
  RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE PROCEDURE public.handle_new_user();

-- ==============================================================================
-- STORAGE BUCKET CONFIGURATION (Run in Supabase SQL editor)
-- ==============================================================================
INSERT INTO storage.buckets (id, name, public) 
VALUES ('growmate-storage', 'growmate-storage', true)
ON CONFLICT (id) DO NOTHING;

CREATE POLICY "Public Read Access" 
ON storage.objects FOR SELECT 
USING (bucket_id = 'growmate-storage');

CREATE POLICY "Authenticated Users can upload files" 
ON storage.objects FOR INSERT 
WITH CHECK (bucket_id = 'growmate-storage' AND auth.role() = 'authenticated');

CREATE POLICY "Users can update own uploads" 
ON storage.objects FOR UPDATE 
USING (bucket_id = 'growmate-storage' AND auth.uid() = owner);

CREATE POLICY "Users can delete own uploads" 
ON storage.objects FOR DELETE 
USING (bucket_id = 'growmate-storage' AND auth.uid() = owner);
