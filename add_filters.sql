-- Unda table ya masomo
CREATE TABLE IF NOT EXISTS public.subjects (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL UNIQUE
);

-- Unda table ya kidato
CREATE TABLE IF NOT EXISTS public.forms (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL UNIQUE
);

-- Weka masomo ya mwanzo
INSERT INTO public.subjects (name) VALUES 
('Hisabati'), ('Kiswahili'), ('Kiingereza'), ('Fizikia'), ('Kemia'), ('Biologia'), ('Historia'), ('Jiografia')
ON CONFLICT (name) DO NOTHING;

-- Weka kidato cha mwanzo
INSERT INTO public.forms (name) VALUES 
('Form 1'), ('Form 2'), ('Form 3'), ('Form 4')
ON CONFLICT (name) DO NOTHING;

-- Ruhusu wageni wasome
ALTER TABLE public.subjects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.forms ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public read access for subjects" ON public.subjects FOR SELECT USING (true);
CREATE POLICY "Public read access for forms" ON public.forms FOR SELECT USING (true);
